// Birthday Celebrations（怎么过生日） · 用通用阅读引擎生成（tools/reading/make_lesson.py），场景和数据在 tools/reading/lessons/u7birthday/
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

const AUD = '/audio/yingyu-7s/u7birthday/local/';
const audioUrl = (name) => fileUrl(AUD + name);
const LESSON = {"id": "u7birthday", "short": "Birthday Celebrations", "sub": "Two posts on an online forum · Unit 7 Section B", "ex": "课本 1c、1d · 读后练习"};          // <<LESSON>>
let WORDS = {"page": 74, "words": [{"w": "Polish", "b": [188, 1402, 276, 1448], "s": 0.0, "e": 0.96}, {"w": "folk", "b": [288, 1402, 345, 1448], "s": 0.96, "e": 1.24}, {"w": "music", "b": [357, 1402, 441, 1448], "s": 1.24, "e": 1.64}, {"w": "was", "b": [453, 1402, 508, 1448], "s": 1.64, "e": 2.02}, {"w": "a", "b": [520, 1402, 536, 1448], "s": 2.02, "e": 2.12}, {"w": "kind", "b": [548, 1402, 610, 1448], "s": 2.12, "e": 2.32}, {"w": "of", "b": [622, 1402, 652, 1448], "s": 2.32, "e": 2.46}, {"w": "music", "b": [664, 1402, 748, 1448], "s": 2.46, "e": 2.74}, {"w": "that", "b": [760, 1402, 813, 1448], "s": 2.74, "e": 3.06}, {"w": "some", "b": [825, 1402, 899, 1448], "s": 3.06, "e": 3.38}, {"w": "people", "b": [911, 1402, 1005, 1448], "s": 3.38, "e": 3.72}, {"w": "looked", "b": [1017, 1402, 1113, 1448], "s": 3.72, "e": 4.0}, {"w": "down", "b": [1125, 1402, 1203, 1448], "s": 4.0, "e": 4.22}, {"w": "on", "b": [1215, 1402, 1250, 1448], "s": 4.22, "e": 4.46}, {"w": "at", "b": [188, 1446, 214, 1492], "s": 4.46, "e": 4.58}, {"w": "the", "b": [227, 1446, 272, 1492], "s": 4.58, "e": 4.66}, {"w": "time—it", "b": [285, 1446, 406, 1492], "s": 4.66, "e": 5.82}, {"w": "was", "b": [419, 1446, 475, 1492], "s": 5.82, "e": 5.96}, {"w": "seen", "b": [489, 1446, 553, 1492], "s": 5.96, "e": 6.26}, {"w": "as", "b": [566, 1446, 596, 1492], "s": 6.26, "e": 6.52}, {"w": "too", "b": [610, 1446, 656, 1492], "s": 6.52, "e": 6.8}, {"w": "simple", "b": [669, 1446, 766, 1492], "s": 6.8, "e": 7.36}, {"w": "and", "b": [780, 1446, 831, 1492], "s": 7.36, "e": 7.68}, {"w": "common.", "b": [845, 1446, 980, 1492], "s": 7.68, "e": 8.04}, {"w": "But", "b": [994, 1446, 1046, 1492], "s": 8.3, "e": 8.86}, {"w": "it", "b": [1059, 1446, 1079, 1492], "s": 8.86, "e": 8.96}, {"w": "became", "b": [1093, 1446, 1203, 1492], "s": 8.96, "e": 9.26}, {"w": "an", "b": [1216, 1446, 1250, 1492], "s": 9.26, "e": 9.48}, {"w": "important", "b": [188, 1491, 327, 1537], "s": 9.48, "e": 9.94}, {"w": "characteristic", "b": [339, 1491, 530, 1537], "s": 9.94, "e": 10.84}, {"w": "of", "b": [542, 1491, 571, 1537], "s": 10.84, "e": 11.42}, {"w": "Chopin’s", "b": [584, 1491, 712, 1537], "s": 11.42, "e": 11.98}, {"w": "music.", "b": [725, 1491, 819, 1537], "s": 11.98, "e": 12.42}, {"w": "His", "b": [831, 1491, 880, 1537], "s": 12.78, "e": 13.3}, {"w": "use", "b": [892, 1491, 940, 1537], "s": 13.3, "e": 13.54}, {"w": "of", "b": [952, 1491, 981, 1537], "s": 13.54, "e": 13.72}, {"w": "Polish", "b": [994, 1491, 1083, 1537], "s": 13.72, "e": 14.1}, {"w": "folk", "b": [1095, 1491, 1152, 1537], "s": 14.1, "e": 14.44}, {"w": "music", "b": [1165, 1491, 1249, 1537], "s": 14.44, "e": 14.86}, {"w": "caused", "b": [188, 1535, 283, 1581], "s": 14.86, "e": 15.4}, {"w": "people", "b": [291, 1535, 384, 1581], "s": 15.4, "e": 15.76}, {"w": "to", "b": [393, 1535, 420, 1581], "s": 15.76, "e": 15.94}, {"w": "see", "b": [428, 1535, 473, 1581], "s": 15.94, "e": 16.16}, {"w": "it", "b": [481, 1535, 501, 1581], "s": 16.16, "e": 16.34}, {"w": "as", "b": [509, 1535, 538, 1581], "s": 16.34, "e": 16.64}, {"w": "a", "b": [547, 1535, 563, 1581], "s": 16.64, "e": 16.74}, {"w": "valuable", "b": [571, 1535, 689, 1581], "s": 16.74, "e": 17.2}, {"w": "art", "b": [698, 1535, 734, 1581], "s": 17.2, "e": 17.52}, {"w": "form.", "b": [743, 1535, 819, 1581], "s": 17.52, "e": 17.82}]};          // 第 5 段：每个词在书页图上的框（1450×2048 像素）和朗读里的起止时间
const LEFT = 80;          // 这一课所在对开页的左页：小剧场放在书脊正中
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
  p1: {"no": 1, "sent": [[0, 5], [6, 15], [16, 23], [24, 40], [41, 54], [55, 67], [68, 75], [76, 79], [80, 84]], "chunks": [[0, 1], [2, 3, 4, 5], [6, 7, 8], [9, 10, 11], [12, 13], [14, 15], [16, 17], [18, 19, 20, 21], [22, 23], [24, 25], [26, 27, 28, 29], [30, 31, 32, 33], [34, 35, 36, 37], [38, 39, 40], [41, 42, 43, 44], [45, 46, 47, 48], [49, 50, 51], [52, 53, 54], [55, 56], [57, 58, 59, 60], [61, 62, 63], [64, 65, 66, 67], [68, 69, 70, 71], [72, 73], [74, 75], [76, 77, 78, 79], [80, 81, 82, 83, 84]], "refs": {"bal": [[0], [9], [26, 27, 28, 29], [41], [48], [52, 53, 54], [57], [68], [75]], "chopin": [[12, 13], [15], [16, 17], [30, 31, 32], [35, 36, 37], [38, 39, 40], [44], [61, 62, 63], [72]], "folk": [[4, 5], [6, 7, 8], [24, 25], [55, 56], [66, 67]]}, "note": {"mybday": ["My birthday", "/maɪ ˈbɜːθdeɪ/", "n.", "我的生日"], "is1": ["is", "/ɪz/", "v.", "是"], "on13": ["on 13th June", "/ɒn ˌθɜːˈtiːnθ dʒuːn/", "phr.", "在 6 月 13 日"], "onthat": ["On that day", "/ɒn ðæt deɪ/", "phr.", "在那一天"], "i1": ["I", "/aɪ/", "pron.", "我（于小明）"], "always": ["always", "/ˈɔːlweɪz/", "adv.", "总是"], "eat": ["eat", "/iːt/", "v.", "吃"], "noodles": ["birthday noodles", "/ˈbɜːθdeɪ ˈnuːdlz/", "n.", "生日面（长寿面）"], "witheggs": ["with eggs", "/wɪð eɡz/", "phr.", "加鸡蛋的"], "longn": ["Long noodles", "/lɒŋ ˈnuːdlz/", "n.", "长长的面条"], "are": ["are", "/ɑː/", "v.", "是"], "symbol": ["a symbol of", "/ə ˈsɪmbl əv/", "phr.", "……的象征"], "longlife": ["long life", "/lɒŋ laɪf/", "n.", "长寿"], "every1": ["Every year", "/ˈevri jɪə/", "phr.", "每年"], "family": ["my family and I", "/maɪ ˈfæməli ənd aɪ/", "n.", "我和我的家人"], "take": ["take a photo", "/teɪk ə ˈfəʊtəʊ/", "phr.", "拍照"], "together": ["together", "/təˈɡeðə/", "adv.", "一起"], "under": ["under", "/ˈʌndə/", "prep.", "在……下面"], "bigtree": ["the big tree", "/ðə bɪɡ triː/", "n.", "那棵大树"], "village": ["in our village", "/ɪn ˈaʊə ˈvɪlɪdʒ/", "phr.", "在我们村里"], "i2": ["I", "/aɪ/", "pron.", "我"], "like": ["like", "/laɪk/", "v.", "喜欢"], "taking": ["taking photos", "/ˈteɪkɪŋ ˈfəʊtəʊz/", "phr.", "拍照（动名词短语）"], "because": ["because", "/bɪˈkɒz/", "conj.", "因为"], "they": ["they", "/ðeɪ/", "pron.", "它们（照片）"], "help": ["help me", "/help miː/", "phr.", "帮助我"], "remember": ["remember", "/rɪˈmembə/", "v.", "记住"], "funtimes": ["fun times", "/fʌn taɪmz/", "n.", "快乐的时光"], "withfam": ["with my family", "/wɪð maɪ ˈfæməli/", "phr.", "和我的家人（一起）"], "thisyear": ["This year", "/ðɪs jɪə/", "phr.", "今年"], "i3": ["I", "/aɪ/", "pron.", "我"], "want": ["want to", "/wɒnt tuː/", "phr.", "想要"], "plant": ["plant", "/plɑːnt/", "v.", "种"], "smalltree": ["a small tree", "/ə smɔːl triː/", "n.", "一棵小树"], "for14": ["for my 14th birthday", "/fə maɪ ˌfɔːˈtiːnθ ˈbɜːθdeɪ/", "phr.", "为了我的 14 岁生日"], "idlike": ["I’d like to", "/aɪd laɪk tuː/", "phr.", "我想要（I would like to）"], "watch": ["watch", "/wɒtʃ/", "v.", "看着"], "it1": ["it", "/ɪt/", "pron.", "它（那棵小树）"], "grow": ["grow", "/ɡrəʊ/", "v.", "生长"], "withme": ["with me", "/wɪð miː/", "phr.", "和我一起"], "when": ["When", "/wen/", "adv.", "什么时候"], "is2": ["is", "/ɪz/", "v.", "是"], "yourbday": ["your birthday", "/jɔː ˈbɜːθdeɪ/", "n.", "你的生日"], "how": ["How", "/haʊ/", "adv.", "怎样"], "do": ["do", "/duː/", "aux.", "（助动词，构成疑问）"], "you": ["you", "/juː/", "pron.", "你"], "celebrate": ["celebrate", "/ˈselɪbreɪt/", "v.", "庆祝"], "it2": ["it", "/ɪt/", "pron.", "它（你的生日）"]}, "noteOf": {"0": "mybday", "1": "mybday", "2": "is1", "3": "on13", "4": "on13", "5": "on13", "6": "onthat", "7": "onthat", "8": "onthat", "9": "i1", "10": "always", "11": "eat", "12": "noodles", "13": "noodles", "14": "witheggs", "15": "witheggs", "16": "longn", "17": "longn", "18": "are", "19": "symbol", "20": "symbol", "21": "symbol", "22": "longlife", "23": "longlife", "24": "every1", "25": "every1", "26": "family", "27": "family", "28": "family", "29": "family", "30": "take", "31": "take", "32": "take", "33": "together", "34": "under", "35": "bigtree", "36": "bigtree", "37": "bigtree", "38": "village", "39": "village", "40": "village", "41": "i2", "42": "like", "43": "taking", "44": "taking", "45": "because", "46": "they", "47": "help", "48": "help", "49": "remember", "50": "funtimes", "51": "funtimes", "52": "withfam", "53": "withfam", "54": "withfam", "55": "thisyear", "56": "thisyear", "57": "i3", "58": "want", "59": "want", "60": "plant", "61": "smalltree", "62": "smalltree", "63": "smalltree", "64": "for14", "65": "for14", "66": "for14", "67": "for14", "68": "idlike", "69": "idlike", "70": "idlike", "71": "watch", "72": "it1", "73": "grow", "74": "withme", "75": "withme", "76": "when", "77": "is2", "78": "yourbday", "79": "yourbday", "80": "how", "81": "do", "82": "you", "83": "celebrate", "84": "it2"}, "anat": {"3": [{"id": "every", "parts": [["Every year,", "folk"]], "kind": "mod", "head": "take", "ref": "folk", "q": "How often? 多久一次？", "g": "每年", "gl": "时间状语（放在句首）", "ps": [24, 25]}, {"id": "fam", "parts": [["my family and I", "bal"]], "kind": "trunk", "ref": "bal", "g": "我和我的家人", "gl": "主语（and 连接 my family 和 I）", "ps": [26, 27, 28, 29]}, {"id": "take", "parts": [["take a photo", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "拍一张照片", "gl": "谓语 + 宾语（take a photo 拍照）", "ps": [30, 31, 32]}, {"id": "tog", "parts": [["together", "ink"]], "kind": "mod", "head": "take", "q": "How? 怎样拍？", "g": "一起", "gl": "方式状语", "ps": [33]}, {"id": "under", "parts": [["under the big tree", "chopin"]], "kind": "mod", "head": "take", "ref": "chopin", "q": "Where? 在哪儿拍？", "g": "在那棵大树下", "gl": "地点状语", "ps": [34, 35, 36, 37]}, {"id": "vil", "parts": [["in our village.", "chopin"]], "kind": "mod", "head": "under", "ref": "chopin", "q": "Which tree? 哪棵树？", "g": "我们村里的", "gl": "介词短语作定语（说明 the big tree）", "ps": [38, 39, 40]}]}, "marks": [[["under", [4, 5]]], [["box", [10]], ["under", [12, 13, 14, 15]]], [["box", [19, 20, 21]]], [["box", [30, 31, 32]], ["under", [34, 35, 36, 37]]], [["box", [45]]], [["box", [58, 59]]], [["box", [68, 69, 70]]], [], []], "actors": {"bal": ["i1", [9], "I"], "chopin": ["noodles", [12, 13], "birthday noodles"], "folk": ["on13", [4, 5], "13th June"]}, "routes": {"folk": {"4": "13th June", "5": "13th June"}, "chopin": {"12": "birthday noodles", "13": "birthday noodles", "30": "take a photo", "31": "take a photo", "32": "take a photo", "34": "under the big tree", "35": "under the big tree", "36": "under the big tree", "37": "under the big tree", "60": "plant a small tree", "61": "plant a small tree", "62": "plant a small tree", "63": "plant a small tree"}}, "key": "p1", "words": [{"w": "My", "b": [380, 1013, 424, 1053], "pg": 80, "s": 0.0, "e": 0.7}, {"w": "birthday", "b": [436, 1013, 565, 1053], "pg": 80, "s": 0.7, "e": 1.08}, {"w": "is", "b": [577, 1013, 599, 1053], "pg": 80, "s": 1.08, "e": 1.4}, {"w": "on", "b": [612, 1013, 650, 1053], "pg": 80, "s": 1.4, "e": 1.54}, {"w": "13th", "b": [662, 1013, 730, 1053], "pg": 80, "s": 1.79, "e": 2.04}, {"w": "June.", "b": [743, 1013, 821, 1053], "pg": 80, "s": 2.04, "e": 2.32}, {"w": "On", "b": [833, 1013, 876, 1053], "pg": 80, "s": 2.62, "e": 3.0}, {"w": "that", "b": [888, 1013, 949, 1053], "pg": 80, "s": 3.0, "e": 3.22}, {"w": "day,", "b": [961, 1013, 1022, 1053], "pg": 80, "s": 3.22, "e": 3.42}, {"w": "I", "b": [1034, 1013, 1042, 1053], "pg": 80, "s": 3.54, "e": 3.66}, {"w": "always", "b": [1054, 1013, 1154, 1053], "pg": 80, "s": 3.66, "e": 4.04}, {"w": "eat", "b": [1166, 1013, 1213, 1053], "pg": 80, "s": 4.04, "e": 4.26}, {"w": "birthday", "b": [380, 1057, 499, 1097], "pg": 80, "s": 4.26, "e": 4.62}, {"w": "noodles", "b": [509, 1057, 622, 1097], "pg": 80, "s": 4.62, "e": 5.0}, {"w": "with", "b": [632, 1057, 695, 1097], "pg": 80, "s": 5.0, "e": 5.26}, {"w": "eggs.", "b": [704, 1057, 779, 1097], "pg": 80, "s": 5.26, "e": 5.68}, {"w": "Long", "b": [789, 1057, 860, 1097], "pg": 80, "s": 6.06, "e": 6.54}, {"w": "noodles", "b": [870, 1057, 983, 1097], "pg": 80, "s": 6.54, "e": 6.88}, {"w": "are", "b": [993, 1057, 1036, 1097], "pg": 80, "s": 6.88, "e": 7.12}, {"w": "a", "b": [1046, 1057, 1062, 1097], "pg": 80, "s": 7.12, "e": 7.24}, {"w": "symbol", "b": [1072, 1057, 1175, 1097], "pg": 80, "s": 7.24, "e": 7.6}, {"w": "of", "b": [1185, 1057, 1213, 1097], "pg": 80, "s": 7.6, "e": 7.82}, {"w": "long", "b": [380, 1101, 443, 1142], "pg": 80, "s": 7.82, "e": 8.1}, {"w": "life.", "b": [453, 1101, 502, 1142], "pg": 80, "s": 8.1, "e": 8.52}, {"w": "Every", "b": [511, 1101, 588, 1142], "pg": 80, "s": 8.86, "e": 9.34}, {"w": "year,", "b": [597, 1101, 662, 1142], "pg": 80, "s": 9.34, "e": 9.58}, {"w": "my", "b": [672, 1101, 715, 1142], "pg": 80, "s": 9.72, "e": 9.86}, {"w": "family", "b": [724, 1101, 810, 1142], "pg": 80, "s": 9.86, "e": 10.24}, {"w": "and", "b": [819, 1101, 873, 1142], "pg": 80, "s": 10.24, "e": 10.46}, {"w": "I", "b": [883, 1101, 891, 1142], "pg": 80, "s": 10.46, "e": 10.62}, {"w": "take", "b": [900, 1101, 960, 1142], "pg": 80, "s": 10.62, "e": 10.84}, {"w": "a", "b": [970, 1101, 986, 1142], "pg": 80, "s": 10.84, "e": 10.96}, {"w": "photo", "b": [995, 1101, 1081, 1142], "pg": 80, "s": 10.96, "e": 11.26}, {"w": "together", "b": [1090, 1101, 1213, 1142], "pg": 80, "s": 11.26, "e": 11.62}, {"w": "under", "b": [380, 1146, 463, 1186], "pg": 80, "s": 11.62, "e": 11.94}, {"w": "the", "b": [470, 1146, 516, 1186], "pg": 80, "s": 11.94, "e": 12.08}, {"w": "big", "b": [523, 1146, 568, 1186], "pg": 80, "s": 12.08, "e": 12.24}, {"w": "tree", "b": [575, 1146, 630, 1186], "pg": 80, "s": 12.24, "e": 12.5}, {"w": "in", "b": [637, 1146, 663, 1186], "pg": 80, "s": 12.5, "e": 12.7}, {"w": "our", "b": [670, 1146, 717, 1186], "pg": 80, "s": 12.7, "e": 12.8}, {"w": "village.", "b": [724, 1146, 822, 1186], "pg": 80, "s": 12.8, "e": 13.2}, {"w": "I", "b": [828, 1146, 836, 1186], "pg": 80, "s": 13.48, "e": 13.94}, {"w": "like", "b": [843, 1146, 891, 1186], "pg": 80, "s": 13.94, "e": 14.14}, {"w": "taking", "b": [898, 1146, 986, 1186], "pg": 80, "s": 14.14, "e": 14.44}, {"w": "photos", "b": [993, 1146, 1091, 1186], "pg": 80, "s": 14.44, "e": 14.92}, {"w": "because", "b": [1098, 1146, 1212, 1186], "pg": 80, "s": 14.92, "e": 15.3}, {"w": "they", "b": [380, 1190, 442, 1230], "pg": 80, "s": 15.3, "e": 15.52}, {"w": "help", "b": [450, 1190, 512, 1230], "pg": 80, "s": 15.52, "e": 15.72}, {"w": "me", "b": [520, 1190, 564, 1230], "pg": 80, "s": 15.72, "e": 15.88}, {"w": "remember", "b": [573, 1190, 719, 1230], "pg": 80, "s": 15.88, "e": 16.2}, {"w": "fun", "b": [727, 1190, 773, 1230], "pg": 80, "s": 16.2, "e": 16.54}, {"w": "times", "b": [782, 1190, 858, 1230], "pg": 80, "s": 16.54, "e": 16.92}, {"w": "with", "b": [866, 1190, 928, 1230], "pg": 80, "s": 16.92, "e": 17.1}, {"w": "my", "b": [936, 1190, 979, 1230], "pg": 80, "s": 17.1, "e": 17.26}, {"w": "family.", "b": [987, 1190, 1078, 1230], "pg": 80, "s": 17.26, "e": 17.64}, {"w": "This", "b": [1085, 1190, 1141, 1230], "pg": 80, "s": 18.06, "e": 18.52}, {"w": "year,", "b": [1149, 1190, 1213, 1230], "pg": 80, "s": 18.52, "e": 18.74}, {"w": "I", "b": [380, 1235, 388, 1275], "pg": 80, "s": 18.86, "e": 19.06}, {"w": "want", "b": [397, 1235, 468, 1275], "pg": 80, "s": 19.06, "e": 19.24}, {"w": "to", "b": [478, 1235, 507, 1275], "pg": 80, "s": 19.24, "e": 19.34}, {"w": "plant", "b": [517, 1235, 590, 1275], "pg": 80, "s": 19.34, "e": 19.56}, {"w": "a", "b": [599, 1235, 615, 1275], "pg": 80, "s": 19.56, "e": 19.7}, {"w": "small", "b": [625, 1235, 699, 1275], "pg": 80, "s": 19.7, "e": 20.02}, {"w": "tree", "b": [708, 1235, 764, 1275], "pg": 80, "s": 20.02, "e": 20.36}, {"w": "for", "b": [774, 1235, 813, 1275], "pg": 80, "s": 20.36, "e": 20.6}, {"w": "my", "b": [822, 1235, 866, 1275], "pg": 80, "s": 20.6, "e": 20.76}, {"w": "14th", "b": [875, 1235, 940, 1275], "pg": 80, "s": 21.03, "e": 21.3}, {"w": "birthday.", "b": [949, 1235, 1075, 1275], "pg": 80, "s": 21.3, "e": 21.7}, {"w": "I’d", "b": [1084, 1235, 1116, 1275], "pg": 80, "s": 22.02, "e": 22.52}, {"w": "like", "b": [1126, 1235, 1174, 1275], "pg": 80, "s": 22.52, "e": 22.62}, {"w": "to", "b": [1184, 1235, 1213, 1275], "pg": 80, "s": 22.62, "e": 22.74}, {"w": "watch", "b": [380, 1279, 464, 1319], "pg": 80, "s": 22.74, "e": 22.96}, {"w": "it", "b": [473, 1279, 492, 1319], "pg": 80, "s": 22.96, "e": 23.12}, {"w": "grow", "b": [501, 1279, 572, 1319], "pg": 80, "s": 23.12, "e": 23.28}, {"w": "with", "b": [581, 1279, 643, 1319], "pg": 80, "s": 23.28, "e": 23.48}, {"w": "me.", "b": [651, 1279, 702, 1319], "pg": 80, "s": 23.48, "e": 23.7}, {"w": "When", "b": [710, 1279, 792, 1319], "pg": 80, "s": 23.9, "e": 24.32}, {"w": "is", "b": [800, 1279, 821, 1319], "pg": 80, "s": 24.32, "e": 24.46}, {"w": "your", "b": [830, 1279, 893, 1319], "pg": 80, "s": 24.46, "e": 24.58}, {"w": "birthday?", "b": [902, 1279, 1033, 1319], "pg": 80, "s": 24.58, "e": 24.94}, {"w": "How", "b": [1042, 1279, 1107, 1319], "pg": 80, "s": 25.22, "e": 25.54}, {"w": "do", "b": [1115, 1279, 1152, 1319], "pg": 80, "s": 25.54, "e": 25.64}, {"w": "you", "b": [1161, 1279, 1213, 1319], "pg": 80, "s": 25.64, "e": 25.74}, {"w": "celebrate", "b": [380, 1324, 509, 1364], "pg": 80, "s": 25.74, "e": 26.12}, {"w": "it?", "b": [516, 1324, 548, 1364], "pg": 80, "s": 26.12, "e": 26.4}], "page": 80, "file": "p1.m4a"},
  p2: {"no": 2, "sent": [[0, 10], [11, 16], [17, 26], [27, 34], [35, 51], [52, 62], [63, 72], [73, 80], [81, 89], [90, 92]], "chunks": [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10], [11, 12], [13, 14, 15, 16], [17, 18], [19, 20, 21], [22, 23, 24], [25, 26], [27, 28, 29], [30, 31, 32, 33, 34], [35, 36], [37, 38, 39, 40], [41, 42, 43], [44, 45, 46], [47, 48, 49, 50, 51], [52, 53], [54, 55, 56], [57, 58, 59], [60, 61, 62], [63, 64, 65], [66, 67], [68, 69, 70], [71, 72], [73, 74, 75], [76, 77, 78, 79], [80], [81, 82], [83, 84, 85, 86], [87, 88, 89], [90, 91, 92]], "refs": {"bal": [[9], [17], [22, 23, 24], [27, 28], [35], [43], [53], [58], [63, 64], [83]], "chopin": [[6, 7], [19, 20, 21], [31, 32, 33, 34], [44, 45, 46], [50, 51], [55, 56], [60, 61, 62], [69, 70], [78, 79]], "folk": [[15, 16], [71, 72]]}, "note": {"its": ["It’s", "/ɪts/", "phr.", "（It is）……是（it 是形式主语，不译）"], "greatidea": ["a great idea", "/ə ɡreɪt aɪˈdɪə/", "n.", "一个好主意"], "toplant": ["to plant", "/tə plɑːnt/", "v.", "种（不定式）"], "atree": ["a tree", "/ə triː/", "n.", "一棵树"], "foryour": ["for your birthday", "/fə jɔː ˈbɜːθdeɪ/", "phr.", "为你的生日"], "mybday": ["My birthday", "/maɪ ˈbɜːθdeɪ/", "n.", "我的生日"], "is": ["is", "/ɪz/", "v.", "是"], "on28": ["on 28th July", "/ɒn ˌtwentiˈeɪtθ dʒuˈlaɪ/", "phr.", "在 7 月 28 日"], "i1": ["I", "/aɪ/", "pron.", "我（朱迪）"], "usually": ["usually", "/ˈjuːʒuəli/", "adv.", "通常"], "haveparty": ["have a party", "/hæv ə ˈpɑːti/", "phr.", "开派对"], "withfriends": ["with my friends", "/wɪð maɪ frendz/", "phr.", "和我的朋友们"], "tocel": ["to celebrate", "/tə ˈselɪbreɪt/", "v.", "来庆祝（不定式表目的）"], "mother": ["My mother", "/maɪ ˈmʌðə/", "n.", "我妈妈"], "always": ["always", "/ˈɔːlweɪz/", "adv.", "总是"], "makes": ["makes", "/meɪks/", "v.", "做"], "cake": ["my favourite chocolate cake", "/maɪ ˈfeɪvərɪt ˈtʃɒklət keɪk/", "n.", "我最喜欢的巧克力蛋糕"], "everyone": ["Everyone", "/ˈevriwʌn/", "pron.", "每个人"], "sings": ["sings", "/sɪŋz/", "v.", "唱"], "song": ["the “Happy Birthday” song", "/ðə ˈhæpi ˈbɜːθdeɪ sɒŋ/", "n.", "《生日快乐》歌"], "and1": ["and", "/ənd/", "conj.", "并且"], "then": ["then", "/ðen/", "adv.", "然后"], "i2": ["I", "/aɪ/", "pron.", "我"], "wish": ["make a wish", "/meɪk ə wɪʃ/", "phr.", "许愿"], "and2": ["and", "/ənd/", "conj.", "和；然后"], "blowout": ["blow out", "/bləʊ aʊt/", "phr.", "吹灭"], "candles": ["the candles", "/ðə ˈkændlz/", "n.", "蜡烛"], "next1": ["Next", "/nekst/", "adv.", "接下来"], "we": ["we", "/wiː/", "pron.", "我们（派对上的大家）"], "enjoy": ["enjoy", "/ɪnˈdʒɔɪ/", "v.", "享用"], "thecake": ["the cake", "/ðə keɪk/", "n.", "蛋糕"], "and3": ["and", "/ənd/", "conj.", "并且"], "i3": ["I", "/aɪ/", "pron.", "我"], "open": ["open", "/ˈəʊpən/", "v.", "打开"], "gifts": ["all my gifts", "/ɔːl maɪ ɡɪfts/", "n.", "我所有的礼物"], "father": ["My father", "/maɪ ˈfɑːðə/", "n.", "我爸爸"], "marks": ["marks", "/mɑːks/", "v.", "做记号、标出"], "height": ["my height", "/maɪ haɪt/", "n.", "我的身高"], "door": ["on the door", "/ɒn ðə dɔː/", "phr.", "在门上"], "every": ["every year", "/ˈevri jɪə/", "phr.", "每年"], "its2": ["It’s", "/ɪts/", "phr.", "（It is）……是"], "fun": ["fun", "/fʌn/", "adj.", "有趣的"], "tolook": ["to look at", "/tə lʊk ət/", "phr.", "看（不定式）"], "themarks": ["the marks", "/ðə mɑːks/", "n.", "那些记号"], "later": ["later", "/ˈleɪtə/", "adv.", "以后"], "nexttime": ["Next time", "/nekst taɪm/", "phr.", "下一次"], "i4": ["I", "/aɪ/", "pron.", "我"], "also": ["also", "/ˈɔːlsəʊ/", "adv.", "也"], "wantto": ["want to", "/wɒnt tuː/", "phr.", "想要"], "do": ["do", "/duː/", "v.", "做"], "something": ["something different", "/ˈsʌmθɪŋ ˈdɪfrənt/", "n.", "一些不一样的事"], "anyideas": ["Any good ideas?", "/ˈeni ɡʊd aɪˈdɪəz/", "phr.", "有什么好主意吗？"]}, "noteOf": {"0": "its", "1": "greatidea", "2": "greatidea", "3": "greatidea", "4": "toplant", "5": "toplant", "6": "atree", "7": "atree", "8": "foryour", "9": "foryour", "10": "foryour", "11": "mybday", "12": "mybday", "13": "is", "14": "on28", "15": "on28", "16": "on28", "17": "i1", "18": "usually", "19": "haveparty", "20": "haveparty", "21": "haveparty", "22": "withfriends", "23": "withfriends", "24": "withfriends", "25": "tocel", "26": "tocel", "27": "mother", "28": "mother", "29": "always", "30": "makes", "31": "cake", "32": "cake", "33": "cake", "34": "cake", "35": "everyone", "36": "sings", "37": "song", "38": "song", "39": "song", "40": "song", "41": "and1", "42": "then", "43": "i2", "44": "wish", "45": "wish", "46": "wish", "47": "and2", "48": "blowout", "49": "blowout", "50": "candles", "51": "candles", "52": "next1", "53": "we", "54": "enjoy", "55": "thecake", "56": "thecake", "57": "and3", "58": "i3", "59": "open", "60": "gifts", "61": "gifts", "62": "gifts", "63": "father", "64": "father", "65": "marks", "66": "height", "67": "height", "68": "door", "69": "door", "70": "door", "71": "every", "72": "every", "73": "its2", "74": "fun", "75": "tolook", "76": "tolook", "77": "tolook", "78": "themarks", "79": "themarks", "80": "later", "81": "nexttime", "82": "nexttime", "83": "i4", "84": "also", "85": "wantto", "86": "wantto", "87": "do", "88": "something", "89": "something", "90": "anyideas", "91": "anyideas", "92": "anyideas"}, "anat": {"4": [{"id": "every", "parts": [["Everyone", "bal"]], "kind": "trunk", "ref": "bal", "g": "每个人", "gl": "主语（单数）", "ps": [35]}, {"id": "sings", "parts": [["sings", "ink"]], "kind": "trunk", "g": "唱", "gl": "谓语", "ps": [36]}, {"id": "song", "parts": [["the “Happy Birthday” song,", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "《生日快乐》歌", "gl": "宾语（引号里是歌名）", "ps": [37, 38, 39, 40]}, {"id": "then", "parts": [["and then ", "ink"], ["I", "bal"], [" make a wish and blow out the candles.", "chopin"]], "kind": "next", "ref": "chopin", "q": "What next? 接下来做什么？", "g": "然后我许个愿，再吹灭蜡烛", "gl": "并列分句；and then 表示先后，后面两个动作用 and 连起来", "ps": [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51]}]}, "marks": [[["box", [0]], ["under", [1, 2, 3, 4, 5]]], [["under", [15, 16]]], [["box", [18]], ["box", [19, 20, 21]]], [["box", [29]]], [["box", [44, 45, 46]], ["box", [48, 49]]], [["box", [52]]], [["box", [65]], ["under", [71, 72]]], [["box", [73]], ["under", [74, 75, 76, 77]]], [], []], "actors": {"bal": ["i1", [17], "I"], "chopin": ["cake", [31, 32, 33, 34], "chocolate cake"], "folk": ["on28", [15, 16], "28th July"]}, "routes": {"folk": {"15": "28th July", "16": "28th July"}, "chopin": {"19": "have a party", "20": "have a party", "21": "have a party", "44": "make a wish", "45": "make a wish", "46": "make a wish", "48": "blow out the candles", "49": "blow out the candles", "50": "blow out the candles", "51": "blow out the candles", "65": "marks my height", "66": "marks my height", "67": "marks my height"}}, "key": "p2", "words": [{"w": "It’s", "b": [380, 1482, 418, 1522], "pg": 80, "s": 0.0, "e": 0.7}, {"w": "a", "b": [425, 1482, 441, 1522], "pg": 80, "s": 0.7, "e": 0.76}, {"w": "great", "b": [448, 1482, 521, 1522], "pg": 80, "s": 0.76, "e": 0.96}, {"w": "idea", "b": [528, 1482, 587, 1522], "pg": 80, "s": 0.96, "e": 1.3}, {"w": "to", "b": [594, 1482, 624, 1522], "pg": 80, "s": 1.3, "e": 1.48}, {"w": "plant", "b": [631, 1482, 703, 1522], "pg": 80, "s": 1.48, "e": 1.7}, {"w": "a", "b": [710, 1482, 726, 1522], "pg": 80, "s": 1.7, "e": 1.84}, {"w": "tree", "b": [733, 1482, 789, 1522], "pg": 80, "s": 1.84, "e": 2.02}, {"w": "for", "b": [796, 1482, 834, 1522], "pg": 80, "s": 2.02, "e": 2.2}, {"w": "your", "b": [841, 1482, 904, 1522], "pg": 80, "s": 2.2, "e": 2.32}, {"w": "birthday!", "b": [911, 1482, 1038, 1522], "pg": 80, "s": 2.32, "e": 2.7}, {"w": "My", "b": [1045, 1482, 1087, 1522], "pg": 80, "s": 3.02, "e": 3.4}, {"w": "birthday", "b": [1095, 1482, 1213, 1522], "pg": 80, "s": 3.4, "e": 3.76}, {"w": "is", "b": [380, 1526, 402, 1566], "pg": 80, "s": 3.76, "e": 4.02}, {"w": "on", "b": [413, 1526, 450, 1566], "pg": 80, "s": 4.02, "e": 4.16}, {"w": "28th", "b": [461, 1526, 528, 1566], "pg": 80, "s": 4.38, "e": 4.6}, {"w": "July.", "b": [539, 1526, 602, 1566], "pg": 80, "s": 4.6, "e": 4.9}, {"w": "I", "b": [613, 1526, 621, 1566], "pg": 80, "s": 5.12, "e": 5.48}, {"w": "usually", "b": [632, 1526, 734, 1566], "pg": 80, "s": 5.48, "e": 5.78}, {"w": "have", "b": [745, 1526, 815, 1566], "pg": 80, "s": 5.78, "e": 6.02}, {"w": "a", "b": [826, 1526, 842, 1566], "pg": 80, "s": 6.02, "e": 6.12}, {"w": "party", "b": [853, 1526, 930, 1566], "pg": 80, "s": 6.12, "e": 6.38}, {"w": "with", "b": [941, 1526, 1005, 1566], "pg": 80, "s": 6.38, "e": 6.54}, {"w": "my", "b": [1016, 1526, 1060, 1566], "pg": 80, "s": 6.54, "e": 6.68}, {"w": "friends", "b": [1071, 1526, 1172, 1566], "pg": 80, "s": 6.68, "e": 6.96}, {"w": "to", "b": [1183, 1526, 1213, 1566], "pg": 80, "s": 6.96, "e": 7.18}, {"w": "celebrate.", "b": [380, 1571, 515, 1611], "pg": 80, "s": 7.18, "e": 7.6}, {"w": "My", "b": [525, 1571, 568, 1611], "pg": 80, "s": 7.92, "e": 8.26}, {"w": "mother", "b": [577, 1571, 680, 1611], "pg": 80, "s": 8.26, "e": 8.44}, {"w": "always", "b": [690, 1571, 782, 1611], "pg": 80, "s": 8.44, "e": 8.88}, {"w": "makes", "b": [792, 1571, 881, 1611], "pg": 80, "s": 8.88, "e": 9.16}, {"w": "my", "b": [891, 1571, 934, 1611], "pg": 80, "s": 9.16, "e": 9.36}, {"w": "favourite", "b": [943, 1571, 1067, 1611], "pg": 80, "s": 9.54, "e": 9.72}, {"w": "chocolate", "b": [1077, 1571, 1213, 1611], "pg": 80, "s": 9.72, "e": 10.12}, {"w": "cake.", "b": [380, 1615, 450, 1655], "pg": 80, "s": 10.12, "e": 10.52}, {"w": "Everyone", "b": [459, 1615, 589, 1655], "pg": 80, "s": 11.1, "e": 11.58}, {"w": "sings", "b": [598, 1615, 670, 1655], "pg": 80, "s": 11.58, "e": 11.94}, {"w": "the", "b": [679, 1615, 726, 1655], "pg": 80, "s": 11.94, "e": 12.12}, {"w": "“Happy", "b": [732, 1615, 836, 1655], "pg": 80, "s": 12.12, "e": 12.38}, {"w": "Birthday”", "b": [845, 1615, 976, 1655], "pg": 80, "s": 12.38, "e": 12.76}, {"w": "song,", "b": [982, 1615, 1058, 1655], "pg": 80, "s": 12.76, "e": 13.26}, {"w": "and", "b": [1067, 1615, 1121, 1655], "pg": 80, "s": 13.38, "e": 13.56}, {"w": "then", "b": [1130, 1615, 1195, 1655], "pg": 80, "s": 13.56, "e": 13.66}, {"w": "I", "b": [1204, 1615, 1212, 1655], "pg": 80, "s": 13.66, "e": 13.76}, {"w": "make", "b": [380, 1659, 456, 1700], "pg": 80, "s": 13.76, "e": 13.92}, {"w": "a", "b": [466, 1659, 482, 1700], "pg": 80, "s": 13.92, "e": 14.02}, {"w": "wish", "b": [492, 1659, 556, 1700], "pg": 80, "s": 14.02, "e": 14.26}, {"w": "and", "b": [566, 1659, 620, 1700], "pg": 80, "s": 14.26, "e": 14.46}, {"w": "blow", "b": [629, 1659, 699, 1700], "pg": 80, "s": 14.46, "e": 14.64}, {"w": "out", "b": [709, 1659, 757, 1700], "pg": 80, "s": 14.64, "e": 14.82}, {"w": "the", "b": [767, 1659, 813, 1700], "pg": 80, "s": 14.82, "e": 14.96}, {"w": "candles.", "b": [823, 1659, 936, 1700], "pg": 80, "s": 14.96, "e": 15.34}, {"w": "Next,", "b": [946, 1659, 1019, 1700], "pg": 80, "s": 15.94, "e": 16.3}, {"w": "we", "b": [1029, 1659, 1070, 1700], "pg": 80, "s": 16.52, "e": 16.66}, {"w": "enjoy", "b": [1079, 1659, 1157, 1700], "pg": 80, "s": 16.66, "e": 16.96}, {"w": "the", "b": [1167, 1659, 1213, 1700], "pg": 80, "s": 16.96, "e": 17.12}, {"w": "cake,", "b": [380, 1704, 450, 1744], "pg": 80, "s": 17.12, "e": 17.4}, {"w": "and", "b": [459, 1704, 512, 1744], "pg": 80, "s": 17.44, "e": 17.66}, {"w": "I", "b": [521, 1704, 529, 1744], "pg": 80, "s": 17.66, "e": 17.78}, {"w": "open", "b": [538, 1704, 610, 1744], "pg": 80, "s": 17.78, "e": 18.08}, {"w": "all", "b": [619, 1704, 651, 1744], "pg": 80, "s": 18.08, "e": 18.28}, {"w": "my", "b": [660, 1704, 703, 1744], "pg": 80, "s": 18.28, "e": 18.46}, {"w": "gifts.", "b": [712, 1704, 779, 1744], "pg": 80, "s": 18.46, "e": 18.82}, {"w": "My", "b": [788, 1704, 831, 1744], "pg": 80, "s": 19.12, "e": 19.48}, {"w": "father", "b": [840, 1704, 922, 1744], "pg": 80, "s": 19.48, "e": 19.8}, {"w": "marks", "b": [931, 1704, 1015, 1744], "pg": 80, "s": 19.8, "e": 20.16}, {"w": "my", "b": [1024, 1704, 1067, 1744], "pg": 80, "s": 20.16, "e": 20.34}, {"w": "height", "b": [1076, 1704, 1167, 1744], "pg": 80, "s": 20.34, "e": 20.58}, {"w": "on", "b": [1176, 1704, 1213, 1744], "pg": 80, "s": 20.58, "e": 20.72}, {"w": "the", "b": [380, 1748, 426, 1788], "pg": 80, "s": 20.72, "e": 20.8}, {"w": "door", "b": [436, 1748, 502, 1788], "pg": 80, "s": 20.8, "e": 21.0}, {"w": "every", "b": [512, 1748, 588, 1788], "pg": 80, "s": 21.0, "e": 21.32}, {"w": "year.", "b": [598, 1748, 662, 1788], "pg": 80, "s": 21.32, "e": 21.64}, {"w": "It’s", "b": [672, 1748, 710, 1788], "pg": 80, "s": 21.88, "e": 22.28}, {"w": "fun", "b": [719, 1748, 766, 1788], "pg": 80, "s": 22.28, "e": 22.5}, {"w": "to", "b": [776, 1748, 805, 1788], "pg": 80, "s": 22.5, "e": 22.64}, {"w": "look", "b": [814, 1748, 875, 1788], "pg": 80, "s": 22.64, "e": 22.8}, {"w": "at", "b": [884, 1748, 911, 1788], "pg": 80, "s": 22.8, "e": 22.92}, {"w": "the", "b": [921, 1748, 967, 1788], "pg": 80, "s": 22.92, "e": 23.0}, {"w": "marks", "b": [976, 1748, 1060, 1788], "pg": 80, "s": 23.0, "e": 23.28}, {"w": "later.", "b": [1070, 1748, 1138, 1788], "pg": 80, "s": 23.28, "e": 23.58}, {"w": "Next", "b": [1147, 1748, 1213, 1788], "pg": 80, "s": 23.98, "e": 24.46}, {"w": "time,", "b": [380, 1793, 450, 1833], "pg": 80, "s": 24.46, "e": 24.76}, {"w": "I", "b": [457, 1793, 465, 1833], "pg": 80, "s": 24.9, "e": 25.06}, {"w": "also", "b": [472, 1793, 527, 1833], "pg": 80, "s": 25.06, "e": 25.4}, {"w": "want", "b": [534, 1793, 604, 1833], "pg": 80, "s": 25.4, "e": 25.58}, {"w": "to", "b": [611, 1793, 640, 1833], "pg": 80, "s": 25.58, "e": 25.68}, {"w": "do", "b": [647, 1793, 685, 1833], "pg": 80, "s": 25.68, "e": 25.8}, {"w": "something", "b": [692, 1793, 842, 1833], "pg": 80, "s": 25.8, "e": 26.08}, {"w": "different.", "b": [849, 1793, 975, 1833], "pg": 80, "s": 26.08, "e": 26.48}, {"w": "Any", "b": [982, 1793, 1036, 1833], "pg": 80, "s": 26.74, "e": 27.2}, {"w": "good", "b": [1044, 1793, 1118, 1833], "pg": 80, "s": 27.2, "e": 27.38}, {"w": "ideas?", "b": [1125, 1793, 1211, 1833], "pg": 80, "s": 27.38, "e": 27.8}], "page": 80, "file": "p2.m4a"},
};
// PARA>>
const IS5 = (k) => k === 'p5' && !PARA_DATA.p5 && !!PARA_DATA.p6;          // 肖邦第 5 段走自己的老路；别的课全部走通用的段落数据
const PKEYS = (PARA_DATA.p6 && !PARA_DATA.p5 ? [...Object.keys(PARA_DATA), 'p5'] : Object.keys(PARA_DATA)).sort((a, b) => +a.slice(1) - +b.slice(1)), NP = PKEYS.length;
const START = (() => { try { const q = new URLSearchParams(location.search).get('para'); return q && /^[1-9]$/.test(q) ? 'p' + q : 'p1'; } catch { return 'p1'; } })();          // 打开时从第几段开始（默认第 1 段；?para=5 直接到第 5 段）

export default {
  id: 'u7birthday',
  fig: 'Section B 1b',
  title: "Birthday Celebrations（怎么过生日）",
  flow: 'explore',
  ask: "How do you make your birthday meaningful?",
  need: '跟着朗读，书中间长出一座小剧场；每句读完停下来，点书上的词、点戏里的人。',
  conclusion: { crops: [{ page: 80, rect: [62, 330, 445, 665] }], quote: "Long noodles are a symbol of long life.", src: "课本 · Unit 7 Section B" },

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
    // ── Birthday Celebrations（七上 Unit 7 Section B 1b）：论坛上两个孩子各说自己怎么过生日。一个想法贯穿两段：生日是给“长大”做记号
    //   1 于小明：一块村里的空地；左边一本台历翻到 13 JUNE；小方桌上一碗长寿面加两个鸡蛋，他坐着挑起一根长长的面；起身和爸妈站到村口大树下，三脚架上的相机一闪，
    //     洞里吐出一张真的照片（就是刚才那一刻），照片浮在空中，他抬头看着笑；他走到右前方，想象一棵苗在半空的冷光里长高；最后他转过来问我们
    //   2 朱迪：朱迪走到小明旁边竖起大拇指，两人之间又浮现那棵想象中的树；村里的地收走、木地板铺开，台历翻到 28 JULY；屋里一张圆桌、几只气球、两个朋友；妈妈端来巧克力蛋糕，
    //     大家唱歌、她许愿、吹灭蜡烛；切走几块分给大家；她拆开礼物；爸爸在门上给她画一道新的身高线（以前每年的几道在下面），大家看着那一排记号；最后她转过来问我们
    const LESSON_PHRASE = 0.48;
    const SX = { pops: new Set(), walks: [], hideAfter: null };
    const popIn = (F, d = 0) => { if (SX.hideAfter) SX.hideAfter = SX.hideAfter.filter((g) => g !== F.root.parent); F.root.visible = true; F.root.scale.setScalar(0.001); F.sxPop = { t: -d / 0.5, out: false }; SX.pops.add(F); };          // 人长出来：从脚下弹起来
    const popOut = (F, d = 0) => { if (!F.root.visible) { F.sxPop = null; return; } F.sxPop = { t: -d / 0.4, out: true }; F.sxWalk = null; SX.pops.add(F); };          // 人退场：缩回去
    const walkTo = (F, to, dur = 1.6, d = 0, face = null, then = null) => { F.root.visible = true; F.sxWalk = { t: -d / dur, dur, from: F.root.position.clone().setY(0), to: to.clone(), face, then }; if (!SX.walks.includes(F)) SX.walks.push(F); };
    const faceTo = (F, x, z) => { F.root.rotation.y = Math.atan2(x - F.root.position.x, z - F.root.position.z); F.sxYaw = null; };
    const turnTo = (F, x, z) => { F.sxYaw = Math.atan2(x - F.root.position.x, z - F.root.position.z); };          // 慢慢转过去
    const bdIDQ = new THREE.Quaternion(), bdV = (x, y, z) => new V3(x, y, z);
    const bdOff = (o) => { o.traverse((m) => { if (m.isMesh) { m.raycast = () => {}; m.userData.noFrame = true; } }); return o; };
    const bdInk = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };          // 人物和主角道具：雾灰里保留黑白红
    // ── 地面：0.98 × 0.74 的一块
    const BDF = { W: 0.98, D: 0.74 };
    const bdNoise = (x, w, h, n, col, a0, a1) => { for (let i = 0; i < n; i++) { x.fillStyle = `rgba(${col},${a0 + ((i * 17) % 10) * (a1 - a0) / 10})`; x.fillRect((i * 97.31) % w, (i * 61.73) % h, 1 + (i % 3), 1 + ((i >> 2) % 2)); } };
    const bdFloor = (tex, side) => { const g = new THREE.Group(); mesh(new THREE.BoxGeometry(BDF.W, 0.012, BDF.D), envM(side, 0.85), g, 0, -0.0065, 0); const pl = new THREE.Mesh(new THREE.PlaneGeometry(BDF.W, BDF.D), envM(0xffffff, 0.85, { map: tex })); pl.rotation.x = -Math.PI / 2; pl.position.y = 0.0002; pl.receiveShadow = true; pl.raycast = () => {}; pl.userData.noFrame = true; g.add(pl); return g; };
    const bdTexVillage = () => canvasTex(1024, 774, (x, w, h) => {          // 村里的空地：压实的黄土，一条走出来的小路，几丛草
      x.fillStyle = '#c9bea6'; x.fillRect(0, 0, w, h); bdNoise(x, w, h, 9000, '110,92,64', 0.03, 0.1);
      x.strokeStyle = 'rgba(176,160,130,0.8)'; x.lineWidth = 70; x.lineCap = 'round'; x.beginPath(); x.moveTo(w * 0.05, h * 0.98); x.bezierCurveTo(w * 0.35, h * 0.7, w * 0.45, h * 0.45, w * 0.62, h * 0.2); x.stroke();
      for (let i = 0; i < 60; i++) { const gx = (i * 173.3) % w, gy = (i * 91.7 + 40) % h; x.fillStyle = `rgba(${96 + (i % 5) * 6},${118 + (i % 7) * 4},${70},0.35)`; x.beginPath(); x.ellipse(gx, gy, 18 + (i % 4) * 8, 9 + (i % 3) * 4, 0, 0, 7); x.fill(); }
    });
    const bdTexWood = () => canvasTex(1024, 774, (x, w, h) => {          // 屋里的木地板
      x.fillStyle = '#b89a78'; x.fillRect(0, 0, w, h); const n = 14;
      for (let i = 0; i < n; i++) { const y0 = (i * h) / n; x.fillStyle = `rgba(${120 + (i * 37) % 30},${92 + (i * 23) % 20},${66},0.18)`; x.fillRect(0, y0, w, h / n); x.fillStyle = 'rgba(70,50,34,0.45)'; x.fillRect(0, y0, w, 2); const off = (i * 211) % 300; for (let s = off; s < w; s += 300) x.fillRect(s, y0, 2, h / n); }
      bdNoise(x, w, h, 6000, '80,56,36', 0.03, 0.08);
    });
    // ── 人（引擎的身体，换上今天的衣服）
    const bdPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xeac9a6, 0.62), top = mk(o.top ?? 0x34405e, 0.78), legs = mk(o.legs ?? 0x2a2c34, 0.8), shoe = mk(o.shoe ?? 0x1c1a1a, 0.5);
      const fore = o.sleeve === 'short' ? skin : top;
      const thigh = o.skirt != null ? skin : legs, shin = o.skirt != null ? skin : legs;
      const P = body(H, { thigh, shin, foot: shoe, torso: top, upper: top, fore, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.09);
      P.mats = mats; if (P.faceM) mats.push(P.faceM);
      const hair = mk(o.hair ?? 0x231a14, 0.9); const cap = hairCap(P, hair, o.hairK || 1); cap.rotation.x = -0.80; cap.position.y += 0.008 * H;
      if (o.pony) for (let i = 0; i < 4; i++) { const b = mesh(new THREE.SphereGeometry(0.02 * H * (1 - i * 0.15), 10, 8), hair, P.head, 0, 0.02 * H - i * 0.035 * H, -0.06 * H - i * 0.008 * H); b.scale.set(1, 1.3, 1); }
      if (o.longHair) { const lh = mesh(new THREE.SphereGeometry(0.05 * H, 14, 10), hair, P.head, 0, -0.03 * H, -0.035 * H); lh.scale.set(1.15, 1.45, 0.75); }
      if (o.bob) { const lh = mesh(new THREE.SphereGeometry(0.052 * H, 14, 10), hair, P.head, 0, -0.012 * H, -0.02 * H); lh.scale.set(1.2, 1.05, 1.0); }
      if (o.fringe) { const f = mesh(new THREE.SphereGeometry(0.05 * H, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.35), hair, P.head, 0, 0.022 * H, 0.012 * H); f.rotation.x = -0.25; f.scale.set(1.12, 1, 1.1); }
      if (o.skirt != null) { const sk = (P.skirt = joint(P.hips, 0, 0.07 * H, 0)); mesh(skirtGeo(H, 0, 0.066, 0.115, 0.2, 0.04), mk(o.skirt, 0.75, { side: THREE.DoubleSide }), sk); }
      if (o.shirt != null) mesh(new THREE.BoxGeometry(0.05 * H, 0.17 * H, 0.004 * H), mk(o.shirt, 0.8), P.spine, 0, 0.19 * H, 0.049 * H).rotation.x = -0.05;          // 敞开的外套里露出一道 T 恤
      if (o.apron != null) mesh(new THREE.BoxGeometry(0.1 * H, 0.22 * H, 0.004 * H), mk(o.apron, 0.8), P.spine, 0, 0.12 * H, 0.06 * H).rotation.x = -0.12;          // 围裙
      if (o.glasses) { const gm = mk(0x1a1a1a, 0.4); for (const s of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(0.012 * H, 0.0022 * H, 6, 16), gm, P.head, s * 0.02 * H, 0.004 * H, 0.056 * H); r.rotation.y = s * 0.15; } }
      for (const m of mats) m.userData.inkFg = true;
      P.pz = {}; P.pk = {}; P.lookY = 0; P.lookTo = 0; P.grow = 1; P.growTo = 1;
      P.root.visible = false; P.root.scale.setScalar(0.001); TH.add(P.root); return P;
    };
    const bdLegDrop = (P) => { const a0 = P.thigh[0].rotation.x, b0 = P.shin[0].rotation.x, a1 = P.thigh[1].rotation.x, b1 = P.shin[1].rotation.x, l = Math.max(0.235 * Math.cos(a0) + 0.232 * Math.cos(a0 + b0), 0.235 * Math.cos(a1) + 0.232 * Math.cos(a1 + b1)); return (0.467 - l) * P.H; };
    const bdPoseSet = (F, o) => { F.pz = { ...o }; };          // 这个人这一拍的姿势（几个权重，每帧慢慢过去）
    const bdQ0 = new THREE.Quaternion(), bdE0 = new THREE.Euler();
    const bdArm = (P, i, tgt, pole, w) => {          // 一只手伸到身上某处（spine 坐标），w 是用几分
      if (w <= 0.001) return; const s = i ? 1 : -1, ex0 = P.el[i].rotation.x; bdQ0.copy(P.sh[i].quaternion);
      reach(P, i, tgt, pole); P.sh[i].quaternion.copy(bdQ0.clone().slerp(P.sh[i].quaternion, Math.min(1, w))); P.el[i].rotation.x = ex0 + (P.el[i].rotation.x - ex0) * Math.min(1, w); void s;
    };
    const bdWorldTgt = (P, p) => { P.root.updateMatrixWorld(true); return P.spine.worldToLocal(TH.localToWorld(p.clone())); };
    const bdPose = (F, t, dt) => {          // 每个人每帧：坐、吃、挖、问、竖拇指、拍手、唱、许愿、吹、端、画线、想、指、量
      const K = F.pk, Z = F.pz, H = F.H; for (const q in Z) K[q] = damp(K[q] ?? 0, Z[q], 5, dt); for (const q in K) if (!(q in Z)) K[q] = damp(K[q], 0, 5, dt);
      const k = (q) => K[q] || 0;
      F.lookY = damp(F.lookY, F.lookTo, 4, dt); F.grow = damp(F.grow, F.growTo, 1.2, dt);
      if (!F.walking) { for (const i of [0, 1]) { F.thigh[i].rotation.set(-1.45 * k('sit') - 1.55 * k('open'), 0, 0); F.shin[i].rotation.set(1.45 * k('sit') + 2.45 * k('open'), 0, 0); } F.root.position.y = (F.baseY || 0) - bdLegDrop(F); }
      const sway = Math.sin(t * 3 + H * 50);
      F.spine.rotation.set(0.3 * k('lean') + k('dig') * (0.32 + 0.14 * Math.sin(t * 7)) + 0.32 * k('blow') + 0.75 * k('open') + 0.12 * k('carry'), 0.0, 0.06 * sway * k('sing'));
      F.neck.rotation.set(-0.25 + 0.25 * k('dig') + 0.3 * k('open') - 0.25 * k('up') + 0.12 * k('wish'), F.lookY, 0.08 * sway * k('sing'));
      for (const i of [0, 1]) { const s = i ? 1 : -1; F.sh[i].rotation.set(0.05, 0, s * 0.1); F.el[i].rotation.set(-0.2, 0, 0); }
      const e1 = 0.5 + 0.5 * Math.sin(t * 3.4);
      bdArm(F, 0, bdV(-0.02 * H, (0.25 + 0.12 * e1) * H, (0.13 - 0.03 * e1) * H), bdV(-1, -1, 0), k('eat'));
      bdArm(F, 1, bdV(0.07 * H, 0.2 * H, 0.15 * H), bdV(1, -1, 0), k('eat') * k('sit'));
      for (const i of [0, 1]) { const s = i ? 1 : -1;
        bdArm(F, i, bdV(s * 0.035 * H, 0.17 * H, 0.17 * H), bdV(s, -0.4, 0), k('dig'));
        bdArm(F, i, bdV(s * 0.13 * H, 0.23 * H, 0.14 * H), bdV(s, -1, 0), k('ask'));
        bdArm(F, i, bdV(s * (0.008 + 0.022 * (0.5 + 0.5 * Math.sin(t * 15))) * H, 0.28 * H, 0.14 * H), bdV(s, -1, 0), k('clap'));
        bdArm(F, i, bdV(s * 0.009 * H, 0.3 * H, 0.1 * H), bdV(s, -1, 0), k('wish'));
        bdArm(F, i, bdV(s * 0.06 * H, 0.2 * H, 0.17 * H), bdV(s, -1, 0), k('carry'));
        if (k('open') > 0.001) {
          const index = Math.min(2, Math.max(0, Math.floor((SX.giftT - 0.06) / 0.16)));
          const lid = SX.gifts[index].userData.lid;
          const edge = toTH(lid, -0.016, 0.003, s * 0.012);
          bdArm(F, i, bdWorldTgt(F, edge), bdV(s, -0.5, 0.3), k('open'));
        }
      }
      bdArm(F, 0, bdV(-0.05 * H, 0.32 * H, 0.2 * H), bdV(-1, -1, 0), k('thumb'));
      bdArm(F, 0, bdV(-0.21 * H, 0.52 * H, 0.19 * H), bdV(-1, 0, 0), k('lift')); bdArm(F, 1, bdV(0.07 * H, 0.2 * H, 0.15 * H), bdV(1, -1, 0), k('lift'));          // 挑面：右手举高，左手扶着碗
      bdArm(F, 0, bdV(-0.012 * H, 0.355 * H, 0.075 * H), bdV(-1, -1, 0), k('think')); bdArm(F, 1, bdV(0.0, 0.2 * H, 0.08 * H), bdV(1, -1, 0), k('think'));
      if (F.pointT && k('point') > 0.001) bdArm(F, F.pointI ?? 1, bdWorldTgt(F, F.pointT), bdV(F.pointI === 0 ? -1 : 1, -1, 0), k('point'));
      if (F.markT && k('mark') > 0.001) bdArm(F, 0, bdWorldTgt(F, F.markT), bdV(-1, -0.3, 0), k('mark'));
      if (F.measT && k('meas') > 0.001) bdArm(F, 1, bdWorldTgt(F, F.measT), bdV(1, -1, 0), k('meas'));
      if (F.grow !== 1 && !F.sxPop) F.root.scale.setScalar(F.grow);
    };
    // ── 台历（两段一直在左边）：一页一个日子，翻页是真的翻过去
    const CALT = {};
    const bdCalTex = (mon, day) => { const key = mon + day; if (CALT[key]) return CALT[key]; return (CALT[key] = canvasTex(320, 380, (x, w, h) => {
      x.fillStyle = '#f6f3ec'; x.fillRect(0, 0, w, h); x.fillStyle = '#2f3540'; x.fillRect(0, 0, w, 96);
      x.fillStyle = '#ffffff'; x.font = 'bold 62px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(mon, w / 2, 52);
      if (day) { x.fillStyle = '#c3272b'; x.font = 'bold 200px Georgia, serif'; x.fillText(day, w / 2, 236); }
      x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 3; x.strokeRect(2, 2, w - 4, h - 4);
    })); };
    const bdCalendar = () => {
      const g = new THREE.Group(), wood = bdInk(M(0x6b4a34, 0.7)), ring = bdInk(M(0x9a9ea6, 0.35, { metalness: 0.4 })); SX.calMats = [wood, ring];
      const W2 = 0.13, H2 = 0.155;
      mesh(new THREE.BoxGeometry(W2 + 0.02, 0.012, 0.07), wood, g, 0, 0.006, 0);
      const back = mesh(new THREE.BoxGeometry(W2 + 0.012, H2 + 0.012, 0.006), wood, g, 0, 0.012 + H2 / 2 + 0.004, -0.016); back.rotation.x = -0.16;
      const pivot = (SX.calPivot = joint(g, 0, 0.012 + H2 + 0.012, -0.008)); pivot.rotation.x = -0.16;
      SX.dateTexture = canvasTex(320, 380, (ctx) => ctx.drawImage(bdCalTex('JUNE', '13').image, 0, 0));
      const pm = bdInk(M(0xffffff, 0.85, { map: SX.dateTexture })); pm.userData.inkKeepTextures = true; SX.calMats.push(pm);
      const page = new THREE.Mesh(new THREE.PlaneGeometry(W2, H2), pm); page.position.set(0, -H2 / 2 - 0.004, 0.006); pivot.add(page); page.castShadow = true; page.raycast = () => {}; page.userData.noFrame = true;
      const fj = (SX.calFlipJ = joint(pivot, 0, 0, 0.0075)); const fm = (SX.calFlipM = bdInk(M(0xffffff, 0.85, { map: bdCalTex('JUNE', '13'), side: THREE.DoubleSide, transparent: true }))); fm.userData.inkKeepTextures = true; SX.calMats.push(fm);
      const fp = new THREE.Mesh(new THREE.PlaneGeometry(W2, H2), fm); fp.position.set(0, -H2 / 2 - 0.004, 0); fj.add(fp); fp.raycast = () => {}; fp.userData.noFrame = true; fj.visible = false;
      for (const sx of [-0.04, 0, 0.04]) { const r = mesh(new THREE.TorusGeometry(0.007, 0.0016, 6, 14), ring, pivot, sx, 0.0, 0.004); r.rotation.y = Math.PI / 2; }
      SX.calPage = 'JUNE13'; return g;
    };
    // 改同一张画布的内容，点词时复用的高亮材质也能显示当前日期。
    const bdPrintDate = (mon, day) => {
      SX.dateTexture.image.getContext('2d').drawImage(bdCalTex(mon, day).image, 0, 0);
      SX.dateTexture.needsUpdate = true;
      SX.calPage = mon + day;
    };
    const bdCalTo = (mon, day) => { const key = mon + day; if (SX.calPage === key) return; bdPrintDate(mon, day); SX.calFlip = 0.0001; SX.calFlipJ.visible = true; };
    // ── 第 1 段的布景
    const bdHouse = (w, d, h) => { const g = new THREE.Group(), wall = envM(0xdedad0, 0.9), roof = envM(0x5c6168, 0.8), door = envM(0x6e5640, 0.8);
      mesh(new THREE.BoxGeometry(w, h, d), wall, g, 0, h / 2, 0); const gable = new THREE.Shape();
      gable.moveTo(-d * 0.59, 0); gable.lineTo(0, d * 0.42); gable.lineTo(d * 0.59, 0); gable.closePath();
      const roofGeo = new THREE.ExtrudeGeometry(gable, { depth: w * 1.08, bevelEnabled: false });
      roofGeo.translate(0, 0, -w * 0.54); roofGeo.rotateY(Math.PI / 2); mesh(roofGeo, roof, g, 0, h, 0);
      mesh(new THREE.BoxGeometry(w * 0.18, h * 0.62, 0.004), door, g, 0, h * 0.31, d / 2 + 0.002); for (const sx of [-0.3, 0.3]) mesh(new THREE.BoxGeometry(w * 0.16, h * 0.22, 0.004), envM(0x8d949c, 0.6), g, sx * w, h * 0.58, d / 2 + 0.002);
      return g; };
    const bdBigTree = () => { const g = new THREE.Group(), bark = M(0x5e4a3a, 0.9), leaf = M(0x6f8a58, 0.85), leaf2 = M(0x5d7a4c, 0.85); SX.treeMats = [bark, leaf, leaf2];
      mesh(new THREE.CylinderGeometry(0.016, 0.026, 0.24, 10), bark, g, 0, 0.12, 0);
      for (const [rz, ry, L] of [[0.7, 0.3, 0.11], [-0.65, -0.4, 0.12], [0.45, 2.4, 0.1]]) { const b = joint(g, 0, 0.2, 0); b.rotation.set(0, ry, rz); mesh(new THREE.CylinderGeometry(0.006, 0.011, L, 6), bark, b, 0, L / 2, 0); }
      const blobs = [[0, 0.33, 0, 0.1], [-0.09, 0.3, 0.02, 0.075], [0.09, 0.31, -0.01, 0.08], [0.02, 0.4, -0.02, 0.075], [-0.05, 0.37, -0.05, 0.07], [0.06, 0.27, 0.05, 0.065], [-0.11, 0.25, -0.03, 0.055], [0.12, 0.24, -0.04, 0.055]];
      blobs.forEach(([x, y, z, r], i) => { const m = mesh(new THREE.IcosahedronGeometry(r, 1), i % 2 ? leaf2 : leaf, g, x, y, z); m.scale.set(1.15, 0.85, 1); });
      return g; };
    const bdTable = (w, d, h, col) => { const g = new THREE.Group(), m = bdInk(M(col, 0.7)); mesh(new THREE.BoxGeometry(w, 0.01, d), m, g, 0, h - 0.005, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.BoxGeometry(0.008, h - 0.01, 0.008), m, g, sx * (w / 2 - 0.008), (h - 0.01) / 2, sz * (d / 2 - 0.008)); return g; };
    const bdNoodles = () => { const g = new THREE.Group(), bowl = bdInk(M(0xf2efe6, 0.4)), blue = bdInk(M(0x3d5f8f, 0.5)), nood = bdInk(M(0xead9a8, 0.7)), white = bdInk(M(0xfbfaf6, 0.5)), yolk = bdInk(M(0xf0b43a, 0.5)); SX.noodleMats = [bowl, nood]; SX.eggMats = [white, yolk];
      mesh(lathe([[0.012, 0], [0.026, 0.006], [0.034, 0.024], [0.033, 0.026], [0.024, 0.008], [0.001, 0.004]], 28), bowl, g, 0, 0, 0); const band = mesh(new THREE.TorusGeometry(0.0335, 0.0012, 6, 32), blue, g, 0, 0.021, 0); band.rotation.x = Math.PI / 2;
      const ng = (SX.noodleG = joint(g, 0, 0.019, 0)); for (let k = 0; k < 7; k++) { const pts = []; for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 3.2 + k * 0.9, r = 0.006 + (i / 24) * 0.02; pts.push(new V3(Math.cos(a) * r, 0.002 + Math.sin(i * 0.7 + k) * 0.0015, Math.sin(a) * r)); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.0016, 5), nood, ng); }
      const eg = (SX.eggG = joint(g, 0.018, 0.024, -0.002)); for (const [ex, ez] of [[0, -0.010], [-0.002, 0.011]]) { const e = mesh(new THREE.SphereGeometry(0.0085, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), white, eg, ex, 0, ez); e.rotation.x = Math.PI; e.scale.set(1, 0.7, 1.1); const cut = mesh(new THREE.CircleGeometry(0.0085, 20), white, eg, ex, 0, ez); cut.rotation.x = -Math.PI / 2; cut.scale.y = 1.1; const y = mesh(new THREE.CircleGeometry(0.0045, 16), yolk, eg, ex, 0.0002, ez); y.rotation.x = -Math.PI / 2; y.scale.set(1, 1.2, 1); }          // 两个对半切开的鸡蛋
      return g; };
    const bdTripod = () => { const g = new THREE.Group(), leg = bdInk(M(0x2a2c30, 0.5)), body2 = bdInk(M(0x1f2024, 0.4)), lens = bdInk(M(0x3a3e46, 0.25)); SX.camMats = [body2, lens];
      for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2, j = joint(g, 0, 0.13, 0); j.rotation.set(0.32 * Math.cos(a), 0, 0.32 * Math.sin(a)); mesh(new THREE.CylinderGeometry(0.002, 0.0025, 0.14, 5), leg, j, 0, -0.07, 0); }
      const cb = (SX.camBody = joint(g, 0, 0.145, 0)); mesh(new THREE.BoxGeometry(0.05, 0.032, 0.026), body2, cb); const l = mesh(new THREE.CylinderGeometry(0.011, 0.012, 0.022, 16), lens, cb, 0, 0, 0.022); l.rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(0.016, 0.008, 0.012), body2, cb, -0.012, 0.019, 0);
      SX.flashM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const f = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), SX.flashM); f.position.set(0, 0.01, 0.04); f.raycast = () => {}; f.userData.noFrame = true; f.userData.noOutline = true; cb.add(f);
      return g; };
    // 想象浮在两人视线之间。光团和树分组，反点只拾取团里的树。
    const bdTreeWish = () => {
      const root = joint(TH, B1.wish.x, B1.wish.y, B1.wish.z);
      const pearl = new THREE.ShaderMaterial({
        uniforms: { strength: { value: 0 } }, transparent: true, depthWrite: false,
        vertexShader: `varying vec3 n; varying vec3 eye;
          void main() { vec4 p = modelViewMatrix * vec4(position, 1.0);
            n = normalMatrix * normal; eye = -p.xyz; gl_Position = projectionMatrix * p; }`,
        fragmentShader: `varying vec3 n; varying vec3 eye; uniform float strength;
          void main() { float rim = pow(1.0 - clamp(dot(normalize(n), normalize(eye)), 0.0, 1.0), 1.7);
            gl_FragColor = vec4(mix(vec3(.48,.76,.87), vec3(.85,.98,1.), rim), strength * (.14 + .74 * rim));
            #include <colorspace_fragment>
          }`,
      });
      for (const [x, y, r] of [[0, 0, .092], [-.064, -.105, .018], [-.096, -.145, .012], [-.117, -.173, .007]]) {
        const mist = mesh(new THREE.SphereGeometry(r, 24, 16), pearl, root, x, y, 0);
        mist.scale.set(1.08, 1, .78);
      }
      const halo = glowHalo(.14, 0x9ce5ff, 0);
      root.add(halo);
      const tree = joint(root, 0, -.059, 0);
      const mistMat = (color, emissive) => bdInk(M(color, .88, {
        transparent: true, depthWrite: false, emissive, emissiveIntensity: .24, flatShading: true,
      }));
      const bark = mistMat(0x566a70, 0x8bb4ce);
      const leaves = [mistMat(0x397e74, 0x6aa99f), mistMat(0x609b86, 0x89b8ad)];
      mesh(new THREE.CylinderGeometry(.0024, .005, .084, 7), bark, tree, 0, .042, 0);
      for (const [x, y, angle, tint] of [[-.021, .066, .82, 0], [.023, .083, -.72, 1], [.002, .102, -.12, 0]]) {
        const twig = joint(tree, 0, y - .031, 0);
        twig.rotation.z = angle;
        mesh(new THREE.CylinderGeometry(.0016, .0026, .035, 6), bark, twig, 0, .0175, 0);
        const leaf = mesh(new THREE.IcosahedronGeometry(.022, 1), leaves[tint], tree, x, y, .002);
        leaf.scale.set(1.12, .78, .84); leaf.rotation.z = -angle * .55;
      }
      root.traverse(o => { o.castShadow = o.receiveShadow = false; o.userData.noOutline = true; });
      root.visible = false;
      return { root, tree, pearl, halo };
    };
    const bdUpdateWish = (dt) => {
      const { root, tree, pearl, halo } = SX.wish;
      SX.wishAlpha = damp(SX.wishAlpha, SX.wishTo, 3.7, dt);
      root.visible = SX.wishAlpha > .004;
      if (!root.visible) return;
      SX.planted = damp(SX.planted, SX.plantTo, 4.6, dt);
      SX.grown = damp(SX.grown, SX.growTo, 3.9, dt);
      const a = SX.wishAlpha;
      pearl.uniforms.strength.value = a;
      halo.material.opacity = .20 * a;
      root.position.y = B1.wish.y - .016 * (1 - a);
      tree.visible = SX.planted > .004;
      tree.position.y = -.033 - .025 * SX.planted;
      tree.scale.setScalar(.62 + .55 * SX.grown);
      // 点词会替换当前材质，透明度也要跟到替换后的树干和枝叶。
      tree.traverse(o => { if (o.isMesh) o.material.opacity = .85 * a * SX.planted; });
    };
    // ── 第 2 段的布景
    const bdRoom = () => { const g = new THREE.Group(), wall = envM(0xd9dde2, 0.9), base = envM(0xb8b2a6, 0.8), frame = M(0xe9e6df, 0.7), door = M(0xa88a68, 0.7), knob = M(0x8a7a50, 0.3, { metalness: 0.5 });
      const X0 = 0.0, X1 = 0.49, Hh = 0.36, zw = -0.34; mesh(new THREE.BoxGeometry(X1 - X0, Hh, 0.012), wall, g, (X0 + X1) / 2, Hh / 2, zw); mesh(new THREE.BoxGeometry(X1 - X0, 0.018, 0.016), base, g, (X0 + X1) / 2, 0.009, zw + 0.004);
      const dg = (SX.doorG = joint(g, 0.3, 0, zw + 0.008)); SX.doorMats = [door, frame]; mesh(new THREE.BoxGeometry(0.13, 0.3, 0.006), door, dg, 0, 0.15, 0); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.01, 0.31, 0.01), frame, dg, sx * 0.07, 0.155, 0.002); mesh(new THREE.BoxGeometry(0.15, 0.012, 0.01), frame, dg, 0, 0.31, 0.002);
      for (const [y, hh] of [[0.06, 0.08], [0.19, 0.16]]) mesh(new THREE.BoxGeometry(0.1, hh, 0.002), M(0x9a7c5c, 0.75), dg, 0, y + hh / 2 - 0.02, 0.0035);
      const kb = mesh(new THREE.SphereGeometry(0.006, 10, 8), knob, dg, 0.048, 0.14, 0.008); void kb;
      // 门框左边一排身高线：以前每年一道（铅笔灰），最上面那道今年才画（红）
      SX.marks = [];
      [0.15, 0.172, 0.19, 0.206, 0.22].forEach((y, i) => { const mm = bdInk(M(0x3a3a3a, 0.6)); const m = mesh(new THREE.BoxGeometry(0.03, 0.0035, 0.002), mm, dg, -0.045, y, 0.0065); SX.marks.push({ m, y, i }); });
      const nm = bdInk(M(0xc3272b, 0.5)); SX.newMark = mesh(new THREE.BoxGeometry(0.034, 0.004, 0.002), nm, dg, -0.045, 0.246, 0.0065); SX.newMark.scale.x = 0.001; SX.newMark.visible = false;
      return g; };
    const bdRoundTable = () => { const g = new THREE.Group(), top = bdInk(M(0xf1ede4, 0.8)), leg = bdInk(M(0x8a6a48, 0.7)); SX.tableMats = [top]; mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.008, 36), top, g, 0, 0.108, 0); const cl = mesh(new THREE.CylinderGeometry(0.113, 0.113, 0.02, 36, 1, true), top, g, 0, 0.1, 0); cl.material.side = THREE.DoubleSide; mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.1, 10), leg, g, 0, 0.05, 0); mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.006, 20), leg, g, 0, 0.003, 0); return g; };
    const bdSlice = (radius, height, start, angle) => {
      const profile = new THREE.Shape();
      profile.moveTo(0, 0);
      profile.lineTo(Math.sin(start) * radius, Math.cos(start) * radius);
      profile.absarc(0, 0, radius, Math.PI / 2 - start, Math.PI / 2 - start - angle, true);
      profile.closePath();
      const geo = new THREE.ExtrudeGeometry(profile, { depth: height, bevelEnabled: false, curveSegments: 16 });
      geo.rotateX(Math.PI / 2);
      geo.translate(0, height / 2, 0);
      return geo;
    };
    const bdCake = () => { const g = new THREE.Group(), cho = bdInk(M(0x4a2c1e, 0.7)), cream = bdInk(M(0xf3ead8, 0.6)), plate = bdInk(M(0xf6f4ee, 0.35)), wax = bdInk(M(0xf2efe8, 0.6)); SX.cakeMats = [cho, cream];
      mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.004, 32), plate, g, 0, 0.002, 0); SX.wedges = []; const N = 8;
      for (let i = 0; i < N; i++) { const j = joint(g, 0, 0.004, 0), a0 = (i / N) * Math.PI * 2; mesh(bdSlice(0.04, 0.03, a0, (Math.PI * 2) / N), cho, j, 0, 0.015, 0); mesh(bdSlice(0.041, 0.004, a0, (Math.PI * 2) / N), cream, j, 0, 0.031, 0); SX.wedges.push(j); }
      SX.candles = []; const fl = new THREE.MeshBasicMaterial({ color: 0xffc35a, toneMapped: false }); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.3, c = joint(g, Math.cos(a) * 0.026, 0.035, Math.sin(a) * 0.026); mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.022, 6), wax, c, 0, 0.011, 0); const f = new THREE.Mesh(new THREE.ConeGeometry(0.0035, 0.011, 8), fl); f.position.y = 0.028; f.raycast = () => {}; f.userData.noFrame = true; f.userData.noOutline = true; c.add(f); f.visible = false; SX.candles.push({ j: c, f, i }); }
      SX.candleMats = [wax]; return g; };
    const bdPlate = () => { const g = new THREE.Group(), p = bdInk(M(0xf6f4ee, 0.35)), cho = bdInk(M(0x4a2c1e, 0.7)), cr = bdInk(M(0xf3ead8, 0.6)); mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.003, 18), p, g, 0, 0.0015, 0); mesh(bdSlice(0.014, 0.012, 0, Math.PI / 3), cho, g, 0, 0.009, 0); mesh(bdSlice(0.0142, 0.002, 0, Math.PI / 3), cr, g, 0, 0.016, 0); g.visible = false; g.scale.setScalar(0.001); return g; };
    const bdGift = (col, rib, w, h) => { const g = new THREE.Group(), b = bdInk(M(col, 0.7)), r = bdInk(M(rib, 0.6));
      const shell = new THREE.BoxGeometry(w, h, w);
      // 留下四面盒壁和底板，拿开盖子后才能看到盒内。
      const ix = shell.index.array;
      shell.setIndex([...ix.slice(0, 12), ...ix.slice(18)]);
      b.side = THREE.DoubleSide;
      mesh(shell, b, g, 0, h / 2, 0);
      for (const side of [-1, 1]) {
        mesh(new THREE.PlaneGeometry(0.006, h), r, g, 0, h / 2, side * (w / 2 + 0.0004)).rotation.y = side === 1 ? 0 : Math.PI;
        mesh(new THREE.PlaneGeometry(0.006, h), r, g, side * (w / 2 + 0.0004), h / 2, 0).rotation.y = side * Math.PI / 2;
      }
      const lid = joint(g, 0, h, 0); mesh(new THREE.BoxGeometry(w * 1.08, w * 0.22, w * 1.08), b, lid, 0, w * 0.11, 0); mesh(new THREE.BoxGeometry(w * 1.09, w * 0.22, 0.006), r, lid, 0, w * 0.11, 0); mesh(new THREE.BoxGeometry(0.006, w * 0.22, w * 1.09), r, lid, 0, w * 0.11, 0);
      for (const s of [-1, 1]) { const bw = mesh(new THREE.TorusGeometry(w * 0.13, w * 0.04, 6, 12), r, lid, s * w * 0.12, w * 0.3, 0); bw.scale.set(1, 0.8, 0.5); }
      g.userData.lid = lid; g.userData.h = h; g.userData.mats = [b, r]; return g; };
    const bdBalloons = () => { const g = new THREE.Group(), str = M(0xd8d4cc, 0.9); SX.balloons = [];
      [[0xd9a8a0, -0.03, 0.3], [0xa8bccf, 0.025, 0.33], [0xe6d6a0, 0.0, 0.36]].forEach(([c, x, y], i) => { const j = joint(g, x, y, 0); const m = bdInk(M(c, 0.4)); const b = mesh(new THREE.SphereGeometry(0.03, 18, 14), m, j); b.scale.set(1, 1.18, 1); mesh(new THREE.ConeGeometry(0.004, 0.006, 6), m, j, 0, -0.036, 0).rotation.x = Math.PI; const s = mesh(new THREE.CylinderGeometry(0.0006, 0.0006, y, 4), str, g, x / 2, y / 2, 0); s.rotation.z = Math.atan2(x, y) * 0.5; SX.balloons.push({ j, y, i }); });
      mesh(new THREE.BoxGeometry(0.02, 0.012, 0.02), M(0x8a8478, 0.8), g, 0, 0.006, 0); return g; };
    // ── 照片：相机一闪，把那一刻真的拍下来
    const bdPhoto = () => { const g = new THREE.Group(), fr = bdInk(M(0xf6f3ec, 0.8)); SX.photoMats = [fr]; mesh(new THREE.BoxGeometry(0.11, 0.088, 0.003), fr, g, 0, 0, 0);
      SX.rt = new THREE.WebGLRenderTarget(400, 300); const im = new THREE.Mesh(new THREE.PlaneGeometry(0.098, 0.0735), new THREE.MeshBasicMaterial({ map: SX.rt.texture, toneMapped: false })); im.position.set(0, 0.003, 0.0018); im.raycast = () => {}; im.userData.noFrame = true; im.userData.noOutline = true; g.add(im); SX.photoIm = im;
      SX.snapCam = new THREE.PerspectiveCamera(46, 4 / 3, 0.01, 100); return g; };
    const bdSnap = () => {          // 用一台看不见的相机从三脚架那里拍一张，贴到照片上
      try { const r = globalThis.__lb?.stage?.renderer; if (!r) return; let sc = TH; while (sc.parent) sc = sc.parent;
        const a = TH.localToWorld(bdV(0.055, 0.17, 0.17)), b = TH.localToWorld(bdV(0.13, 0.2, -0.08)), cam = SX.snapCam; cam.position.copy(a); cam.up.set(0, 1, 0); cam.lookAt(b); const d = a.distanceTo(b); cam.near = d * 0.05; cam.far = d * 20; cam.updateProjectionMatrix();
        const hide = [SX.pc.photo.g, SX.pc.tripod.g, ...GW.map((q) => q.s).filter(Boolean)], vis = hide.map((o) => o.visible); hide.forEach((o) => { o.visible = false; });
        const prev = r.getRenderTarget(), cc = new THREE.Color(), ca = r.getClearAlpha(); r.getClearColor(cc); r.setClearColor(0xdfe3e6, 1); r.setRenderTarget(SX.rt); r.clear(); r.render(sc, cam); r.setRenderTarget(prev); r.setClearColor(cc, ca);
        hide.forEach((o, i) => { o.visible = vis[i]; }); } catch (e) { console.warn('[u7birthday] snap', e); }
    };
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), DIR.play);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), DIR.play); };          // 只在第一次开始读时取一次景；两段同一个取景，镜头不自己动
    const B1 = { table: bdV(-0.169, 0, 0.12), seat: bdV(-0.12, 0, 0.045), photo: [bdV(0.05, 0, -0.07), bdV(0.13, 0, -0.04), bdV(0.21, 0, -0.07)], tripod: bdV(0.03, 0, 0.25), wish: bdV(0.351, 0.450, 0.15), thinking: bdV(0.214, 0, 0.148), cal: bdV(-0.4, 0, -0.08), tree: bdV(0.13, 0, -0.2) };
    const B2 = { table: bdV(-0.02, 0, 0.05), judy: bdV(-0.02, 0, -0.08), f1: bdV(-0.17, 0, 0.0), f2: bdV(0.15, 0, 0.083), mom: bdV(0.13, 0, -0.13), momIn: bdV(0.44, 0, -0.12), door: bdV(0.3, 0, -0.34), atDoor: bdV(0.246, 0, -0.305), dad: bdV(0.358, 0, -0.288), gifts: bdV(0.31, 0, 0.08), atGifts: bdV(0.251, 0, 0.059), look: bdV(0.12, 0, -0.22), momOut: bdV(-0.24, 0, -0.19) };
    const buildMore = () => {
      frameBox('stage', -0.02, 0.23, 0.0, 0.8, 0.41, 0.85, TH); frameBox('stageC', -0.02, 0.21, 0.09, 0.8, 0.45, 1.03, TH);          // 两段共用的取景
      const CH = ACT.chopin.mats, BA = ACT.bal.mats, FO = ACT.folk.mats;
      const pc = (SX.pc = {});
      pc.cal = piece(bdCalendar(), B1.cal.x, B1.cal.z, false); pc.cal.g.rotation.y = 0.42; FO.push(...SX.calMats); pickBox('folk', pc.cal.g, 0.16, 0.19, 0.08, 0, 0.09, 0);
      // 第 1 段
      pc.f1 = piece(bdFloor(bdTexVillage(), 0xb8ad96), 0, 0, false);
      pc.houseL = piece(bdHouse(0.17, 0.07, 0.1), -0.2, -0.31, false); pc.houseR = piece(bdHouse(0.14, 0.07, 0.09), 0.4, -0.3, false); pc.houseR.g.rotation.y = -0.2;
      pc.tree = piece(bdBigTree(), B1.tree.x, B1.tree.z, false);
      pc.table = piece(bdTable(0.13, 0.1, 0.11, 0x8a6a48), B1.table.x, B1.table.z, false);
      pc.stool = piece(bdTable(0.05, 0.04, 0.074, 0x7a5a3c), B1.seat.x, B1.seat.z - 0.01, false);
      pc.bowl = piece(bdNoodles(), B1.table.x, B1.table.z + 0.01, false); pc.bowl.g.position.y = 0.11; CH.push(...SX.noodleMats, ...SX.eggMats); pickBox('chopin', pc.bowl.g, 0.08, 0.04, 0.08, 0, 0.02, 0);
      pc.tripod = piece(bdTripod(), B1.tripod.x, B1.tripod.z, false); pc.tripod.g.rotation.y = Math.atan2(B1.photo[1].x - B1.tripod.x, B1.photo[1].z - B1.tripod.z); 
      pc.photo = piece(bdPhoto(), 0, 0, false);
      SX.wish = bdTreeWish();
      SX.shade = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: 0x3a4a3a, transparent: true, opacity: 0, depthWrite: false })); SX.shade.rotation.x = -Math.PI / 2; SX.shade.scale.set(0.16, 0.11, 1); SX.shade.position.set(B1.tree.x, 0.0012, B1.tree.z + 0.1); SX.shade.raycast = () => {}; SX.shade.userData.noFrame = true; SX.shade.userData.noOutline = true; SX.shade.visible = false; TH.add(SX.shade);          // under：大树的树荫正好罩住一家人
      SX.strand = new THREE.Mesh(new THREE.CylinderGeometry(0.0024, 0.0024, 1, 6), SX.noodleMats[1]); SX.strand.visible = false; SX.strand.raycast = () => {}; SX.strand.userData.noFrame = true; TH.add(SX.strand);          // 筷子挑起来的那一根长面
      const boy = (SX.boy = bdPerson(0.255, { top: 0x2c3e6b, legs: 0x2a2f3a, shirt: 0xf2f0ea, hair: 0x15110e, fringe: true, skin: 0xeccaa6 })); BA.push(...boy.mats); pickBox('bal', boy.root, 0.1, 0.27, 0.1, 0, 0.13, 0);          // 于小明：藏蓝外套、白 T 恤、黑头发（课本头像）
      SX.chop = new THREE.Group(); { const cm = bdInk(M(0x9a6a3a, 0.6)); for (const s of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.0009, 0.0012, 0.06, 5), cm, SX.chop, s * 0.002, -0.024, 0.01); c.rotation.x = 1.25; } } boy.hand[0].add(SX.chop); SX.chop.visible = false;          // 筷子
      SX.dad = bdPerson(0.31, { top: 0x55606a, legs: 0x2a2c34, hair: 0x15110e, skin: 0xe2bc98 }); SX.mom = bdPerson(0.295, { woman: true, top: 0x7a8a7a, legs: 0x3a3e46, hair: 0x1a1410, bob: true, skin: 0xeccaa6 }); 
      // 第 2 段
      pc.f2 = piece(bdFloor(bdTexWood(), 0x9a8064), 0, 0, false);
      pc.room = piece(bdRoom(), 0, 0, false); pickBox('chopin', SX.doorG, 0.15, 0.32, 0.02, 0, 0.16, 0);
      pc.rtable = piece(bdRoundTable(), B2.table.x, B2.table.z, false);
      pc.cake = piece(bdCake(), B2.table.x, B2.table.z, false); CH.push(...SX.cakeMats); pickBox('chopin', pc.cake.g, 0.1, 0.07, 0.1, 0, 0.03, 0);
      pc.balloons = piece(bdBalloons(), -0.34, -0.22, false);
      SX.plates = [bdPlate(), bdPlate(), bdPlate()]; SX.platePos = [bdV(-0.02, 0.112, -0.03), bdV(-0.1, 0.112, 0.04), bdV(0.07, 0.112, 0.04)]; SX.plates.forEach((p, i) => { p.position.copy(SX.platePos[i]); TH.add(p); });
      { const gg = new THREE.Group(); SX.gifts = [bdGift(0xc3272b, 0xf2efe8, 0.05, 0.04), bdGift(0x6f86a0, 0xe6d6a0, 0.042, 0.05), bdGift(0xe8e2d4, 0x3d5f8f, 0.038, 0.032)]; [[0, 0], [0.058, -0.03], [0.03, 0.045]].forEach(([x, z], i) => { SX.gifts[i].position.set(x, 0, z); SX.gifts[i].rotation.y = i * 0.5; gg.add(SX.gifts[i]); }); pc.gifts = piece(gg, B2.gifts.x, B2.gifts.z, false); }
      SX.judy = bdPerson(0.25, { woman: true, top: 0x2a2c34, legs: 0x3d4a66, skirt: 0x3d4a66, hair: 0xa4472e, longHair: true, fringe: true, skin: 0xf0d2bc });          // 朱迪：红棕色长发（课本头像）、深色上衣
      SX.fr1 = bdPerson(0.245, { top: 0xe6dccb, legs: 0x4a5464, hair: 0x8a6a3a, skin: 0xeccaa6 }); SX.fr2 = bdPerson(0.24, { woman: true, top: 0x7a95b0, legs: 0x2e3440, hair: 0x15110e, pony: true, skin: 0xe8c4a0 });
      SX.jmom = bdPerson(0.29, { woman: true, top: 0xb7a48a, legs: 0x4a4440, hair: 0x6a4a2e, bob: true, apron: 0xf2efe8, skin: 0xf0d2bc }); SX.jdad = bdPerson(0.31, { top: 0x5a6a7a, legs: 0x2e3440, hair: 0x7a4a2e, glasses: true, skin: 0xf0d2bc });
      SX.pencil = mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.028, 6), bdInk(M(0xd9a83a, 0.6)), SX.jdad.hand[0], 0, -0.016, 0.006); SX.pencil.rotation.x = 1.2; SX.pencil.visible = false;
      BA.push(...SX.judy.mats);          // 颜色槽只挂这一段的主角：人（小明 / 朱迪）、主角道具（面 / 蛋糕）、日子（台历）
      pickBox('bal', SX.judy.root, 0.1, 0.26, 0.1, 0, 0.13, 0);
      SX.all = [SX.boy, SX.dad, SX.mom, SX.judy, SX.fr1, SX.fr2, SX.jmom, SX.jdad];
      for (const F of SX.all) setFace(F, 'smile');
    };
    const ensurePaper = () => {};
    const bdReset1 = () => {          // 第 1 段自己的状态回到起点
      Object.assign(SX, { liftK: 0, liftTo: 0, flash: -1, snapped: false, photoK: 0, photoTo: 0, wishAlpha: 0, wishTo: 0, planted: 0, plantTo: 0, grown: 0, growTo: 0, shadeK: 0, calFlip: 0 });
      SX.chop.visible = false; SX.strand.visible = false; SX.shade.visible = false; SX.flashM.opacity = 0;
      SX.wish.root.visible = false; if (SX.calPage !== 'JUNE13') bdPrintDate('JUNE', '13'); SX.calFlipJ.visible = false; SX.calFlipJ.rotation.x = 0; SX.calFlipM.opacity = 1;
      SX.pc.bowl.g.position.set(B1.table.x, 0.11, B1.table.z + 0.01);
    };
    const bdReset2 = () => {          // 第 2 段自己的状态回到起点
      Object.assign(SX, { cakeMode: 'off', cakeT: 0, candlesOn: false, blowT: -1, eatT: -1, giftT: -1, markK: 0, markTo: 0, balK: 0, balTo: 0, vzAuto: null }); SX.pencil.visible = false;
      for (const w of SX.wedges) { w.visible = true; w.scale.setScalar(1); } for (const c of SX.candles) { c.f.visible = false; c.f.scale.setScalar(1); }
      for (const p of SX.plates) { p.visible = false; p.scale.setScalar(0.001); }
      for (const g of SX.gifts) { const l = g.userData.lid; l.position.set(0, g.userData.h, 0); l.rotation.set(0, 0, 0); }
      SX.newMark.visible = false; SX.newMark.scale.x = 0.001; for (const m of SX.marks) m.m.material.emissive?.setRGB(0, 0, 0);
      for (const c of SX.candles) c.smoked = false; SX.pc.cake.g.position.set(B2.table.x, 0, B2.table.z);
    };
    const bdReset = () => { bdReset1(); bdReset2(); SX.vz = null; SX.vzT = 0; };          // 这一课自己的动画状态全部回到起点
    const sxReset = () => {          // 从头读（第一次打开、重读这一段）：这一课的东西都收起来
      for (const P of SX.all) { P.root.visible = false; P.root.scale.setScalar(1); P.sxPop = null; P.sxWalk = null; P.sxYaw = null; P.walking = false; P.pz = {}; P.pk = {}; P.lookY = P.lookTo = 0; P.grow = P.growTo = 1; P.baseY = 0; P.pointT = P.markT = P.measT = null; setFace(P, 'smile'); }
      SX.pops.clear(); SX.walks.length = 0; SX.hideAfter = null; bdReset();
      MEL.sTo = 0; MEL.aTo = 0; OBJ.plTo = 0;
    };
    const KEEP = { p1: [], p2: ['cal', 'f1'] };          // 换到第 2 段：台历和村里的地先留着（第 2 句开头木地板铺开，铺满了村里的地再收）
    const sceneTo = (key) => {          // 换段：世界不清空——用不着的依次沉回书里、人一个个退场；第 2 段开头小明留在村里
      const pc = SX.pc, keep = new Set((KEEP[key] || []).map((k) => pc[k]));
      PIECES.forEach((P, i) => { if (!keep.has(P) && P.to > 0) sink(P, (i % 5) * 0.06); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      { let n = 0; for (const F of [...OBJ.all, OBJ.altA, OBJ.altB, ...SX.all]) if (!(key === 'p2' && F === SX.boy)) { if (F.root.visible) popOut(F, Math.min(0.3, 0.05 * n++)); else popOut(F); } }
      Object.assign(SX, { liftTo: 0, photoTo: 0, wishTo: 0, vz: null, markTo: 0, balTo: 0 }); SX.chop.visible = false; SX.pencil.visible = false;
      for (const p of SX.plates) p.visible = false;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const bdFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = bdFol(fn); SP.angTo = o.ang ?? 0.3; SP.Ito = 1.1 * (o.I ?? 0.8); };          // 一束暖光照着这一刻的主角（不把别人压暗）
    const bdTop = (F, dy = 0.05) => toTH(F.root, 0, F.H + dy, 0);
    const bdPut = (F, p, face, d = 0) => { F.root.position.set(p.x, 0, p.z); if (face) faceTo(F, face[0], face[1]); if (!F.root.visible || F.sxPop?.out) popIn(F, d); };
    const bdStart = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; };
    const bdCam = (x, z) => [x, z + 1];          // 朝着镜头
    const bdLongLife = () => {          // 字顺着面升起：Long noodles 从碗里沿着挑起的面升上来；读到 long life，Long 不动，noodles 淡成 life（同一个 long，从面说到一生）
      const b = SX.pc.bowl.g.position.clone().add(bdV(0, 0.03, 0)), P = b.clone().add(bdV(0.0, 0.215, 0.02)), up = (x) => new THREE.CatmullRomCurve3([b.clone().add(bdV(x * 0.3, 0, 0)), b.clone().add(bdV(x * 0.5, 0.11, 0.015)), P.clone().add(bdV(x, 0, 0))]);
      glowWord('Long', 0xe6a92a, { path: up(-0.05), dur: 1.0, hold: 3.0, h: 0.036 });
      glowWord('noodles', 0xe9d8a6, { path: up(0.058), delay: 0.3, dur: 1.0, hold: 0.5, h: 0.036 });
      glowWord('life', 0xe6a92a, { at: P.clone().add(bdV(0.03, 0, 0)), delay: 1.8, dur: 0.01, hold: 2.2, h: 0.036 });
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const PX = {
      p1: {
        anchors: { folk: () => bdV(B1.cal.x + 0.02, 0.30, B1.cal.z), bal: () => bdTop(SX.boy), chopin: (t) => (/noodle/.test(t || '') ? bdV(B1.table.x - 0.08, 0.45, B1.table.z) : /photo/.test(t || '') ? bdV(B1.tripod.x - 0.08, 0.35, B1.tripod.z) : /big tree/.test(t || '') ? toTH(SX.pc.tree.g, 0, 0.47, 0.05) : bdV(B1.wish.x, B1.wish.y + 0.13, B1.wish.z)) },
        beats: [
          { at: 0, run: () => { bdStart(); bdReset1(); SX.boy.grow = SX.boy.growTo = 1; rise(SX.pc.f1, 0); rise(SX.pc.houseL, 0.4); rise(SX.pc.houseR, 0.55); rise(SX.pc.tree, 0.7); mood('day'); bdPut(SX.boy, B1.seat, bdCam(B1.seat.x, B1.seat.z), 0.5); bdPoseSet(SX.boy, { sit: 1 }); rise(SX.pc.stool, 0.3); rise(SX.pc.table, 0.4); look('bal', () => bdTop(SX.boy, -0.1), { ang: 0.2, I: 0.7 }); } },          // My birthday：村里的空地铺开，小明坐在小方桌后面
          { at: 3, run: () => { rise(SX.pc.cal, 0); look('folk', () => toTH(SX.pc.cal.g, 0, 0.1, 0), { ang: 0.18, I: 0.8 }); } },          // on 13th June：台历立起来，翻在 6 月 13 日
          { at: 4, run: () => { auto2('folk', '13th June'); } },
          { at: 11, run: () => { rise(SX.pc.bowl, 0); SX.chop.visible = true; bdPoseSet(SX.boy, { sit: 1, eat: 1 }); look('chopin', () => toTH(SX.pc.bowl.g, 0, 0.02, 0), { ang: 0.2, I: 0.8 }); } },          // eat birthday noodles with eggs：一碗面、两个鸡蛋，他拿起筷子吃
          { at: 12, run: () => { auto2('chopin', 'birthday noodles'); } },
          { at: 16, run: () => { bdPoseSet(SX.boy, { sit: 1, up: 0.5, lift: 1 }); SX.liftTo = 1; setFace(SX.boy, 'joy'); } },
          { at: 16, run: () => { bdLongLife(); } },          // Long noodles … long life：两个 long 是同一个词——Long 留着，noodles 化成 life          // Long noodles：他用筷子把一根面高高挑起来，长得看不到头
          { at: 24, run: () => { SX.liftTo = 0; SX.chop.visible = false; setFace(SX.boy, 'smile'); bdPoseSet(SX.boy, {}); walkTo(SX.boy, B1.photo[1], 1.1, 0.1, bdCam(B1.photo[1].x, B1.photo[1].z)); } },          // Every year：他起身走到大树下
          { at: 26, run: () => { bdPut(SX.dad, B1.photo[0], bdCam(B1.photo[0].x, B1.photo[0].z), 0); bdPut(SX.mom, B1.photo[2], bdCam(B1.photo[2].x, B1.photo[2].z), 0.15); look('bal', () => toTH(SX.pc.tree.g, 0, 0.12, 0.14), { ang: 0.3, I: 0.8 }); } },          // my family and I：爸爸、妈妈站到他两边
          { at: 30, run: () => { rise(SX.pc.tripod, 0); for (const F of [SX.boy, SX.dad, SX.mom]) setFace(F, 'joy'); } },          // take a photo：三脚架上的相机对着他们
          { at: 31, run: () => { auto2('chopin', 'take a photo'); } },
          { at: 33, run: () => { SX.flash = 0; } },          // together：相机一闪，拍下这一刻
          { at: 34, run: () => { auto2('chopin', 'under the big tree'); look('chopin', () => toTH(SX.pc.tree.g, 0, 0.3, 0), { ang: 0.4, I: 0.8 }); } },
          { at: 41, run: () => { for (const F of [SX.boy, SX.dad, SX.mom]) setFace(F, 'smile'); SX.photoTo = 2; } },          // I like taking photos：照片从相机那儿浮起来、变大
          { at: 46, run: () => { turnTo(SX.boy, -0.1, 0.06); bdPoseSet(SX.boy, { up: 1 }); look('chopin', () => SX.pc.photo.g.position.clone(), { ang: 0.2, I: 0.8 }); } },          // they help me remember：他抬头看着照片
          { at: 50, run: () => { setFace(SX.boy, 'joy'); } },          // fun times：他看着照片笑起来
          { at: 55, run: () => { SX.photoTo = 3; SX.boy.lookTo = 0; bdPoseSet(SX.boy, {}); setFace(SX.boy, 'smile'); sink(SX.pc.tripod, 0); sink(SX.pc.table, 0.15); sink(SX.pc.stool, 0.25); sink(SX.pc.bowl, 0.1); popOut(SX.dad, 0.3); popOut(SX.mom, 0.4); walkTo(SX.boy, B1.thinking, 1.0, 0.2, [B1.wish.x, B1.wish.z]); } },          // This year：照片挂到树干上，桌子收走，他走到右前方
          { at: 58, run: () => { SX.wishTo = 1; bdPoseSet(SX.boy, { think: 1, up: .8 }); look('bal', () => bdTop(SX.boy), { I: .8 }); } },
          { at: 60, run: () => { SX.plantTo = 1; auto2('chopin', 'plant a small tree'); } },
          { at: 71, run: () => { bdPoseSet(SX.boy, { think: .55, up: 1 }); } },
          { at: 73, run: () => { SX.growTo = 1; } },
          { at: 76, run: () => { SX.wishTo = 0; bdPoseSet(SX.boy, {}); turnTo(SX.boy, B1.thinking.x - 0.1, B1.thinking.z + 1); } },          // 问读者时想象渐淡
          { at: 79, run: () => { bdPoseSet(SX.boy, { ask: 1 }); setFace(SX.boy, 'joy'); look('bal', () => bdTop(SX.boy, -0.1), { ang: 0.2, I: 0.8 }); } },
          { at: 82, run: () => { setFace(SX.boy, 'smile'); } },
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}],
      },
      p2: {
        anchors: { folk: () => bdV(B1.cal.x + 0.02, 0.30, B1.cal.z), bal: () => bdTop(SX.judy), chopin: (t) => (/party/.test(t || '') ? bdV(-0.32, 0.49, -0.22) : /wish|candles/.test(t || '') ? toTH(SX.pc.rtable.g, /wish/.test(t) ? -0.16 : 0.04, /wish/.test(t) ? 0.39 : 0.47, -0.02) : /height/.test(t || '') ? toTH(SX.doorG, -0.025, 0.42, 0) : toTH(SX.pc.cake.g, 0, 0.2, 0)) },
        beats: [
          { at: 0, run: () => { bdStart(); bdReset2(); if (SX.pc.f1.to === 0) rise(SX.pc.f1, 0); if (!SX.pc.cal.g.visible || SX.pc.cal.to === 0) rise(SX.pc.cal, 0.2);
              if (!SX.boy.root.visible || SX.boy.sxPop?.out) bdPut(SX.boy, B1.thinking, [B1.wish.x, B1.wish.z]);
              bdPoseSet(SX.boy, {}); turnTo(SX.boy, 0.45, 0.25); bdPut(SX.judy, bdV(0.4, 0, 0.17), [B1.wish.x, B1.wish.z], 0.25); look('bal', () => bdTop(SX.judy), { I: .8 }); } },
          { at: 2, run: () => { bdPoseSet(SX.judy, { thumb: 1, up: .65 }); setFace(SX.judy, 'joy'); } },
          { at: 3, run: () => { SX.wishTo = .75; SX.plantTo = 1; SX.growTo = .65; } },          // idea：再看见小明刚才想象的树
          { at: 9, run: () => { setFace(SX.boy, 'joy'); } },          // your birthday：说的是小明
          { at: 11, run: () => { bdPoseSet(SX.judy, {}); setFace(SX.judy, 'smile'); popOut(SX.boy, 0); SX.wishTo = 0; rise(SX.pc.f2, 0); sink(SX.pc.f1, 0.2); rise(SX.pc.room, 0.4); walkTo(SX.judy, B2.judy, 1.05, 0.65, bdCam(B2.judy.x, B2.judy.z)); look('bal', () => bdTop(SX.judy, -0.1), { ang: 0.2, I: 0.7 }); } },          // My birthday：换到她家，木地板铺满，墙和门立起来
          { at: 15, run: () => { bdCalTo('JULY', '28'); auto2('folk', '28th July'); look('folk', () => toTH(SX.pc.cal.g, 0, 0.1, 0), { ang: 0.18, I: 0.8 }); } },          // on 28th July：台历翻到 7 月 28 日
          { at: 19, run: () => { rise(SX.pc.rtable, 0); rise(SX.pc.balloons, 0.3); SX.balTo = 1; } },          // have a party：圆桌、气球
          { at: 20, run: () => { auto2('chopin', 'have a party'); } },
          { at: 22, run: () => { bdPut(SX.fr1, B2.f1, [B2.table.x, B2.table.z + 0.25], 0); bdPut(SX.fr2, B2.f2, [B2.table.x, B2.table.z + 0.25], 0.15); look('bal', () => toTH(SX.pc.rtable.g, 0, 0.15, -0.05), { ang: 0.4, I: 0.8 }); } },          // with my friends：两个朋友来了
          { at: 27, run: () => { SX.jmom.root.position.copy(B2.momIn); popIn(SX.jmom, 0); bdPoseSet(SX.jmom, { carry: 1 }); SX.cakeMode = 'carry'; SX.pc.cake.g.visible = true; SX.pc.cake.to = 1; SX.pc.cake.t = 1; walkTo(SX.jmom, B2.mom, 0.95, 0.1, [B2.table.x, B2.table.z]); look('bal', () => bdTop(SX.jmom, -0.1), { ang: 0.3, I: 0.8 }); } },          // My mother：妈妈端着蛋糕走进来
          { at: 31, run: () => { SX.cakeMode = 'place'; SX.cakeT = 0; SX.candlesOn = true; look('chopin', () => toTH(SX.pc.cake.g, 0, 0.04, 0), { ang: 0.2, I: 0.9 }); } },          // my favourite chocolate cake：蛋糕放到桌子中间，蜡烛点着
          { at: 34, run: () => { bdPoseSet(SX.jmom, {}); } },
          { at: 35, run: () => { for (const F of [SX.judy, SX.fr1, SX.fr2, SX.jmom]) { bdPoseSet(F, { sing: 1 }); setFace(F, 'sing'); } look('bal', () => toTH(SX.pc.cake.g, 0, 0.12, -0.05), { ang: 0.42, I: 0.8 }); } },          // Everyone sings：大家一起唱
          { at: 43, run: () => { for (const F of [SX.fr1, SX.fr2, SX.jmom]) { bdPoseSet(F, {}); setFace(F, 'listen'); } bdPoseSet(SX.judy, { wish: 1 }); setFace(SX.judy, 'focus'); look('bal', () => bdTop(SX.judy, -0.08), { ang: 0.18, I: 0.9 }); } },          // I make a wish：她合起手、闭上眼
          { at: 44, run: () => { auto2('chopin', 'make a wish'); } },
          { at: 48, run: () => { auto2('chopin', 'blow out the candles'); } },
          { at: 51, run: () => { bdPoseSet(SX.judy, { wish: 1, blow: 1 }); setFace(SX.judy, 'sing'); SX.blowT = 0; look('chopin', () => toTH(SX.pc.cake.g, 0, 0.04, 0), { ang: 0.2, I: 0.9 }); } },          // blow out the candles：她弯下身一吹，火苗一个个灭掉，冒出细烟
          { at: 52, run: () => { bdPoseSet(SX.judy, {}); for (const F of [SX.judy, SX.fr1, SX.fr2, SX.jmom]) setFace(F, 'joy'); SX.eatT = 0; walkTo(SX.jmom, B2.momOut, 1.2, 0.3, [B2.table.x, B2.table.z]); } },          // Next, we enjoy the cake：蛋糕切走三块，分到三个盘子里
          { at: 54, run: () => { for (const F of [SX.judy, SX.fr1, SX.fr2]) bdPoseSet(F, { eat: 1 }); } },
          { at: 59, run: () => { rise(SX.pc.gifts, 0); } },
          { at: 60, run: () => { for (const F of [SX.judy, SX.fr1, SX.fr2]) bdPoseSet(F, {}); setFace(SX.judy, 'smile'); walkTo(SX.judy, B2.atGifts, 0.45, 0, [B2.gifts.x, B2.gifts.z]); } },          // and I open all my gifts：她走到前面的礼物堆
          { at: 61, run: () => { bdPoseSet(SX.judy, { open: 1 }); SX.giftT = 0; look('chopin', () => toTH(SX.pc.gifts.g, 0, 0.04, 0), { ang: 0.22, I: 0.9 }); } },          // open：盖子一个个掀开
          { at: 63, run: () => { bdPoseSet(SX.judy, {}); setFace(SX.judy, 'joy'); bdPut(SX.jdad, B2.dad, [B2.atDoor.x, B2.atDoor.z], 0); walkTo(SX.judy, B2.atDoor, 1.1, 0.1, bdCam(B2.atDoor.x, B2.atDoor.z)); look('bal', () => toTH(SX.doorG, 0, 0.2, 0.05), { ang: 0.25, I: 0.9 }); } },          // My father：爸爸站在门边，她背靠着门站好
          { at: 65, run: () => { setFace(SX.judy, 'proud'); SX.pencil.visible = true; SX.jdad.markT = toTH(SX.doorG, -0.038, 0.246, 0.01); bdPoseSet(SX.jdad, { mark: 1 }); SX.markTo = 1; auto2('chopin', 'marks my height'); } },          // marks my height on the door：爸爸在她头顶上画一道红线
          { at: 71, run: () => { SX.vzAuto = 0; } },          // every year：下面每年一道的线从低到高亮一遍
          { at: 72, run: () => { bdPoseSet(SX.jdad, {}); SX.pencil.visible = false; } },
          { at: 73, run: () => { walkTo(SX.judy, B2.look, 0.9, 0, null, (F) => { turnTo(F, B2.door.x - 0.045, B2.door.z); }); } },
          { at: 76, run: () => { SX.judy.pointT = toTH(SX.doorG, -0.045, 0.2, 0.02); SX.judy.pointI = 1; bdPoseSet(SX.judy, { point: 1 }); setFace(SX.judy, 'joy'); setFace(SX.jdad, 'joy'); turnTo(SX.jdad, 0.3, -0.2); SX.vzAuto = 0; look('chopin', () => toTH(SX.doorG, -0.045, 0.19, 0.02), { ang: 0.18, I: 0.9 }); } },          // look at the marks：她指着门上那一排记号
          { at: 81, run: () => { bdPoseSet(SX.judy, {}); setFace(SX.judy, 'smile'); walkTo(SX.judy, B2.judy, 1.2, 0, bdCam(B2.judy.x, B2.judy.z)); look('bal', () => bdTop(SX.judy, -0.1), { ang: 0.2, I: 0.8 }); } },          // Next time：她走到前面
          { at: 87, run: () => { bdPoseSet(SX.judy, { think: 1 }); setFace(SX.judy, 'listen'); } },          // do something different：她托着下巴想
          { at: 90, run: () => { bdPoseSet(SX.judy, { ask: 1 }); setFace(SX.judy, 'joy'); } },          // Any good ideas?：她摊开手问我们
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      // 人长出来、退场、走路、转身
      for (const F of SX.pops) {
        const p = F.sxPop; if (!p) { SX.pops.delete(F); continue; }
        p.t += dtR / (p.out ? 0.4 : 0.5); const k = clamp01(p.t), g = F.grow || 1;
        if (p.out) { F.root.scale.setScalar(Math.max(0.001, g * (1 - ease(k)))); if (k >= 1) { F.root.visible = false; F.root.scale.setScalar(1); F.sxPop = null; SX.pops.delete(F); } }
        else { F.root.scale.setScalar(Math.max(0.001, g * back(k))); if (k >= 1) { F.sxPop = null; SX.pops.delete(F); } }
      }
      for (let i = SX.walks.length - 1; i >= 0; i--) {
        const F = SX.walks[i], w = F.sxWalk; if (!w) { SX.walks.splice(i, 1); continue; }
        w.t += dt / w.dur; if (w.t < 0) continue; const k = clamp01(w.t), dx = w.to.x - w.from.x, dz = w.to.z - w.from.z;
        F.root.position.x = w.from.x + dx * ease(k); F.root.position.z = w.from.z + dz * ease(k); if (k < 1 && dx * dx + dz * dz > 1e-6) { F.root.rotation.y = Math.atan2(dx, dz); F.sxYaw = null; }
        F.walking = k < 1; if (F.walking) { walkLegs(F, t * 9, 1); }
        if (k >= 1) { F.sxWalk = null; F.walking = false; SX.walks.splice(i, 1); walkLegs(F, 0, 0); if (w.face) turnTo(F, w.face[0], w.face[1]); if (w.then) w.then(F); }
      }
      for (const F of SX.all) { if (F.sxYaw != null) { const d = Math.atan2(Math.sin(F.sxYaw - F.root.rotation.y), Math.cos(F.sxYaw - F.root.rotation.y)); F.root.rotation.y += d * Math.min(1, dt * 4); if (Math.abs(d) < 0.002) F.sxYaw = null; }
        if (F.root.visible) bdPose(F, t, dt); }
      // 台历翻页
      if (SX.calFlip > 0) { SX.calFlip = Math.min(1, SX.calFlip + dt / 0.7); const k = ease(SX.calFlip); SX.calFlipJ.rotation.x = -2.9 * k; SX.calFlipM.opacity = 1 - clamp01((SX.calFlip - 0.75) / 0.25); if (SX.calFlip >= 1) { SX.calFlip = 0; SX.calFlipJ.visible = false; SX.calFlipJ.rotation.x = 0; SX.calFlipM.opacity = 1; } }
      // 第 1 段：挑面、闪光、照片、树荫、小树
      SX.liftK = damp(SX.liftK, SX.liftTo, 3, dt);
      if (SX.liftK > 0.02 && SX.chop.visible && SX.boy.root.visible) { const B = SX.boy; B.root.updateMatrixWorld(true); const tip = TH.worldToLocal(SX.chop.children[0].localToWorld(bdV(0, -0.03, 0))), base = SX.pc.bowl.g.position.clone().add(bdV(0, 0.022, 0)), lift = SX.liftK;
        const delta = tip.sub(base).multiplyScalar(lift); SX.strand.visible = true; SX.strand.position.copy(base).addScaledVector(delta, 0.5); SX.strand.scale.set(1, Math.max(0.001, delta.length()), 1); SX.strand.quaternion.setFromUnitVectors(bdV(0, 1, 0), delta.normalize()); }
      else SX.strand.visible = false;
      if (SX.flash >= 0) { SX.flash += dt; const f = SX.flash; SX.flashM.opacity = f < 0.08 ? f / 0.08 : Math.max(0, 1 - (f - 0.08) / 0.35); if (!SX.snapped && f > 0.06) { SX.snapped = true; bdSnap(); if (!FF) burst(toTH(SX.camBody, 0, 0.01, 0.03), 0xffffff); } if (f > 0.5) { SX.flash = -1; SX.flashM.opacity = 0; } if (SX.photoTo < 1) SX.photoTo = 1; }
      { const ph = SX.pc.photo; SX.photoK = damp(SX.photoK, SX.photoTo, 2.2, dt);          // 照片：0 不在，1 从相机里出来，2 浮在空中变大，3 挂到树干上
        if (SX.photoTo > 0 && SX.snapped) { if (!ph.g.visible) { ph.g.visible = true; ph.to = 1; ph.t = 1; } const k = SX.photoK, A = toTH(SX.camBody, 0, 0.03, 0), Bp = bdV(-0.1, 0.3, 0.06), C = bdV(B1.tree.x - 0.004, 0.17, B1.tree.z + 0.03);
          let p, s; if (k <= 1) { p = A.clone().add(bdV(0, 0.03 * k, 0)); s = 0.35 + 0.25 * k; } else if (k <= 2) { const u = ease(k - 1); p = A.clone().add(bdV(0, 0.03, 0)).lerp(Bp, u); s = 0.6 + 1.0 * u; } else { const u = ease(clamp01(k - 2)); p = Bp.clone().lerp(C, u); s = 1.6 - 1.1 * u; }
          ph.g.position.copy(p); ph.s = s; ph.g.rotation.set(0, 0, Math.sin(t * 1.2) * 0.03 * (k < 2.9 ? 1 : 0)); }
        else if (SX.photoTo === 0 && ph.to === 0 && ph.t < 0.01) ph.g.visible = false; }
      SX.shadeK = damp(SX.shadeK, SX.vz === 'under' && SX.pc.tree.g.visible ? 1 : 0, 4, dtR); SX.shade.visible = SX.shadeK > 0.01; if (SX.shade.visible) SX.shade.material.opacity = 0.28 * SX.shadeK;
      bdUpdateWish(dt);
      // 第 2 段：气球、蛋糕、蜡烛、吹灭、分蛋糕、拆礼物、身高线
      SX.balK = damp(SX.balK, SX.balTo, 2, dt); for (const b of SX.balloons) b.j.position.y = b.y * (0.4 + 0.6 * SX.balK) + Math.sin(t * 1.3 + b.i * 2) * 0.006;
      { const cg = SX.pc.cake.g; if (SX.cakeMode === 'carry' && SX.jmom.root.visible) { SX.jmom.root.updateMatrixWorld(true); const p = toTH(SX.jmom.spine, 0, 0.15 * SX.jmom.H, 0.22 * SX.jmom.H); cg.position.copy(p); }
        else if (SX.cakeMode === 'place') { SX.cakeT = Math.min(1, SX.cakeT + dt / 0.6); const to = bdV(B2.table.x, 0.112, B2.table.z); cg.position.lerp(to, SX.cakeT >= 1 ? 1 : Math.min(1, dt * 6)); if (SX.cakeT >= 1) { cg.position.copy(to); SX.cakeMode = 'on'; } } }
      for (const c of SX.candles) { const on = SX.candlesOn && SX.pc.cake.g.visible; let s = 1; if (SX.blowT >= 0) { const k = clamp01((SX.blowT - 0.24 - c.i * 0.065) / 0.13); s = 1 - k; if (k > 0 && k < 1 && !c.smoked && !FF) { c.smoked = true; emit(TH.worldToLocal(c.f.localToWorld(bdV(0, 0.006, 0))), new THREE.Color(0xb8b8b8), 8, true, 0.02); } } c.f.visible = on && s > 0.02; c.f.scale.set(s * (1 + 0.15 * Math.sin(t * 17 + c.i)), s * (1 + 0.25 * Math.sin(t * 13 + c.i * 2)), s); }
      if (SX.blowT >= 0) SX.blowT += dt;
      for (const c of SX.candles) {
        const size = SX.eatT < 0 ? 1 : 1 - ease(clamp01(SX.eatT / 0.32));
        c.j.visible = size > 0.001;
        c.j.scale.setScalar(Math.max(0.001, size));
      }
      if (SX.eatT >= 0) { SX.eatT += dt; [7, 0, 1].forEach((wi, n) => { const k = clamp01((SX.eatT - n * 0.3) / 0.4), w = SX.wedges[wi], p = SX.plates[n]; w.visible = k < 1; w.scale.setScalar(Math.max(0.001, 1 - k)); p.visible = k > 0; p.scale.setScalar(Math.max(0.001, back(k))); }); }
      if (SX.giftT >= 0) { SX.giftT += dt; SX.gifts.forEach((g, i) => { const k = ease(clamp01((SX.giftT - 0.06 - i * 0.16) / 0.35)), l = g.userData.lid, h = g.userData.h; l.position.set(0, h * (1 - k) + 0.052 * Math.sin(k * Math.PI), (i === 0 ? -0.062 : 0.057) * k); l.rotation.z = -0.6 * Math.sin(k * Math.PI); }); }
      SX.markK = damp(SX.markK, SX.markTo, 3.8, dt); SX.newMark.visible = SX.markK > 0.02 && SX.pc.room.g.visible; if (SX.newMark.visible) SX.newMark.scale.x = Math.max(0.001, clamp01(SX.markK * 1.1));
      { const yrs = SX.vz === 'years' || SX.vzAuto != null; if (yrs) { if (SX.vzAuto != null) { SX.vzAuto += dt; if (SX.vzAuto > 2.4) SX.vzAuto = null; } const T = SX.vz === 'years' ? (SX.vzT += dtR) % 2.2 : SX.vzAuto ?? 0; SX.marks.forEach((m, i) => { const b = Math.max(0, Math.sin(clamp01((T - i * 0.25) / 0.5) * Math.PI)); m.m.material.emissive.setRGB(0.9 * b, 0.55 * b, 0.2 * b); m.m.scale.x = 1 + 0.35 * b; }); }
        else for (const m of SX.marks) { m.m.material.emissive.setRGB(0, 0, 0); m.m.scale.x = 1; } }
      // 人都退完了：把这一课挂在外面的东西收掉
      if (SX.hideAfter && ![...SX.pops].some((F) => F.sxPop?.out)) { SX.hideAfter.forEach((g) => { g.visible = false; }); SX.hideAfter = null; }
    };
    const LESSON_VIZ = (name) => { SX.vz = name; SX.vzT = 0; };          // 点词时这一课专门做的效果：under = 大树的树荫罩住一家人；years = 门上每年一道的线从低到高亮一遍
    const LESSON_ENTS = () => { const pc = SX.pc; return {          // 画面里能点、能亮的东西（词卡、点词用）
      boy: [SX.boy.root], cal: [pc.cal.g], noodles: [SX.noodleG], eggs: [SX.eggG], strand: [SX.strand], eating: [SX.boy.root, pc.bowl.g], family: [SX.dad.root, SX.mom.root], together: [SX.boy.root, SX.dad.root, SX.mom.root], shot: [pc.tripod.g, pc.photo.g], photo: [pc.photo.g],
      tree: [pc.tree.g], village: [pc.houseL.g, pc.houseR.g], wishTree: [SX.wish.tree], watching: [SX.boy.root, SX.wish.tree], lookphoto: [SX.boy.root, pc.photo.g],
      xm: [SX.boy.root], judy: [SX.judy.root], idea: [SX.wish.tree], party: [pc.rtable.g, pc.balloons.g, SX.fr1.root, SX.fr2.root], friends: [SX.fr1.root, SX.fr2.root], mom: [SX.jmom.root], cake: SX.wedges.filter((w) => w.visible), madeCake: [SX.jmom.root, ...SX.wedges], everyone: [SX.judy.root, SX.fr1.root, SX.fr2.root, SX.jmom.root],
      candles: SX.candles.map((c) => c.j), blow: [SX.judy.root, ...SX.candles.map((c) => c.j)], kids: [SX.judy.root, SX.fr1.root, SX.fr2.root], eat: [SX.judy.root, SX.fr1.root, SX.fr2.root, ...SX.plates], gifts: [SX.gifts[2], SX.gifts[0], SX.gifts[1]], opening: [SX.judy.root, pc.gifts.g],
      dad: [...SX.jdad.spine.children, ...SX.jdad.thigh], marking: [SX.jdad.root, SX.newMark], height: [SX.judy.root, SX.newMark], door: [SX.doorG], newMark: [SX.newMark], marks: [...SX.marks.map((m) => m.m), SX.newMark], lookMarks: [SX.judy.root, ...SX.marks.map((m) => m.m), SX.newMark],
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
    const WAUD = {"p1": {"My": [0.1, 0.639], "birthday": [0.84, 1.576], "is": [1.776, 2.29], "on": [2.49, 3.035], "13th": [3.235, 4.063], "June": [4.263, 4.875], "On": [5.075, 5.618], "that": [5.818, 6.342], "day": [6.542, 7.087], "I": [7.287, 7.625], "always": [7.825, 8.562], "eat": [8.762, 9.302], "noodles": [9.502, 10.248], "with": [10.448, 11.018], "eggs": [11.218, 11.846], "Long": [12.046, 12.652], "are": [12.852, 13.294], "a": [13.494, 13.841], "symbol": [14.041, 14.705], "of": [14.905, 15.368], "long": [15.568, 16.174], "life": [16.374, 17.01], "Every": [17.21, 17.864], "year": [18.064, 18.612], "my": [18.812, 19.352], "family": [19.552, 20.224], "and": [20.424, 20.918], "take": [21.118, 21.716], "photo": [21.916, 22.515], "together": [22.715, 23.381], "under": [23.581, 24.205], "the": [24.405, 24.833], "big": [25.033, 25.591], "tree": [25.791, 26.38], "in": [26.58, 27.072], "our": [27.272, 27.778], "village": [27.978, 28.615], "like": [28.815, 29.377], "taking": [29.577, 30.274], "photos": [30.474, 31.485], "because": [31.685, 32.439], "they": [32.639, 32.878], "help": [33.078, 33.643], "me": [33.843, 34.368], "remember": [34.568, 35.287], "fun": [35.487, 36.055], "times": [36.255, 36.895], "This": [37.095, 37.638], "want": [37.838, 38.456], "to": [38.656, 39.162], "plant": [39.362, 39.981], "small": [40.181, 40.816], "for": [41.016, 41.532], "14th": [41.732, 42.563], "I’d": [42.763, 43.299], "watch": [43.499, 44.143], "it": [44.343, 44.772], "grow": [44.972, 45.576], "When": [45.776, 46.312], "your": [46.512, 47.019], "How": [47.219, 47.701], "do": [47.901, 48.435], "you": [48.635, 49.139], "celebrate": [49.339, 50.129], "My birthday": [50.329, 51.264], "on 13th June": [51.464, 52.644], "On that day": [52.844, 53.752], "birthday noodles": [53.952, 55.124], "with eggs": [55.324, 56.203], "Long noodles": [56.403, 57.384], "a symbol of": [57.584, 58.449], "long life": [58.649, 59.498], "Every year": [59.698, 60.255], "my family and I": [60.455, 61.604], "take a photo": [61.804, 62.728], "the big tree": [62.928, 63.859], "in our village": [64.059, 65.007], "taking photos": [65.207, 66.285], "help me": [66.485, 67.211], "fun times": [67.411, 68.317], "with my family": [68.517, 69.466], "This year": [69.666, 70.418], "want to": [70.618, 71.361], "a small tree": [71.561, 72.518], "for my 14th birthday": [72.718, 74.253], "I’d like to": [74.453, 75.392], "with me": [75.592, 76.272], "your birthday": [76.472, 77.391]}, "p2": {"It’s": [0.1, 0.646], "a": [0.846, 1.195], "great": [1.395, 2.036], "idea": [2.236, 2.821], "to": [3.021, 3.526], "plant": [3.725, 4.345], "tree": [4.545, 5.136], "for": [5.336, 5.852], "your": [6.052, 6.557], "birthday": [6.757, 7.493], "My": [7.693, 8.232], "is": [8.432, 8.951], "on": [9.151, 9.694], "28th": [9.894, 10.726], "July": [10.926, 11.55], "I": [11.75, 12.089], "usually": [12.289, 13.026], "have": [13.226, 13.834], "party": [14.034, 14.66], "with": [14.86, 15.43], "my": [15.63, 16.17], "friends": [16.37, 17.096], "celebrate": [17.296, 18.086], "mother": [18.286, 18.857], "always": [19.057, 19.793], "makes": [19.993, 20.598], "favourite": [20.798, 21.548], "chocolate": [21.748, 22.458], "cake": [22.658, 23.256], "Everyone": [23.456, 24.157], "sings": [24.357, 25.023], "the": [25.223, 25.652], "Happy": [25.852, 26.511], "Birthday": [26.711, 27.447], "song": [27.647, 28.277], "and": [28.477, 28.971], "then": [29.171, 29.762], "make": [29.962, 30.512], "wish": [30.712, 31.321], "blow": [31.521, 32.094], "out": [32.294, 32.857], "candles": [33.057, 33.791], "Next": [33.991, 34.638], "we": [34.838, 35.317], "enjoy": [35.517, 36.194], "open": [36.394, 37.05], "all": [37.25, 37.773], "gifts": [37.973, 38.634], "father": [38.834, 39.454], "marks": [39.654, 40.319], "height": [40.519, 41.089], "door": [41.289, 41.846], "every": [42.046, 42.7], "year": [42.9, 43.449], "fun": [43.649, 44.22], "look": [44.42, 44.965], "at": [45.165, 45.604], "later": [45.804, 46.42], "time": [46.62, 47.217], "also": [47.417, 48.105], "want": [48.305, 48.923], "do": [49.123, 49.656], "something": [49.856, 50.587], "different": [50.787, 51.552], "Any": [51.752, 52.338], "good": [52.538, 53.08], "ideas": [53.28, 54.076], "a great idea": [54.276, 55.221], "to plant": [55.421, 56.197], "a tree": [56.397, 57.111], "for your birthday": [57.311, 58.362], "My birthday": [58.562, 59.492], "on 28th July": [59.692, 61.049], "have a party": [61.249, 62.089], "with my friends": [62.289, 63.25], "to celebrate": [63.45, 64.359], "My mother": [64.559, 65.28], "my favourite chocolate cake": [65.48, 66.992], "the Happy Birthday song": [67.192, 68.555], "make a wish": [68.755, 69.648], "blow out": [69.848, 70.615], "the candles": [70.815, 71.668], "the cake": [71.868, 72.611], "all my gifts": [72.811, 73.734], "My father": [73.934, 74.751], "my height": [74.951, 75.678], "on the door": [75.878, 76.689], "every year": [76.889, 77.446], "to look at": [77.646, 78.424], "the marks": [78.624, 79.359], "Next time": [79.559, 80.463], "want to": [80.663, 81.403], "something different": [81.603, 82.715], "Any good ideas": [82.915, 84.02], "Happy Birthday": [25.852, 27.447]}}, WCARD = {"p1": {"0": {"w": "My", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[1, "subject · 主语"]]}, "1": {"w": "birthday", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈbɜːθdeɪ/", "mean": "生日", "se": "主语", "lk": [[0, "determiner · 限定词"], [2, "linking verb · 系动词"]], "wb": "birth（出生）+ day（日子）→ birthday"}, "2": {"w": "is", "pos": "verb", "posL": "Linking Verb · 系动词（be 的第三人称单数）", "ipa": "/ɪz/", "mean": "是", "se": "系动词", "lk": [[1, "subject · 主语"], [3, "predicative · 表语", "on 13th June", "表语"]]}, "3": {"w": "on", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒn/", "mean": "在（某一天）", "se": "介词", "lk": [[1, "subject · 主语"], [5, "object of a preposition · 介词宾语", "13th June"]], "ch": "on + 具体某一天：on 13th June 在 6 月 13 日"}, "4": {"w": "13th", "pos": "num", "posL": "Ordinal Number · 序数词", "ipa": "thirteenth /ˌθɜːˈtiːnθ/", "mean": "第十三（13 日）", "se": "定语", "lk": [[3, "preposition · 介词"]], "ch": "on 13th June 在 6 月 13 日", "wb": "13 + th → 13th，读 thirteenth；英式写法日在前、月在后"}, "5": {"w": "June.", "pos": "noun", "posL": "Proper Noun · 专有名词（月份）", "ipa": "/dʒuːn/", "mean": "六月", "se": "介词宾语", "lk": [[3, "preposition · 介词"]], "ch": "on 13th June 在 6 月 13 日", "wb": "月份名首字母大写"}, "6": {"w": "On", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒn/", "mean": "在（那天）", "se": "介词", "lk": [[11, "predicate · 谓语"], [8, "object of a preposition · 介词宾语", "that day"]], "ch": "on that day 在那一天"}, "7": {"w": "that", "pos": "det", "posL": "Demonstrative · 指示限定词", "ipa": "/ðæt/", "mean": "那（一天）", "se": "限定词", "lk": [[8, "object of a preposition · 介词宾语"]], "ch": "on that day 在那一天"}, "8": {"w": "day,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/deɪ/", "mean": "天；日子", "se": "介词宾语", "lk": [[6, "preposition · 介词"], [5, "referent · 指代对象", "13th June"]], "ch": "on that day 在那一天（指 6 月 13 日）"}, "9": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我（于小明）", "se": "主语", "lk": [[11, "predicate · 谓语"]]}, "10": {"w": "always", "pos": "adv", "posL": "Adverb of Frequency · 频度副词", "ipa": "/ˈɔːlweɪz/", "mean": "总是", "se": "状语", "lk": [[11, "predicate · 谓语"]], "wb": "频度副词放在实义动词前：always eat"}, "11": {"w": "eat", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/iːt/", "mean": "吃", "se": "谓语", "lk": [[9, "subject · 主语"], [13, "object · 宾语", "birthday noodles"]], "ch": "eat birthday noodles 吃长寿面"}, "12": {"w": "birthday", "pos": "noun", "posL": "Noun as Modifier · 名词作定语", "ipa": "/ˈbɜːθdeɪ/", "mean": "生日（的）", "se": "定语", "lk": [[13, "object · 宾语"]], "ch": "birthday noodles 生日面（长寿面）"}, "13": {"w": "noodles", "pos": "noun", "posL": "Noun (Plural) · 名词复数", "ipa": "/ˈnuːdlz/", "mean": "面条", "se": "宾语", "lk": [[11, "predicate · 谓语"], [12, "attribute · 定语"], [14, "attribute · 定语", "with eggs", "定语"]], "ch": "birthday noodles 生日面（长寿面）", "wb": "noodle + -s → noodles"}, "14": {"w": "with", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪð/", "mean": "加有；带着", "se": "介词", "lk": [[13, "object · 宾语", "birthday noodles"], [15, "object of a preposition · 介词宾语"]], "ch": "noodles with eggs 加了鸡蛋的面条"}, "15": {"w": "eggs.", "pos": "noun", "posL": "Noun (Plural) · 名词复数", "ipa": "/eɡz/", "mean": "鸡蛋", "se": "介词宾语", "lk": [[14, "preposition · 介词"]], "wb": "egg + -s → eggs"}, "16": {"w": "Long", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/lɒŋ/", "mean": "长的", "se": "定语", "lk": [[17, "subject · 主语"]], "ch": "long noodles 长面条"}, "17": {"w": "noodles", "pos": "noun", "posL": "Noun (Plural) · 名词复数", "ipa": "/ˈnuːdlz/", "mean": "面条", "se": "主语", "lk": [[16, "attribute · 定语"], [18, "linking verb · 系动词"], [20, "predicative · 表语", "a symbol"]]}, "18": {"w": "are", "pos": "verb", "posL": "Linking Verb · 系动词（be 的复数形式）", "ipa": "/ɑː(r)/", "mean": "是", "se": "系动词", "lk": [[17, "subject · 主语"], [20, "predicative · 表语", "a symbol"]]}, "19": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一个", "se": "冠词", "lk": [[20, "predicative · 表语"]], "ch": "a symbol of …  ……的象征"}, "20": {"w": "symbol", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈsɪmbl/", "mean": "象征；标志", "se": "表语", "lk": [[18, "linking verb · 系动词"], [21, "preposition · 介词"], [23, "object of a preposition · 介词宾语", "long life"]], "ch": "a symbol of …  ……的象征"}, "21": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "……的", "se": "介词", "lk": [[20, "predicative · 表语"], [23, "object of a preposition · 介词宾语", "long life"]], "ch": "a symbol of …  ……的象征"}, "22": {"w": "long", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/lɒŋ/", "mean": "长的", "se": "定语", "lk": [[23, "object of a preposition · 介词宾语"]], "ch": "long life 长寿"}, "23": {"w": "life.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/laɪf/", "mean": "生命；寿命", "se": "介词宾语", "lk": [[21, "preposition · 介词"], [22, "attribute · 定语"]], "ch": "long life 长寿"}, "24": {"w": "Every", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ˈevri/", "mean": "每一", "se": "限定词", "lk": [[25, "time adverbial · 时间状语"]], "ch": "every year 每年"}, "25": {"w": "year,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/jɪə(r)/", "mean": "年", "se": "时间状语", "lk": [[24, "determiner · 限定词"], [30, "predicate · 谓语"]], "ch": "every year 每年"}, "26": {"w": "my", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[27, "subject · 主语"]]}, "27": {"w": "family", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈfæməli/", "mean": "家人；家庭", "se": "主语", "lk": [[26, "determiner · 限定词"], [29, "subject · 主语"], [30, "predicate · 谓语"]], "ch": "my family and I 我和家人（说到自己和别人，I 放在后面）"}, "28": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "和", "se": "连词", "lk": [[27, "subject · 主语"], [29, "subject · 主语"]], "ch": "my family and I 我和家人"}, "29": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[27, "subject · 主语"], [30, "predicate · 谓语"]], "ch": "my family and I 我和家人（说到自己和别人，I 放在后面）"}, "30": {"w": "take", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/teɪk/", "mean": "拍（照片）", "se": "谓语", "lk": [[29, "subject · 主语"], [32, "object · 宾语", "a photo"]], "ch": "take a photo 拍照"}, "31": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一张", "se": "冠词", "lk": [[32, "object · 宾语"]], "ch": "take a photo 拍照"}, "32": {"w": "photo", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈfəʊtəʊ/", "mean": "照片", "se": "宾语", "lk": [[30, "predicate · 谓语"], [31, "article · 冠词"]], "ch": "take a photo 拍照", "wb": "复数 photos"}, "33": {"w": "together", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/təˈɡeðə(r)/", "mean": "一起", "se": "方式状语", "lk": [[30, "predicate · 谓语"]]}, "34": {"w": "under", "pos": "prep", "posL": "Preposition of Place · 方位介词", "ipa": "/ˈʌndə(r)/", "mean": "在……下面", "se": "介词", "lk": [[37, "object of a preposition · 介词宾语", "the big tree"], [30, "predicate · 谓语"]], "ch": "under the big tree 在大树下"}, "35": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "那（棵）", "se": "冠词", "lk": [[37, "object of a preposition · 介词宾语"]]}, "36": {"w": "big", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/bɪɡ/", "mean": "大的", "se": "定语", "lk": [[37, "object of a preposition · 介词宾语"]], "ch": "the big tree 那棵大树"}, "37": {"w": "tree", "pos": "noun", "posL": "Noun · 名词", "ipa": "/triː/", "mean": "树", "se": "介词宾语", "lk": [[34, "preposition · 介词"], [36, "attribute · 定语"], [38, "attribute · 定语", "in our village", "定语"]], "ch": "under the big tree 在大树下"}, "38": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……里", "se": "介词", "lk": [[40, "object of a preposition · 介词宾语", "our village"], [37, "object of a preposition · 介词宾语"]], "ch": "in our village 在我们村里"}, "39": {"w": "our", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/ˈaʊə(r)/", "mean": "我们的", "se": "限定词", "lk": [[40, "object of a preposition · 介词宾语"]]}, "40": {"w": "village.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈvɪlɪdʒ/", "mean": "村子；村庄", "se": "介词宾语", "lk": [[38, "preposition · 介词"], [39, "determiner · 限定词"]], "ch": "in our village 在我们村里"}, "41": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[42, "predicate · 谓语"]]}, "42": {"w": "like", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/laɪk/", "mean": "喜欢", "se": "谓语", "lk": [[41, "subject · 主语"], [43, "object · 宾语", "taking photos"]], "ch": "like doing sth. 喜欢做某事"}, "43": {"w": "taking", "pos": "verb", "posL": "Gerund · 动名词（-ing 形式）", "ipa": "/ˈteɪkɪŋ/", "mean": "拍（照）", "se": "宾语", "lk": [[42, "predicate · 谓语"], [44, "object · 宾语"]], "ch": "take photos 拍照", "wb": "take 去掉 e 加 -ing → taking"}, "44": {"w": "photos", "pos": "noun", "posL": "Noun (Plural) · 名词复数", "ipa": "/ˈfəʊtəʊz/", "mean": "照片", "se": "宾语", "lk": [[43, "object · 宾语"]], "ch": "take photos 拍照", "wb": "photo + -s → photos"}, "45": {"w": "because", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/bɪˈkɒz/", "mean": "因为", "se": "连词", "lk": [[42, "predicate · 谓语"], [47, "predicate · 谓语"]], "ch": "because 引出原因，回答 Why"}, "46": {"w": "they", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/ðeɪ/", "mean": "它们（指照片）", "se": "主语", "lk": [[44, "referent · 指代对象", "photos"], [47, "predicate · 谓语"]]}, "47": {"w": "help", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/help/", "mean": "帮助", "se": "谓语", "lk": [[46, "subject · 主语"], [48, "object · 宾语"], [49, "object complement · 宾语补足语"]], "ch": "help sb. do sth. 帮助某人做某事"}, "48": {"w": "me", "pos": "pron", "posL": "Personal Pronoun · 人称代词（宾格）", "ipa": "/miː/", "mean": "我", "se": "宾语", "lk": [[47, "predicate · 谓语"]], "ch": "help me remember 帮我记住"}, "49": {"w": "remember", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/rɪˈmembə(r)/", "mean": "记住；想起", "se": "宾语补足语", "lk": [[47, "predicate · 谓语"], [51, "object · 宾语", "fun times"]], "ch": "help me remember 帮我记住"}, "50": {"w": "fun", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/fʌn/", "mean": "快乐的；有趣的", "se": "定语", "lk": [[51, "object · 宾语"]], "ch": "fun times 快乐的时光"}, "51": {"w": "times", "pos": "noun", "posL": "Noun (Plural) · 名词复数", "ipa": "/taɪmz/", "mean": "时光", "se": "宾语", "lk": [[49, "object complement · 宾语补足语"], [50, "attribute · 定语"]], "ch": "fun times 快乐的时光", "wb": "time 当“一段时光、经历”讲时可以用复数 times"}, "52": {"w": "with", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪð/", "mean": "和……一起", "se": "介词", "lk": [[51, "object · 宾语", "fun times", "宾语"], [54, "object of a preposition · 介词宾语", "my family"]], "ch": "with my family 和家人一起"}, "53": {"w": "my", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[54, "object of a preposition · 介词宾语"]]}, "54": {"w": "family.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈfæməli/", "mean": "家人", "se": "介词宾语", "lk": [[52, "preposition · 介词"], [53, "determiner · 限定词"]], "ch": "with my family 和家人一起"}, "55": {"w": "This", "pos": "det", "posL": "Demonstrative · 指示限定词", "ipa": "/ðɪs/", "mean": "这；今", "se": "限定词", "lk": [[56, "time adverbial · 时间状语"]], "ch": "this year 今年"}, "56": {"w": "year,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/jɪə(r)/", "mean": "年", "se": "时间状语", "lk": [[55, "determiner · 限定词"], [58, "predicate · 谓语"]], "ch": "this year 今年"}, "57": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[58, "predicate · 谓语"]]}, "58": {"w": "want", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/wɒnt/", "mean": "想要", "se": "谓语", "lk": [[57, "subject · 主语"], [60, "object · 宾语", "to plant"]], "ch": "want to do sth. 想要做某事"}, "59": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号，不单独译）", "se": "不定式", "lk": [[60, "object · 宾语"]], "ch": "want to do sth. 想要做某事"}, "60": {"w": "plant", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/plɑːnt/", "mean": "种；栽", "se": "宾语", "lk": [[58, "predicate · 谓语"], [63, "object · 宾语", "a small tree"]], "ch": "plant a tree 种树", "wb": "plant 作名词是“植物”"}, "61": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一棵", "se": "冠词", "lk": [[63, "object · 宾语"]]}, "62": {"w": "small", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/smɔːl/", "mean": "小的", "se": "定语", "lk": [[63, "object · 宾语"]], "ch": "a small tree 一棵小树"}, "63": {"w": "tree", "pos": "noun", "posL": "Noun · 名词", "ipa": "/triː/", "mean": "树", "se": "宾语", "lk": [[60, "object · 宾语"], [62, "attribute · 定语"]], "ch": "plant a tree 种树"}, "64": {"w": "for", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/fə(r)/", "mean": "为了（庆祝）", "se": "介词", "lk": [[60, "object · 宾语"], [67, "object of a preposition · 介词宾语", "my 14th birthday"]], "ch": "for my birthday 为我的生日"}, "65": {"w": "my", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[67, "object of a preposition · 介词宾语"]]}, "66": {"w": "14th", "pos": "num", "posL": "Ordinal Number · 序数词", "ipa": "fourteenth /ˌfɔːˈtiːnθ/", "mean": "第十四（个）", "se": "定语", "lk": [[67, "object of a preposition · 介词宾语"]], "ch": "my 14th birthday 我的 14 岁生日", "wb": "14 + th → 14th，读 fourteenth；14th birthday 是 14 岁生日，13th June 是 6 月 13 日"}, "67": {"w": "birthday.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈbɜːθdeɪ/", "mean": "生日", "se": "介词宾语", "lk": [[64, "preposition · 介词"], [66, "attribute · 定语"]], "ch": "my 14th birthday 我的 14 岁生日"}, "68": {"w": "I’d", "pos": "pron", "posL": "Pronoun + Modal Verb · 代词 + 情态动词（I would 的缩写）", "ipa": "/aɪd/", "mean": "我想（I would）", "se": "主语＋情态动词", "lk": [[69, "predicate · 谓语"], [71, "object · 宾语", "to watch"]], "ch": "would like to do 想要做某事（比 want to 客气）", "wb": "I’d = I would"}, "69": {"w": "like", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/laɪk/", "mean": "想要（would like）", "se": "谓语", "lk": [[68, "subject + modal verb · 主语＋情态动词"], [71, "object · 宾语", "to watch"]], "ch": "would like to do 想要做某事"}, "70": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号，不单独译）", "se": "不定式", "lk": [[71, "object · 宾语"]], "ch": "would like to do 想要做某事"}, "71": {"w": "watch", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/wɒtʃ/", "mean": "看着", "se": "宾语", "lk": [[69, "predicate · 谓语"], [72, "object · 宾语"], [73, "object complement · 宾语补足语"]], "ch": "watch sth. grow 看着某物长大"}, "72": {"w": "it", "pos": "pron", "posL": "Personal Pronoun · 人称代词（宾格）", "ipa": "/ɪt/", "mean": "它（那棵小树）", "se": "宾语", "lk": [[71, "object · 宾语"], [63, "referent · 指代对象", "tree"]]}, "73": {"w": "grow", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/ɡrəʊ/", "mean": "生长；长大", "se": "宾语补足语", "lk": [[71, "object · 宾语"], [72, "object · 宾语"]], "ch": "watch it grow 看着它长大", "wb": "过去式 grew"}, "74": {"w": "with", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪð/", "mean": "和……一起", "se": "介词", "lk": [[75, "object of a preposition · 介词宾语"], [73, "object complement · 宾语补足语"]], "ch": "grow with me 和我一起长大"}, "75": {"w": "me.", "pos": "pron", "posL": "Personal Pronoun · 人称代词（宾格）", "ipa": "/miː/", "mean": "我", "se": "介词宾语", "lk": [[74, "preposition · 介词"]], "ch": "grow with me 和我一起长大"}, "76": {"w": "When", "pos": "adv", "posL": "Question Word · 疑问副词", "ipa": "/wen/", "mean": "什么时候", "se": "表语", "lk": [[77, "linking verb · 系动词"], [79, "subject · 主语", "your birthday"]], "ch": "When is your birthday? 你的生日是哪天？"}, "77": {"w": "is", "pos": "verb", "posL": "Linking Verb · 系动词（be 的第三人称单数）", "ipa": "/ɪz/", "mean": "是", "se": "系动词", "lk": [[79, "subject · 主语", "your birthday"]]}, "78": {"w": "your", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/jɔː(r)/", "mean": "你的", "se": "限定词", "lk": [[79, "subject · 主语"]]}, "79": {"w": "birthday?", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈbɜːθdeɪ/", "mean": "生日", "se": "主语", "lk": [[78, "determiner · 限定词"], [77, "linking verb · 系动词"]]}, "80": {"w": "How", "pos": "adv", "posL": "Question Word · 疑问副词", "ipa": "/haʊ/", "mean": "怎样；如何", "se": "方式状语", "lk": [[83, "predicate · 谓语"]], "ch": "How do you …? 你怎样……？"}, "81": {"w": "do", "pos": "aux", "posL": "Auxiliary Verb · 助动词", "ipa": "/duː/", "mean": "（助动词，帮助构成疑问句，不译）", "se": "助动词", "lk": [[82, "subject · 主语"], [83, "predicate · 谓语"]], "ch": "How do you …? 你怎样……？"}, "82": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/juː/", "mean": "你", "se": "主语", "lk": [[83, "predicate · 谓语"]]}, "83": {"w": "celebrate", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/ˈselɪbreɪt/", "mean": "庆祝", "se": "谓语", "lk": [[81, "auxiliary verb · 助动词"], [82, "subject · 主语"], [84, "object · 宾语"]], "wb": "celebrate → celebration（庆祝，名词；标题 Celebrations 是它的复数）"}, "84": {"w": "it?", "pos": "pron", "posL": "Personal Pronoun · 人称代词（宾格）", "ipa": "/ɪt/", "mean": "它（你的生日）", "se": "宾语", "lk": [[83, "predicate · 谓语"], [79, "referent · 指代对象", "birthday"]]}}, "p2": {"0": {"w": "It’s", "pos": "pron", "posL": "Pronoun + Verb · 代词 + 系动词（It is 的缩写）", "ipa": "/ɪts/", "mean": "……是（it 不译）", "se": "形式主语＋系动词", "lk": [[3, "predicative · 表语", "a great idea"], [5, "real subject · 真正的主语", "to plant"]], "ch": "It’s a great idea to do …  做……是个好主意", "wb": "It’s = It is；it 只占主语的位置，真正说的是后面的 to plant a tree"}, "1": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一个", "se": "冠词", "lk": [[3, "predicative · 表语"]]}, "2": {"w": "great", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɡreɪt/", "mean": "极好的", "se": "定语", "lk": [[3, "predicative · 表语"]], "ch": "a great idea 一个好主意"}, "3": {"w": "idea", "pos": "noun", "posL": "Noun · 名词", "ipa": "/aɪˈdɪə/", "mean": "主意；想法", "se": "表语", "lk": [[0, "formal subject + linking verb · 形式主语＋系动词"], [2, "attribute · 定语"]], "ch": "a great idea 一个好主意"}, "4": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号，不单独译）", "se": "不定式", "lk": [[5, "real subject · 真正的主语"]], "ch": "It’s … to do …  做……是……"}, "5": {"w": "plant", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/plɑːnt/", "mean": "种", "se": "真正的主语", "lk": [[0, "formal subject + linking verb · 形式主语＋系动词"], [7, "object · 宾语", "a tree"]], "ch": "plant a tree 种树"}, "6": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一棵", "se": "冠词", "lk": [[7, "object · 宾语"]]}, "7": {"w": "tree", "pos": "noun", "posL": "Noun · 名词", "ipa": "/triː/", "mean": "树", "se": "宾语", "lk": [[5, "real subject · 真正的主语"]], "ch": "plant a tree 种树"}, "8": {"w": "for", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/fə(r)/", "mean": "为了（庆祝）", "se": "介词", "lk": [[5, "real subject · 真正的主语"], [10, "object of a preposition · 介词宾语", "your birthday"]], "ch": "for your birthday 为你的生日"}, "9": {"w": "your", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/jɔː(r)/", "mean": "你的（指于小明）", "se": "限定词", "lk": [[10, "object of a preposition · 介词宾语"]]}, "10": {"w": "birthday!", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈbɜːθdeɪ/", "mean": "生日", "se": "介词宾语", "lk": [[8, "preposition · 介词"], [9, "determiner · 限定词"]], "ch": "for your birthday 为你的生日"}, "11": {"w": "My", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[12, "subject · 主语"]]}, "12": {"w": "birthday", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈbɜːθdeɪ/", "mean": "生日", "se": "主语", "lk": [[11, "determiner · 限定词"], [13, "linking verb · 系动词"]]}, "13": {"w": "is", "pos": "verb", "posL": "Linking Verb · 系动词（be 的第三人称单数）", "ipa": "/ɪz/", "mean": "是", "se": "系动词", "lk": [[12, "subject · 主语"], [14, "predicative · 表语", "on 28th July", "表语"]]}, "14": {"w": "on", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒn/", "mean": "在（某一天）", "se": "介词", "lk": [[12, "subject · 主语"], [16, "object of a preposition · 介词宾语", "28th July"]], "ch": "on 28th July 在 7 月 28 日"}, "15": {"w": "28th", "pos": "num", "posL": "Ordinal Number · 序数词", "ipa": "twenty-eighth /ˌtwentiˈeɪtθ/", "mean": "第二十八（28 日）", "se": "定语", "lk": [[14, "preposition · 介词"]], "ch": "on 28th July 在 7 月 28 日", "wb": "28 + th → 28th，读 twenty-eighth"}, "16": {"w": "July.", "pos": "noun", "posL": "Proper Noun · 专有名词（月份）", "ipa": "/dʒuˈlaɪ/", "mean": "七月", "se": "介词宾语", "lk": [[14, "preposition · 介词"]], "ch": "on 28th July 在 7 月 28 日", "wb": "月份名首字母大写"}, "17": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我（朱迪）", "se": "主语", "lk": [[19, "predicate · 谓语"]]}, "18": {"w": "usually", "pos": "adv", "posL": "Adverb of Frequency · 频度副词", "ipa": "/ˈjuːʒuəli/", "mean": "通常", "se": "状语", "lk": [[19, "predicate · 谓语"]], "wb": "usual（通常的）+ -ly → usually"}, "19": {"w": "have", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/hæv/", "mean": "举行；开（派对）", "se": "谓语", "lk": [[17, "subject · 主语"], [21, "object · 宾语", "a party"]], "ch": "have a party 开派对"}, "20": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一个", "se": "冠词", "lk": [[21, "object · 宾语"]]}, "21": {"w": "party", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpɑːti/", "mean": "派对；聚会", "se": "宾语", "lk": [[19, "predicate · 谓语"]], "ch": "have a party 开派对", "wb": "复数 parties"}, "22": {"w": "with", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪð/", "mean": "和……一起", "se": "介词", "lk": [[19, "predicate · 谓语"], [24, "object of a preposition · 介词宾语", "my friends"]], "ch": "with my friends 和朋友们一起"}, "23": {"w": "my", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[24, "object of a preposition · 介词宾语"]]}, "24": {"w": "friends", "pos": "noun", "posL": "Noun (Plural) · 名词复数", "ipa": "/frendz/", "mean": "朋友们", "se": "介词宾语", "lk": [[22, "preposition · 介词"], [23, "determiner · 限定词"]], "wb": "friend + -s → friends"}, "25": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号，这里表示目的）", "se": "不定式", "lk": [[26, "purpose adverbial · 目的状语"]], "ch": "to celebrate 为了庆祝"}, "26": {"w": "celebrate.", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/ˈselɪbreɪt/", "mean": "庆祝", "se": "目的状语", "lk": [[19, "predicate · 谓语"]], "ch": "have a party to celebrate 开个派对来庆祝"}, "27": {"w": "My", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[28, "subject · 主语"]]}, "28": {"w": "mother", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈmʌðə(r)/", "mean": "妈妈；母亲", "se": "主语", "lk": [[27, "determiner · 限定词"], [30, "predicate · 谓语"]]}, "29": {"w": "always", "pos": "adv", "posL": "Adverb of Frequency · 频度副词", "ipa": "/ˈɔːlweɪz/", "mean": "总是", "se": "状语", "lk": [[30, "predicate · 谓语"]]}, "30": {"w": "makes", "pos": "verb", "posL": "Verb (3rd Person Singular) · 动词第三人称单数", "ipa": "/meɪks/", "mean": "做；制作", "se": "谓语", "lk": [[28, "subject · 主语"], [34, "object · 宾语", "cake"]], "ch": "make a cake 做蛋糕", "wb": "make + -s（主语 my mother 是第三人称单数）"}, "31": {"w": "my", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[34, "object · 宾语"]]}, "32": {"w": "favourite", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈfeɪvərɪt/", "mean": "最喜欢的", "se": "定语", "lk": [[34, "object · 宾语"]], "wb": "英式拼写 favourite，美式拼写 favorite"}, "33": {"w": "chocolate", "pos": "noun", "posL": "Noun as Modifier · 名词作定语", "ipa": "/ˈtʃɒklət/", "mean": "巧克力（的）", "se": "定语", "lk": [[34, "object · 宾语"]], "ch": "chocolate cake 巧克力蛋糕"}, "34": {"w": "cake.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/keɪk/", "mean": "蛋糕", "se": "宾语", "lk": [[30, "predicate · 谓语"], [32, "attribute · 定语"], [33, "attribute · 定语"]], "ch": "chocolate cake 巧克力蛋糕"}, "35": {"w": "Everyone", "pos": "pron", "posL": "Indefinite Pronoun · 不定代词", "ipa": "/ˈevriwʌn/", "mean": "每个人；大家", "se": "主语", "lk": [[36, "predicate · 谓语"]], "wb": "every + one；作主语时动词用单数：Everyone sings"}, "36": {"w": "sings", "pos": "verb", "posL": "Verb (3rd Person Singular) · 动词第三人称单数", "ipa": "/sɪŋz/", "mean": "唱", "se": "谓语", "lk": [[35, "subject · 主语"], [40, "object · 宾语", "the Happy Birthday song"]], "ch": "sing a song 唱歌", "wb": "sing + -s（主语 everyone 当单数）"}, "37": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "那首", "se": "冠词", "lk": [[40, "object · 宾语"]]}, "38": {"w": "“Happy", "pos": "noun", "posL": "Proper Noun (Song Title) · 专有名词（歌名）", "ipa": "/ˈhæpi ˈbɜːθdeɪ/", "mean": "《生日快乐》（歌名）", "se": "定语", "lk": [[40, "object · 宾语"]], "ch": "the “Happy Birthday” song 《生日快乐》歌", "wb": "引号里是歌名，像名字一样修饰 song", "grp": [38, 39], "head": "Happy Birthday"}, "39": {"w": "Birthday”", "pos": "noun", "posL": "Proper Noun (Song Title) · 专有名词（歌名）", "ipa": "/ˈhæpi ˈbɜːθdeɪ/", "mean": "《生日快乐》（歌名）", "se": "定语", "lk": [[40, "object · 宾语"]], "ch": "the “Happy Birthday” song 《生日快乐》歌", "wb": "引号里是歌名，像名字一样修饰 song", "grp": [38, 39], "head": "Happy Birthday"}, "40": {"w": "song,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/sɒŋ/", "mean": "歌", "se": "宾语", "lk": [[36, "predicate · 谓语"], [38, "attribute · 定语", "Happy Birthday"]]}, "41": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "并且；然后", "se": "连词", "lk": [[36, "predicate · 谓语"], [44, "predicate · 谓语"]]}, "42": {"w": "then", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ðen/", "mean": "然后", "se": "时间状语", "lk": [[44, "predicate · 谓语"]], "ch": "and then 然后"}, "43": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[44, "predicate · 谓语"], [48, "predicate · 谓语"]]}, "44": {"w": "make", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/meɪk/", "mean": "许（愿）", "se": "谓语", "lk": [[43, "subject · 主语"], [46, "object · 宾语"]], "ch": "make a wish 许愿"}, "45": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一个", "se": "冠词", "lk": [[46, "object · 宾语"]], "ch": "make a wish 许愿"}, "46": {"w": "wish", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɪʃ/", "mean": "愿望", "se": "宾语", "lk": [[44, "predicate · 谓语"]], "ch": "make a wish 许愿", "wb": "wish 也可作动词：I wish … 我希望……"}, "47": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "然后；并且", "se": "连词", "lk": [[44, "predicate · 谓语"], [48, "predicate · 谓语"]]}, "48": {"w": "blow", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/bləʊ/", "mean": "吹", "se": "谓语", "lk": [[43, "subject · 主语"], [49, "particle · 小品词"], [51, "object · 宾语", "the candles"]], "ch": "blow out 吹灭", "wb": "过去式 blew"}, "49": {"w": "out", "pos": "adv", "posL": "Adverb (Particle) · 副词（小品词）", "ipa": "/aʊt/", "mean": "（吹）灭", "se": "小品词", "lk": [[48, "predicate · 谓语"]], "ch": "blow out 吹灭（out 和 blow 连成一个短语动词，不能省）"}, "50": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "那些", "se": "冠词", "lk": [[51, "object · 宾语"]]}, "51": {"w": "candles.", "pos": "noun", "posL": "Noun (Plural) · 名词复数", "ipa": "/ˈkændlz/", "mean": "蜡烛", "se": "宾语", "lk": [[48, "predicate · 谓语"]], "ch": "blow out the candles 吹灭蜡烛", "wb": "candle + -s → candles"}, "52": {"w": "Next,", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/nekst/", "mean": "接下来；然后", "se": "时间状语", "lk": [[54, "predicate · 谓语"]]}, "53": {"w": "we", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/wiː/", "mean": "我们（派对上的大家）", "se": "主语", "lk": [[54, "predicate · 谓语"]]}, "54": {"w": "enjoy", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/ɪnˈdʒɔɪ/", "mean": "享用；享受", "se": "谓语", "lk": [[53, "subject · 主语"], [56, "object · 宾语", "the cake"]], "ch": "enjoy the cake 享用蛋糕"}, "55": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "那个（蛋糕）", "se": "冠词", "lk": [[56, "object · 宾语"]]}, "56": {"w": "cake,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/keɪk/", "mean": "蛋糕", "se": "宾语", "lk": [[54, "predicate · 谓语"]]}, "57": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "并且", "se": "连词", "lk": [[54, "predicate · 谓语"], [59, "predicate · 谓语"]]}, "58": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[59, "predicate · 谓语"]]}, "59": {"w": "open", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/ˈəʊpən/", "mean": "打开", "se": "谓语", "lk": [[58, "subject · 主语"], [62, "object · 宾语", "all my gifts"]], "ch": "open gifts 拆礼物"}, "60": {"w": "all", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ɔːl/", "mean": "所有的", "se": "限定词", "lk": [[62, "object · 宾语"]], "ch": "all my gifts 我所有的礼物（all 放在 my 前面）"}, "61": {"w": "my", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[62, "object · 宾语"]]}, "62": {"w": "gifts.", "pos": "noun", "posL": "Noun (Plural) · 名词复数", "ipa": "/ɡɪfts/", "mean": "礼物", "se": "宾语", "lk": [[59, "predicate · 谓语"], [60, "determiner · 限定词"], [61, "determiner · 限定词"]], "wb": "gift + -s → gifts"}, "63": {"w": "My", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[64, "subject · 主语"]]}, "64": {"w": "father", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈfɑːðə(r)/", "mean": "爸爸；父亲", "se": "主语", "lk": [[63, "determiner · 限定词"], [65, "predicate · 谓语"]]}, "65": {"w": "marks", "pos": "verb", "posL": "Verb (3rd Person Singular) · 动词第三人称单数", "ipa": "/mɑːks/", "mean": "标出；做记号", "se": "谓语", "lk": [[64, "subject · 主语"], [67, "object · 宾语", "my height"], [68, "place adverbial · 地点状语", "on the door", "地点状语"]], "ch": "mark my height 给我量身高、画记号", "wb": "mark + -s（主语 my father 是第三人称单数）；下一句的 marks 是名词“记号”"}, "66": {"w": "my", "pos": "det", "posL": "Possessive determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[67, "object · 宾语"]]}, "67": {"w": "height", "pos": "noun", "posL": "Noun · 名词", "ipa": "/haɪt/", "mean": "身高", "se": "宾语", "lk": [[65, "predicate · 谓语"], [66, "determiner · 限定词"]], "wb": "high（高的）→ height（高度），读 /haɪt/"}, "68": {"w": "on", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒn/", "mean": "在……上", "se": "介词", "lk": [[65, "predicate · 谓语"], [70, "object of a preposition · 介词宾语", "the door"]], "ch": "on the door 在门上"}, "69": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "那扇", "se": "冠词", "lk": [[70, "object of a preposition · 介词宾语"]]}, "70": {"w": "door", "pos": "noun", "posL": "Noun · 名词", "ipa": "/dɔː(r)/", "mean": "门", "se": "介词宾语", "lk": [[68, "preposition · 介词"]], "ch": "on the door 在门上"}, "71": {"w": "every", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ˈevri/", "mean": "每一", "se": "限定词", "lk": [[72, "time adverbial · 时间状语"]], "ch": "every year 每年"}, "72": {"w": "year.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/jɪə(r)/", "mean": "年", "se": "时间状语", "lk": [[71, "determiner · 限定词"], [65, "predicate · 谓语"]], "ch": "every year 每年"}, "73": {"w": "It’s", "pos": "pron", "posL": "Pronoun + Verb · 代词 + 系动词（It is 的缩写）", "ipa": "/ɪts/", "mean": "……是（it 不译）", "se": "形式主语＋系动词", "lk": [[74, "predicative · 表语"], [76, "real subject · 真正的主语", "to look at"]], "ch": "It’s fun to do …  做……很有趣", "wb": "It’s = It is；it 只占主语的位置，真正说的是 to look at the marks"}, "74": {"w": "fun", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/fʌn/", "mean": "有趣的", "se": "表语", "lk": [[73, "formal subject + linking verb · 形式主语＋系动词"]], "ch": "It’s fun to …  ……很有趣"}, "75": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号，不单独译）", "se": "不定式", "lk": [[76, "real subject · 真正的主语"]]}, "76": {"w": "look", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/lʊk/", "mean": "看", "se": "真正的主语", "lk": [[73, "formal subject + linking verb · 形式主语＋系动词"], [79, "object of a preposition · 介词宾语", "the marks"]], "ch": "look at 看"}, "77": {"w": "at", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ət/", "mean": "（看）向", "se": "介词", "lk": [[76, "real subject · 真正的主语"], [79, "object of a preposition · 介词宾语", "the marks"]], "ch": "look at 看"}, "78": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "那些", "se": "冠词", "lk": [[79, "object of a preposition · 介词宾语"]]}, "79": {"w": "marks", "pos": "noun", "posL": "Noun (Plural) · 名词复数", "ipa": "/mɑːks/", "mean": "记号", "se": "介词宾语", "lk": [[77, "preposition · 介词"]], "wb": "mark + -s；上一句的 marks 是动词，这里是名词"}, "80": {"w": "later.", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈleɪtə(r)/", "mean": "以后；后来", "se": "时间状语", "lk": [[76, "real subject · 真正的主语"]]}, "81": {"w": "Next", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/nekst/", "mean": "下一（次）", "se": "定语", "lk": [[82, "time adverbial · 时间状语"]], "ch": "next time 下一次"}, "82": {"w": "time,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/taɪm/", "mean": "次", "se": "时间状语", "lk": [[81, "attribute · 定语"], [85, "predicate · 谓语"]], "ch": "next time 下一次"}, "83": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[85, "predicate · 谓语"]]}, "84": {"w": "also", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈɔːlsəʊ/", "mean": "也", "se": "状语", "lk": [[85, "predicate · 谓语"]]}, "85": {"w": "want", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/wɒnt/", "mean": "想要", "se": "谓语", "lk": [[83, "subject · 主语"], [87, "object · 宾语", "to do"]], "ch": "want to do sth. 想要做某事"}, "86": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号，不单独译）", "se": "不定式", "lk": [[87, "object · 宾语"]]}, "87": {"w": "do", "pos": "verb", "posL": "Verb (Base) · 动词原形", "ipa": "/duː/", "mean": "做", "se": "宾语", "lk": [[85, "predicate · 谓语"], [88, "object · 宾语", "something different"]], "ch": "do something different 做点不一样的事"}, "88": {"w": "something", "pos": "pron", "posL": "Indefinite Pronoun · 不定代词", "ipa": "/ˈsʌmθɪŋ/", "mean": "某件事", "se": "宾语", "lk": [[87, "object · 宾语"], [89, "attribute · 定语"]], "wb": "some + thing；形容词修饰 something 要放在后面：something different"}, "89": {"w": "different.", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈdɪfrənt/", "mean": "不同的；不一样的", "se": "定语", "lk": [[88, "object · 宾语"]], "ch": "something different 一些不一样的事"}, "90": {"w": "Any", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ˈeni/", "mean": "什么（好主意）", "se": "限定词", "lk": [[92, "object · 宾语"]], "ch": "Any good ideas? 有什么好主意吗？"}, "91": {"w": "good", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɡʊd/", "mean": "好的", "se": "定语", "lk": [[92, "object · 宾语"]]}, "92": {"w": "ideas?", "pos": "noun", "posL": "Noun (Plural) · 名词复数", "ipa": "/aɪˈdɪəz/", "mean": "主意；想法", "se": "宾语", "lk": [[90, "determiner · 限定词"], [91, "attribute · 定语"]], "ch": "Any good ideas? = Do you have any good ideas?（省略了 Do you have）", "wb": "idea + -s → ideas"}}};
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
    const ENTMAP = {"p1": {"words": {"0": {"ent": "cal", "focus": 5}, "1": {"ent": "cal", "focus": 5}, "2": {"ent": "", "focus": 2}, "3": {"ent": "boy", "focus": 5, "ground": "cal", "play": false}, "4": {"ent": "cal", "focus": 5}, "5": {"ent": "cal", "focus": 5}, "6": {"ent": "eating", "focus": 15, "ground": "cal", "play": false}, "7": {"ent": "cal", "focus": 8}, "8": {"ent": "cal", "focus": 8}, "9": {"ent": "boy", "focus": 9}, "10": {"ent": "", "focus": 10}, "11": {"ent": "eating", "focus": 15, "play": 9}, "12": {"ent": "noodles", "focus": 13}, "13": {"ent": "noodles", "focus": 13}, "14": {"ent": "noodles", "focus": 15, "ground": "eggs", "play": false}, "15": {"ent": "eggs", "focus": 15}, "16": {"ent": "strand", "focus": 17}, "17": {"ent": "strand", "focus": 17}, "18": {"ent": "", "focus": 18}, "19": {"ent": "", "focus": 19}, "20": {"ent": "", "focus": 20}, "21": {"ent": "", "focus": 21, "ground": "", "play": false}, "22": {"ent": "", "focus": 22}, "23": {"ent": "", "focus": 23}, "24": {"ent": "", "focus": 24}, "25": {"ent": "", "focus": 25}, "26": {"ent": "family", "focus": 29}, "27": {"ent": "family", "focus": 29}, "28": {"ent": "", "focus": 28}, "29": {"ent": "boy", "focus": 29}, "30": {"ent": "shot", "focus": 33, "play": 30}, "31": {"ent": "photo", "focus": 33}, "32": {"ent": "photo", "focus": 33}, "33": {"ent": "together", "focus": 33}, "34": {"ent": "together", "focus": 37, "viz": "under", "ground": "tree", "play": false}, "35": {"ent": "tree", "focus": 37}, "36": {"ent": "tree", "focus": 37}, "37": {"ent": "tree", "focus": 37}, "38": {"ent": "tree", "focus": 40, "ground": "village", "play": false}, "39": {"ent": "village", "focus": 40}, "40": {"ent": "village", "focus": 40}, "41": {"ent": "boy", "focus": 41}, "42": {"ent": "lookphoto", "focus": 44, "play": false}, "43": {"ent": "photo", "focus": 44, "play": false}, "44": {"ent": "photo", "focus": 44}, "45": {"ent": "", "focus": 45}, "46": {"ent": "photo", "focus": 46}, "47": {"ent": "lookphoto", "focus": 51, "play": false}, "48": {"ent": "boy", "focus": 48}, "49": {"ent": "lookphoto", "focus": 54, "play": false}, "50": {"ent": "photo", "focus": 51}, "51": {"ent": "photo", "focus": 51}, "52": {"ent": "photo", "focus": 54, "ground": "family", "play": false}, "53": {"ent": "family", "focus": 54}, "54": {"ent": "family", "focus": 54}, "55": {"ent": "", "focus": 55}, "56": {"ent": "", "focus": 56}, "57": {"ent": "boy", "focus": 57}, "58": {"ent": "", "focus": 58, "play": false}, "59": {"ent": "", "focus": 59}, "60": {"ent": "wishTree", "focus": 62, "play": 60}, "61": {"ent": "wishTree", "focus": 63}, "62": {"ent": "wishTree", "focus": 63}, "63": {"ent": "wishTree", "focus": 63}, "64": {"ent": "wishTree", "focus": 67, "ground": "cal", "play": false}, "65": {"ent": "boy", "focus": 67}, "66": {"ent": "", "focus": 67}, "67": {"ent": "", "focus": 67}, "68": {"ent": "boy", "focus": 68}, "69": {"ent": "", "focus": 69}, "70": {"ent": "", "focus": 70}, "71": {"ent": "watching", "focus": 75, "play": false}, "72": {"ent": "wishTree", "focus": 72}, "73": {"ent": "wishTree", "focus": 75, "play": 73}, "74": {"ent": "wishTree", "focus": 75, "ground": "boy", "play": false}, "75": {"ent": "boy", "focus": 75}, "76": {"ent": "", "focus": 76}, "77": {"ent": "", "focus": 77}, "78": {"ent": "", "focus": 78}, "79": {"ent": "", "focus": 79}, "80": {"ent": "", "focus": 80}, "81": {"ent": "", "focus": 81}, "82": {"ent": "", "focus": 82}, "83": {"ent": "", "focus": 83}, "84": {"ent": "", "focus": 84}}, "pins": {"boy": "I", "tree": "big tree", "wishTree": "small tree", "cal": "13th June", "noodles": "birthday noodles", "eggs": "eggs", "strand": "Long noodles", "family": "my family", "photo": "photo", "village": "our village"}, "pick": ["boy", "cal", "noodles", "eggs", "strand", "family", "photo", "tree", "village", "wishTree"]}, "p2": {"words": {"0": {"ent": "", "focus": 0}, "1": {"ent": "idea", "focus": 7}, "2": {"ent": "judy", "focus": 3}, "3": {"ent": "idea", "focus": 7}, "4": {"ent": "", "focus": 4}, "5": {"ent": "wishTree", "focus": 7, "play": false}, "6": {"ent": "wishTree", "focus": 7}, "7": {"ent": "wishTree", "focus": 7}, "8": {"ent": "wishTree", "focus": 10, "ground": "cal", "play": false}, "9": {"ent": "xm", "focus": 9}, "10": {"ent": "", "focus": 10}, "11": {"ent": "cal", "focus": 16}, "12": {"ent": "cal", "focus": 16}, "13": {"ent": "", "focus": 13}, "14": {"ent": "judy", "focus": 16, "ground": "cal", "play": false}, "15": {"ent": "cal", "focus": 16}, "16": {"ent": "cal", "focus": 16}, "17": {"ent": "judy", "focus": 17}, "18": {"ent": "", "focus": 18}, "19": {"ent": "party", "focus": 24, "play": 19}, "20": {"ent": "party", "focus": 24}, "21": {"ent": "party", "focus": 24}, "22": {"ent": "judy", "focus": 24, "ground": "friends", "play": false}, "23": {"ent": "friends", "focus": 24}, "24": {"ent": "friends", "focus": 24}, "25": {"ent": "", "focus": 25}, "26": {"ent": "party", "focus": 26, "play": false}, "27": {"ent": "mom", "focus": 28}, "28": {"ent": "mom", "focus": 28}, "29": {"ent": "", "focus": 29}, "30": {"ent": "madeCake", "focus": 34, "play": false}, "31": {"ent": "cake", "focus": 34}, "32": {"ent": "cake", "focus": 34}, "33": {"ent": "cake", "focus": 34}, "34": {"ent": "cake", "focus": 34}, "35": {"ent": "everyone", "focus": 36}, "36": {"ent": "everyone", "focus": 38, "play": 35}, "37": {"ent": "everyone", "focus": 37}, "38": {"ent": "everyone", "focus": 38, "play": false}, "39": {"ent": "everyone", "focus": 39, "play": false}, "40": {"ent": "everyone", "focus": 40, "play": false}, "41": {"ent": "", "focus": 41}, "42": {"ent": "", "focus": 42}, "43": {"ent": "judy", "focus": 43}, "44": {"ent": "judy", "focus": 44, "play": 43}, "45": {"ent": "judy", "focus": 45}, "46": {"ent": "judy", "focus": 46}, "47": {"ent": "", "focus": 47}, "48": {"ent": "blow", "focus": 51, "play": 47}, "49": {"ent": "candles", "focus": 51}, "50": {"ent": "candles", "focus": 51}, "51": {"ent": "candles", "focus": 51}, "52": {"ent": "", "focus": 52}, "53": {"ent": "kids", "focus": 56}, "54": {"ent": "eat", "focus": 54, "play": 52}, "55": {"ent": "cake", "focus": 56}, "56": {"ent": "cake", "focus": 56}, "57": {"ent": "", "focus": 57}, "58": {"ent": "judy", "focus": 58}, "59": {"ent": "opening", "focus": 62, "play": 58}, "60": {"ent": "gifts", "focus": 62}, "61": {"ent": "gifts", "focus": 62}, "62": {"ent": "gifts", "focus": 62}, "63": {"ent": "dad", "focus": 64}, "64": {"ent": "dad", "focus": 64}, "65": {"ent": "marking", "focus": 65, "play": 63}, "66": {"ent": "height", "focus": 67}, "67": {"ent": "height", "focus": 67}, "68": {"ent": "newMark", "focus": 70, "ground": "door", "play": false}, "69": {"ent": "door", "focus": 70}, "70": {"ent": "door", "focus": 70}, "71": {"ent": "marks", "focus": 72, "viz": "years"}, "72": {"ent": "marks", "focus": 72, "viz": "years"}, "73": {"ent": "", "focus": 73}, "74": {"ent": "", "focus": 74}, "75": {"ent": "", "focus": 75}, "76": {"ent": "lookMarks", "focus": 80, "play": 75}, "77": {"ent": "judy", "focus": 80, "play": false, "ground": "marks"}, "78": {"ent": "marks", "focus": 79}, "79": {"ent": "marks", "focus": 79}, "80": {"ent": "", "focus": 80}, "81": {"ent": "", "focus": 81}, "82": {"ent": "", "focus": 82}, "83": {"ent": "judy", "focus": 83}, "84": {"ent": "", "focus": 84}, "85": {"ent": "", "focus": 85}, "86": {"ent": "", "focus": 86}, "87": {"ent": "", "focus": 87, "play": false}, "88": {"ent": "", "focus": 88}, "89": {"ent": "", "focus": 89}, "90": {"ent": "", "focus": 90}, "91": {"ent": "", "focus": 91}, "92": {"ent": "", "focus": 92}}, "pins": {"judy": "I", "mom": "mother", "dad": "father", "friends": "friends", "xm": "your", "wishTree": "tree", "cal": "28th July", "cake": "cake", "candles": "candles", "gifts": "gifts", "door": "door", "marks": "marks"}, "pick": ["xm", "judy", "wishTree", "cal", "friends", "mom", "cake", "candles", "gifts", "dad", "door", "marks"]}};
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
    const CARDS = {"p1": {"mybday": {"pos": "noun", "role": "我的生日", "scene": "", "links": []}, "is1": {"pos": "verb", "role": "是", "scene": "", "links": []}, "on13": {"pos": "phr", "role": "在 6 月 13 日", "scene": "", "links": []}, "onthat": {"pos": "phr", "role": "在那一天", "scene": "", "links": []}, "i1": {"pos": "pron", "role": "我（于小明）", "scene": "", "links": []}, "always": {"pos": "adv", "role": "总是", "scene": "", "links": []}, "eat": {"pos": "verb", "role": "吃", "scene": "", "links": []}, "noodles": {"pos": "noun", "role": "生日面（长寿面）", "scene": "", "links": []}, "witheggs": {"pos": "phr", "role": "加鸡蛋的", "scene": "", "links": []}, "longn": {"pos": "noun", "role": "长长的面条", "scene": "", "links": []}, "are": {"pos": "verb", "role": "是", "scene": "", "links": []}, "symbol": {"pos": "phr", "role": "……的象征", "scene": "", "links": []}, "longlife": {"pos": "noun", "role": "长寿", "scene": "", "links": []}, "every1": {"pos": "phr", "role": "每年", "scene": "", "links": []}, "family": {"pos": "noun", "role": "我和我的家人", "scene": "", "links": []}, "take": {"pos": "phr", "role": "拍照", "scene": "", "links": []}, "together": {"pos": "adv", "role": "一起", "scene": "", "links": []}, "under": {"pos": "prep", "role": "在……下面", "scene": "", "links": []}, "bigtree": {"pos": "noun", "role": "那棵大树", "scene": "", "links": []}, "village": {"pos": "phr", "role": "在我们村里", "scene": "", "links": []}, "i2": {"pos": "pron", "role": "我", "scene": "", "links": []}, "like": {"pos": "verb", "role": "喜欢", "scene": "", "links": []}, "taking": {"pos": "phr", "role": "拍照（动名词短语）", "scene": "", "links": []}, "because": {"pos": "conj", "role": "因为", "scene": "", "links": []}, "they": {"pos": "pron", "role": "它们（照片）", "scene": "", "links": []}, "help": {"pos": "phr", "role": "帮助我", "scene": "", "links": []}, "remember": {"pos": "verb", "role": "记住", "scene": "", "links": []}, "funtimes": {"pos": "noun", "role": "快乐的时光", "scene": "", "links": []}, "withfam": {"pos": "phr", "role": "和我的家人（一起）", "scene": "", "links": []}, "thisyear": {"pos": "phr", "role": "今年", "scene": "", "links": []}, "i3": {"pos": "pron", "role": "我", "scene": "", "links": []}, "want": {"pos": "phr", "role": "想要", "scene": "", "links": []}, "plant": {"pos": "verb", "role": "种", "scene": "", "links": []}, "smalltree": {"pos": "noun", "role": "一棵小树", "scene": "", "links": []}, "for14": {"pos": "phr", "role": "为了我的 14 岁生日", "scene": "", "links": []}, "idlike": {"pos": "phr", "role": "我想要（I would like to）", "scene": "", "links": []}, "watch": {"pos": "verb", "role": "看着", "scene": "", "links": []}, "it1": {"pos": "pron", "role": "它（那棵小树）", "scene": "", "links": []}, "grow": {"pos": "verb", "role": "生长", "scene": "", "links": []}, "withme": {"pos": "phr", "role": "和我一起", "scene": "", "links": []}, "when": {"pos": "adv", "role": "什么时候", "scene": "", "links": []}, "is2": {"pos": "verb", "role": "是", "scene": "", "links": []}, "yourbday": {"pos": "noun", "role": "你的生日", "scene": "", "links": []}, "how": {"pos": "adv", "role": "怎样", "scene": "", "links": []}, "do": {"pos": "verb", "role": "（助动词，构成疑问）", "scene": "", "links": []}, "you": {"pos": "pron", "role": "你", "scene": "", "links": []}, "celebrate": {"pos": "verb", "role": "庆祝", "scene": "", "links": []}, "it2": {"pos": "pron", "role": "它（你的生日）", "scene": "", "links": []}}, "p2": {"its": {"pos": "phr", "role": "（It is）……是（it 是形式主语，不译）", "scene": "", "links": []}, "greatidea": {"pos": "noun", "role": "一个好主意", "scene": "", "links": []}, "toplant": {"pos": "verb", "role": "种（不定式）", "scene": "", "links": []}, "atree": {"pos": "noun", "role": "一棵树", "scene": "", "links": []}, "foryour": {"pos": "phr", "role": "为你的生日", "scene": "", "links": []}, "mybday": {"pos": "noun", "role": "我的生日", "scene": "", "links": []}, "is": {"pos": "verb", "role": "是", "scene": "", "links": []}, "on28": {"pos": "phr", "role": "在 7 月 28 日", "scene": "", "links": []}, "i1": {"pos": "pron", "role": "我（朱迪）", "scene": "", "links": []}, "usually": {"pos": "adv", "role": "通常", "scene": "", "links": []}, "haveparty": {"pos": "phr", "role": "开派对", "scene": "", "links": []}, "withfriends": {"pos": "phr", "role": "和我的朋友们", "scene": "", "links": []}, "tocel": {"pos": "verb", "role": "来庆祝（不定式表目的）", "scene": "", "links": []}, "mother": {"pos": "noun", "role": "我妈妈", "scene": "", "links": []}, "always": {"pos": "adv", "role": "总是", "scene": "", "links": []}, "makes": {"pos": "verb", "role": "做", "scene": "", "links": []}, "cake": {"pos": "noun", "role": "我最喜欢的巧克力蛋糕", "scene": "", "links": []}, "everyone": {"pos": "pron", "role": "每个人", "scene": "", "links": []}, "sings": {"pos": "verb", "role": "唱", "scene": "", "links": []}, "song": {"pos": "noun", "role": "《生日快乐》歌", "scene": "", "links": []}, "and1": {"pos": "conj", "role": "并且", "scene": "", "links": []}, "then": {"pos": "adv", "role": "然后", "scene": "", "links": []}, "i2": {"pos": "pron", "role": "我", "scene": "", "links": []}, "wish": {"pos": "phr", "role": "许愿", "scene": "", "links": []}, "and2": {"pos": "conj", "role": "和；然后", "scene": "", "links": []}, "blowout": {"pos": "phr", "role": "吹灭", "scene": "", "links": []}, "candles": {"pos": "noun", "role": "蜡烛", "scene": "", "links": []}, "next1": {"pos": "adv", "role": "接下来", "scene": "", "links": []}, "we": {"pos": "pron", "role": "我们（派对上的大家）", "scene": "", "links": []}, "enjoy": {"pos": "verb", "role": "享用", "scene": "", "links": []}, "thecake": {"pos": "noun", "role": "蛋糕", "scene": "", "links": []}, "and3": {"pos": "conj", "role": "并且", "scene": "", "links": []}, "i3": {"pos": "pron", "role": "我", "scene": "", "links": []}, "open": {"pos": "verb", "role": "打开", "scene": "", "links": []}, "gifts": {"pos": "noun", "role": "我所有的礼物", "scene": "", "links": []}, "father": {"pos": "noun", "role": "我爸爸", "scene": "", "links": []}, "marks": {"pos": "verb", "role": "做记号、标出", "scene": "", "links": []}, "height": {"pos": "noun", "role": "我的身高", "scene": "", "links": []}, "door": {"pos": "phr", "role": "在门上", "scene": "", "links": []}, "every": {"pos": "phr", "role": "每年", "scene": "", "links": []}, "its2": {"pos": "phr", "role": "（It is）……是", "scene": "", "links": []}, "fun": {"pos": "adj", "role": "有趣的", "scene": "", "links": []}, "tolook": {"pos": "phr", "role": "看（不定式）", "scene": "", "links": []}, "themarks": {"pos": "noun", "role": "那些记号", "scene": "", "links": []}, "later": {"pos": "adv", "role": "以后", "scene": "", "links": []}, "nexttime": {"pos": "phr", "role": "下一次", "scene": "", "links": []}, "i4": {"pos": "pron", "role": "我", "scene": "", "links": []}, "also": {"pos": "adv", "role": "也", "scene": "", "links": []}, "wantto": {"pos": "phr", "role": "想要", "scene": "", "links": []}, "do": {"pos": "verb", "role": "做", "scene": "", "links": []}, "something": {"pos": "noun", "role": "一些不一样的事", "scene": "", "links": []}, "anyideas": {"pos": "phr", "role": "有什么好主意吗？", "scene": "", "links": []}}};          // 词卡（这一课）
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
    const EXMORE = [{"type": "cloze", "no": "1c", "q": "Complete the birthdays and activities.", "zh": "补全两位发帖人的生日和活动", "items": [["Yu Xiaoming’s birthday is on ___.", "13th June", "p1"], ["Judy Clark’s birthday is on ___.", "28th July", "p2"], ["Yu Xiaoming eats ___ with eggs and takes a family photo every year.", "birthday noodles", "p1"], ["This year Xiaoming wants to ___.", "plant a small tree", "p1"], ["Judy has ___ with her friends. They sing, and she makes a wish and blows out the candles.", "a party", "p2"], ["After they enjoy the cake, Judy opens ___.", "all her gifts", "p2"], ["Every year Judy’s father marks her height ___.", "on the door", "p2"]]}, {"type": "cloze", "no": "1d", "q": "Complete the answers to questions 1–4.", "zh": "根据帖子补全回答", "items": [["1. Xiaoming eats birthday noodles because long noodles are ___.", "a symbol of long life", "p1"], ["2. Every year Xiaoming and his family take a photo together ___.", "under the big tree in their village", "p1"], ["3. Judy likes Xiaoming’s idea of ___ for his 14th birthday.", "planting a tree", "p2"], ["4. Judy’s mother makes a chocolate cake because it is ___.", "Judy’s favourite", "p2"]]}];          // <<EXMORE>>
    const EXNO = {"notes": ["Xiaoming: noodles, a family photo and a new tree", "Judy: a party, a cake, gifts and marks on the door"]};          // <<EXNO>>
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
