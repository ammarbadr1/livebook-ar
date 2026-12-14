"""Per-paragraph data, 七上 Unit 7 Section B 1b (Birthday Celebrations, two forum posts)."""
def expand(m):
    out = {}
    for k, v in m.items():
        idx = list(range(v[0], v[1] + 1)) if isinstance(v, tuple) else v
        for i in idx: out[i] = k
    return out
R = lambda a, b: list(range(a, b + 1))
P = {}
# 三个颜色槽沿用引擎的名字：bal（蓝）= 发帖的人和家人朋友；chopin（金）= 过生日做的事、用到的东西；folk（红）= 日子（日历上的日期、年龄、每年）
# ── 第 1 段：Yu Xiaoming 的帖子
P['p1'] = dict(no=1, sent=[[0, 5], [6, 15], [16, 23], [24, 40], [41, 54], [55, 67], [68, 75], [76, 79], [80, 84]],
  chunks=[[0, 1], R(2, 5), [6, 7, 8], [9, 10, 11], [12, 13], [14, 15], [16, 17], R(18, 21), [22, 23], [24, 25], R(26, 29), R(30, 33), R(34, 37), R(38, 40),
          R(41, 44), R(45, 48), R(49, 51), R(52, 54), [55, 56], R(57, 60), R(61, 63), R(64, 67), R(68, 71), [72, 73], [74, 75], R(76, 79), R(80, 84)],
  refs={'bal': [[0], [9], R(26, 29), [41], [48], R(52, 54), [57], [68], [75]], 'chopin': [[12, 13], [15], [16, 17], R(30, 32), R(35, 37), R(38, 40), [44], R(61, 63), [72]],
        'folk': [R(4, 5), R(6, 8), R(24, 25), R(55, 56), R(66, 67)]},
  note={'mybday': ['My birthday', '/maɪ ˈbɜːθdeɪ/', 'n.', '我的生日'], 'is1': ['is', '/ɪz/', 'v.', '是'], 'on13': ['on 13th June', '/ɒn ˌθɜːˈtiːnθ dʒuːn/', 'phr.', '在 6 月 13 日'],
        'onthat': ['On that day', '/ɒn ðæt deɪ/', 'phr.', '在那一天'], 'i1': ['I', '/aɪ/', 'pron.', '我（于小明）'], 'always': ['always', '/ˈɔːlweɪz/', 'adv.', '总是'], 'eat': ['eat', '/iːt/', 'v.', '吃'],
        'noodles': ['birthday noodles', '/ˈbɜːθdeɪ ˈnuːdlz/', 'n.', '生日面（长寿面）'], 'witheggs': ['with eggs', '/wɪð eɡz/', 'phr.', '加鸡蛋的'],
        'longn': ['Long noodles', '/lɒŋ ˈnuːdlz/', 'n.', '长长的面条'], 'are': ['are', '/ɑː/', 'v.', '是'], 'symbol': ['a symbol of', '/ə ˈsɪmbl əv/', 'phr.', '……的象征'], 'longlife': ['long life', '/lɒŋ laɪf/', 'n.', '长寿'],
        'every1': ['Every year', '/ˈevri jɪə/', 'phr.', '每年'], 'family': ['my family and I', '/maɪ ˈfæməli ənd aɪ/', 'n.', '我和我的家人'], 'take': ['take a photo', '/teɪk ə ˈfəʊtəʊ/', 'phr.', '拍照'],
        'together': ['together', '/təˈɡeðə/', 'adv.', '一起'], 'under': ['under', '/ˈʌndə/', 'prep.', '在……下面'], 'bigtree': ['the big tree', '/ðə bɪɡ triː/', 'n.', '那棵大树'], 'village': ['in our village', '/ɪn ˈaʊə ˈvɪlɪdʒ/', 'phr.', '在我们村里'],
        'i2': ['I', '/aɪ/', 'pron.', '我'], 'like': ['like', '/laɪk/', 'v.', '喜欢'], 'taking': ['taking photos', '/ˈteɪkɪŋ ˈfəʊtəʊz/', 'phr.', '拍照（动名词短语）'], 'because': ['because', '/bɪˈkɒz/', 'conj.', '因为'],
        'they': ['they', '/ðeɪ/', 'pron.', '它们（照片）'], 'help': ['help me', '/help miː/', 'phr.', '帮助我'], 'remember': ['remember', '/rɪˈmembə/', 'v.', '记住'], 'funtimes': ['fun times', '/fʌn taɪmz/', 'n.', '快乐的时光'],
        'withfam': ['with my family', '/wɪð maɪ ˈfæməli/', 'phr.', '和我的家人（一起）'], 'thisyear': ['This year', '/ðɪs jɪə/', 'phr.', '今年'], 'i3': ['I', '/aɪ/', 'pron.', '我'], 'want': ['want to', '/wɒnt tuː/', 'phr.', '想要'],
        'plant': ['plant', '/plɑːnt/', 'v.', '种'], 'smalltree': ['a small tree', '/ə smɔːl triː/', 'n.', '一棵小树'], 'for14': ['for my 14th birthday', '/fə maɪ ˌfɔːˈtiːnθ ˈbɜːθdeɪ/', 'phr.', '为了我的 14 岁生日'],
        'idlike': ['I’d like to', '/aɪd laɪk tuː/', 'phr.', '我想要（I would like to）'], 'watch': ['watch', '/wɒtʃ/', 'v.', '看着'], 'it1': ['it', '/ɪt/', 'pron.', '它（那棵小树）'], 'grow': ['grow', '/ɡrəʊ/', 'v.', '生长'],
        'withme': ['with me', '/wɪð miː/', 'phr.', '和我一起'], 'when': ['When', '/wen/', 'adv.', '什么时候'], 'is2': ['is', '/ɪz/', 'v.', '是'], 'yourbday': ['your birthday', '/jɔː ˈbɜːθdeɪ/', 'n.', '你的生日'],
        'how': ['How', '/haʊ/', 'adv.', '怎样'], 'do': ['do', '/duː/', 'aux.', '（助动词，构成疑问）'], 'you': ['you', '/juː/', 'pron.', '你'], 'celebrate': ['celebrate', '/ˈselɪbreɪt/', 'v.', '庆祝'], 'it2': ['it', '/ɪt/', 'pron.', '它（你的生日）']},
  noteOf=expand({'mybday': [0, 1], 'is1': [2], 'on13': (3, 5), 'onthat': (6, 8), 'i1': [9], 'always': [10], 'eat': [11], 'noodles': [12, 13], 'witheggs': [14, 15], 'longn': [16, 17], 'are': [18], 'symbol': (19, 21), 'longlife': [22, 23],
                 'every1': [24, 25], 'family': (26, 29), 'take': (30, 32), 'together': [33], 'under': [34], 'bigtree': (35, 37), 'village': (38, 40), 'i2': [41], 'like': [42], 'taking': [43, 44], 'because': [45], 'they': [46], 'help': [47, 48],
                 'remember': [49], 'funtimes': [50, 51], 'withfam': (52, 54), 'thisyear': [55, 56], 'i3': [57], 'want': [58, 59], 'plant': [60], 'smalltree': (61, 63), 'for14': (64, 67), 'idlike': (68, 70), 'watch': [71], 'it1': [72], 'grow': [73],
                 'withme': [74, 75], 'when': [76], 'is2': [77], 'yourbday': [78, 79], 'how': [80], 'do': [81], 'you': [82], 'celebrate': [83], 'it2': [84]}),
  anat={3: [
    {'id': 'every', 'parts': [['Every year,', 'folk']], 'kind': 'mod', 'head': 'take', 'ref': 'folk', 'q': 'How often? 多久一次？', 'g': '每年', 'gl': '时间状语（放在句首）', 'ps': [24, 25]},
    {'id': 'fam', 'parts': [['my family and I', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '我和我的家人', 'gl': '主语（and 连接 my family 和 I）', 'ps': R(26, 29)},
    {'id': 'take', 'parts': [['take a photo', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '拍一张照片', 'gl': '谓语 + 宾语（take a photo 拍照）', 'ps': R(30, 32)},
    {'id': 'tog', 'parts': [['together', 'ink']], 'kind': 'mod', 'head': 'take', 'q': 'How? 怎样拍？', 'g': '一起', 'gl': '方式状语', 'ps': [33]},
    {'id': 'under', 'parts': [['under the big tree', 'chopin']], 'kind': 'mod', 'head': 'take', 'ref': 'chopin', 'q': 'Where? 在哪儿拍？', 'g': '在那棵大树下', 'gl': '地点状语', 'ps': R(34, 37)},
    {'id': 'vil', 'parts': [['in our village.', 'chopin']], 'kind': 'mod', 'head': 'under', 'ref': 'chopin', 'q': 'Which tree? 哪棵树？', 'g': '我们村里的', 'gl': '介词短语作定语（说明 the big tree）', 'ps': R(38, 40)}]},
  marks=[[['under', [4, 5]]], [['box', [10]], ['under', R(12, 15)]], [['box', R(19, 21)]], [['box', R(30, 32)], ['under', R(34, 37)]], [['box', [45]]], [['box', [58, 59]]], [['box', R(68, 70)]], [], []],
  actors={'bal': ['i1', [9], 'I'], 'chopin': ['noodles', [12, 13], 'birthday noodles'], 'folk': ['on13', [4, 5], '13th June']},
  routes={'folk': {4: '13th June', 5: '13th June'},
          'chopin': {12: 'birthday noodles', 13: 'birthday noodles', **{i: 'take a photo' for i in R(30, 32)}, **{i: 'under the big tree' for i in R(34, 37)}, **{i: 'plant a small tree' for i in R(60, 63)}}})
# ── 第 2 段：Judy Clark 的回帖
P['p2'] = dict(no=2, sent=[[0, 10], [11, 16], [17, 26], [27, 34], [35, 51], [52, 62], [63, 72], [73, 80], [81, 89], [90, 92]],
  chunks=[R(0, 3), R(4, 7), R(8, 10), [11, 12], R(13, 16), [17, 18], R(19, 21), R(22, 24), [25, 26], R(27, 29), R(30, 34), [35, 36], R(37, 40), R(41, 43), R(44, 46), R(47, 51),
          [52, 53], R(54, 56), R(57, 59), R(60, 62), R(63, 65), [66, 67], R(68, 70), [71, 72], R(73, 75), R(76, 79), [80], [81, 82], R(83, 86), R(87, 89), R(90, 92)],
  refs={'bal': [[9], [17], R(22, 24), R(27, 28), [35], [43], [53], [58], R(63, 64), [83]], 'chopin': [R(6, 7), R(19, 21), R(31, 34), R(44, 46), R(50, 51), R(55, 56), R(60, 62), R(69, 70), R(78, 79)],
        'folk': [R(15, 16), R(71, 72)]},
  note={'its': ['It’s', '/ɪts/', 'phr.', '（It is）……是（it 是形式主语，不译）'], 'greatidea': ['a great idea', '/ə ɡreɪt aɪˈdɪə/', 'n.', '一个好主意'], 'toplant': ['to plant', '/tə plɑːnt/', 'v.', '种（不定式）'], 'atree': ['a tree', '/ə triː/', 'n.', '一棵树'],
        'foryour': ['for your birthday', '/fə jɔː ˈbɜːθdeɪ/', 'phr.', '为你的生日'], 'mybday': ['My birthday', '/maɪ ˈbɜːθdeɪ/', 'n.', '我的生日'], 'is': ['is', '/ɪz/', 'v.', '是'], 'on28': ['on 28th July', '/ɒn ˌtwentiˈeɪtθ dʒuˈlaɪ/', 'phr.', '在 7 月 28 日'],
        'i1': ['I', '/aɪ/', 'pron.', '我（朱迪）'], 'usually': ['usually', '/ˈjuːʒuəli/', 'adv.', '通常'], 'haveparty': ['have a party', '/hæv ə ˈpɑːti/', 'phr.', '开派对'], 'withfriends': ['with my friends', '/wɪð maɪ frendz/', 'phr.', '和我的朋友们'],
        'tocel': ['to celebrate', '/tə ˈselɪbreɪt/', 'v.', '来庆祝（不定式表目的）'], 'mother': ['My mother', '/maɪ ˈmʌðə/', 'n.', '我妈妈'], 'always': ['always', '/ˈɔːlweɪz/', 'adv.', '总是'], 'makes': ['makes', '/meɪks/', 'v.', '做'],
        'cake': ['my favourite chocolate cake', '/maɪ ˈfeɪvərɪt ˈtʃɒklət keɪk/', 'n.', '我最喜欢的巧克力蛋糕'], 'everyone': ['Everyone', '/ˈevriwʌn/', 'pron.', '每个人'], 'sings': ['sings', '/sɪŋz/', 'v.', '唱'],
        'song': ['the “Happy Birthday” song', '/ðə ˈhæpi ˈbɜːθdeɪ sɒŋ/', 'n.', '《生日快乐》歌'], 'and1': ['and', '/ənd/', 'conj.', '并且'], 'then': ['then', '/ðen/', 'adv.', '然后'], 'i2': ['I', '/aɪ/', 'pron.', '我'],
        'wish': ['make a wish', '/meɪk ə wɪʃ/', 'phr.', '许愿'], 'and2': ['and', '/ənd/', 'conj.', '和；然后'], 'blowout': ['blow out', '/bləʊ aʊt/', 'phr.', '吹灭'], 'candles': ['the candles', '/ðə ˈkændlz/', 'n.', '蜡烛'],
        'next1': ['Next', '/nekst/', 'adv.', '接下来'], 'we': ['we', '/wiː/', 'pron.', '我们（派对上的大家）'], 'enjoy': ['enjoy', '/ɪnˈdʒɔɪ/', 'v.', '享用'], 'thecake': ['the cake', '/ðə keɪk/', 'n.', '蛋糕'], 'and3': ['and', '/ənd/', 'conj.', '并且'],
        'i3': ['I', '/aɪ/', 'pron.', '我'], 'open': ['open', '/ˈəʊpən/', 'v.', '打开'], 'gifts': ['all my gifts', '/ɔːl maɪ ɡɪfts/', 'n.', '我所有的礼物'], 'father': ['My father', '/maɪ ˈfɑːðə/', 'n.', '我爸爸'], 'marks': ['marks', '/mɑːks/', 'v.', '做记号、标出'],
        'height': ['my height', '/maɪ haɪt/', 'n.', '我的身高'], 'door': ['on the door', '/ɒn ðə dɔː/', 'phr.', '在门上'], 'every': ['every year', '/ˈevri jɪə/', 'phr.', '每年'], 'its2': ['It’s', '/ɪts/', 'phr.', '（It is）……是'],
        'fun': ['fun', '/fʌn/', 'adj.', '有趣的'], 'tolook': ['to look at', '/tə lʊk ət/', 'phr.', '看（不定式）'], 'themarks': ['the marks', '/ðə mɑːks/', 'n.', '那些记号'], 'later': ['later', '/ˈleɪtə/', 'adv.', '以后'],
        'nexttime': ['Next time', '/nekst taɪm/', 'phr.', '下一次'], 'i4': ['I', '/aɪ/', 'pron.', '我'], 'also': ['also', '/ˈɔːlsəʊ/', 'adv.', '也'], 'wantto': ['want to', '/wɒnt tuː/', 'phr.', '想要'], 'do': ['do', '/duː/', 'v.', '做'],
        'something': ['something different', '/ˈsʌmθɪŋ ˈdɪfrənt/', 'n.', '一些不一样的事'], 'anyideas': ['Any good ideas?', '/ˈeni ɡʊd aɪˈdɪəz/', 'phr.', '有什么好主意吗？']},
  noteOf=expand({'its': [0], 'greatidea': (1, 3), 'toplant': [4, 5], 'atree': [6, 7], 'foryour': (8, 10), 'mybday': [11, 12], 'is': [13], 'on28': (14, 16), 'i1': [17], 'usually': [18], 'haveparty': (19, 21), 'withfriends': (22, 24), 'tocel': [25, 26],
                 'mother': [27, 28], 'always': [29], 'makes': [30], 'cake': (31, 34), 'everyone': [35], 'sings': [36], 'song': (37, 40), 'and1': [41], 'then': [42], 'i2': [43], 'wish': (44, 46), 'and2': [47], 'blowout': [48, 49], 'candles': [50, 51],
                 'next1': [52], 'we': [53], 'enjoy': [54], 'thecake': [55, 56], 'and3': [57], 'i3': [58], 'open': [59], 'gifts': (60, 62), 'father': [63, 64], 'marks': [65], 'height': [66, 67], 'door': (68, 70), 'every': [71, 72],
                 'its2': [73], 'fun': [74], 'tolook': (75, 77), 'themarks': [78, 79], 'later': [80], 'nexttime': [81, 82], 'i4': [83], 'also': [84], 'wantto': [85, 86], 'do': [87], 'something': [88, 89], 'anyideas': (90, 92)}),
  anat={4: [
    {'id': 'every', 'parts': [['Everyone', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '每个人', 'gl': '主语（单数）', 'ps': [35]},
    {'id': 'sings', 'parts': [['sings', 'ink']], 'kind': 'trunk', 'g': '唱', 'gl': '谓语', 'ps': [36]},
    {'id': 'song', 'parts': [['the “Happy Birthday” song,', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '《生日快乐》歌', 'gl': '宾语（引号里是歌名）', 'ps': R(37, 40)},
    {'id': 'then', 'parts': [['and then ', 'ink'], ['I', 'bal'], [' make a wish and blow out the candles.', 'chopin']], 'kind': 'next', 'ref': 'chopin', 'q': 'What next? 接下来做什么？', 'g': '然后我许个愿，再吹灭蜡烛', 'gl': '并列分句；and then 表示先后，后面两个动作用 and 连起来', 'ps': R(41, 51)}]},
  marks=[[['box', [0]], ['under', R(1, 5)]], [['under', [15, 16]]], [['box', [18]], ['box', R(19, 21)]], [['box', [29]]], [['box', R(44, 46)], ['box', [48, 49]]], [['box', [52]]], [['box', [65]], ['under', [71, 72]]], [['box', [73]], ['under', R(74, 77)]], [], []],
  actors={'bal': ['i1', [17], 'I'], 'chopin': ['cake', R(31, 34), 'chocolate cake'], 'folk': ['on28', [15, 16], '28th July']},
  routes={'folk': {15: '28th July', 16: '28th July'},
          'chopin': {**{i: 'have a party' for i in R(19, 21)}, **{i: 'make a wish' for i in R(44, 46)}, **{i: 'blow out the candles' for i in R(48, 51)}, **{i: 'marks my height' for i in R(65, 67)}}})
