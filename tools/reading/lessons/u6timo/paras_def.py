"""Per-paragraph data, 七上 Unit 6 Section B (One of Timo’s School Days)."""
def expand(m):
    out = {}
    for k, v in m.items():
        idx = list(range(v[0], v[1] + 1)) if isinstance(v, tuple) else v
        for i in idx: out[i] = k
    return out
R = lambda a, b: list(range(a, b + 1))
P = {}
# 颜色槽：bal = Timo（主角），folk = 爸妈 / 同学，chopin = 说时间的东西（日历、钟）
# ── 第 1 段：赫尔辛基的十二月早上：闹钟 7:40 响，听收音机，早饭后走 10 分钟去学校
P['p1'] = dict(no=1, sent=[[0, 4], [5, 8], [9, 16], [17, 19], [20, 27], [28, 35], [36, 41], [42, 46]],
  chunks=[[0, 1, 2], [3, 4], [5, 6, 7, 8], [9, 10, 11], [12, 13], [14, 15, 16], [17, 18, 19], [20, 21], [22, 23, 24, 25], [26, 27], [28, 29, 30, 31], [32, 33, 34, 35], [36, 37], [38, 39, 40, 41], [42, 43], [44, 45, 46]],
  refs={'bal': [[3, 4], [5], [9], [22], [28], [38]], 'folk': [[12, 13]], 'chopin': [[19], [20, 21], [26, 27], R(44, 46)]},
  note={'name': ['My name', '/maɪ neɪm/', 'n.', '我的名字'], 'is': ['is', '/ɪz/', 'v.', '是'], 'timo': ['Timo Halla', '/ˈtiːməʊ ˈhɑːlə/', 'n.', 'Timo Halla（人名）'],
        'im': ['I’m', '/aɪm/', 'phr.', '我是（I am）'], 'age': ['13 years old', '/ˌθɜːˈtiːn jɪəz əʊld/', 'phr.', '13 岁'],
        'i1': ['I', '/aɪ/', 'pron.', '我（Timo）'], 'live': ['live with', '/lɪv wɪð/', 'v.', '和……住在一起'], 'parents': ['my parents', '/maɪ ˈpeərənts/', 'n.', '我的父母'],
        'in': ['in', '/ɪn/', 'prep.', '在（城市里）'], 'helsinki': ['Helsinki, Finland', '/ˈhelsɪŋki ˈfɪnlənd/', 'n.', '芬兰赫尔辛基'],
        'now': ['Now', '/naʊ/', 'adv.', '现在'], 'its': ['it’s', '/ɪts/', 'phr.', '是（it is）'], 'december': ['December', '/dɪˈsembə/', 'n.', '十二月'],
        'tuesday': ['Every Tuesday', '/ˈevri ˈtjuːzdeɪ/', 'phr.', '每个星期二'], 'i2': ['I', '/aɪ/', 'pron.', '我'], 'usually': ['usually', '/ˈjuːʒuəli/', 'adv.', '通常'],
        'getup': ['get up', '/ɡet ʌp/', 'v.', '起床'], 'at740': ['at 7:40', '/æt ˌsevn ˈfɔːti/', 'phr.', '在 7 点 40 分'],
        'i3': ['I', '/aɪ/', 'pron.', '我'], 'often': ['often', '/ˈɒfn/', 'adv.', '经常'], 'listen': ['listen to', '/ˈlɪsn tə/', 'v.', '听'],
        'news': ['the news', '/ðə njuːz/', 'n.', '新闻'], 'or': ['or', '/ɔː/', 'conj.', '或者'], 'music': ['music', '/ˈmjuːzɪk/', 'n.', '音乐'],
        'after': ['After breakfast', '/ˈɑːftə ˈbrekfəst/', 'phr.', '早饭以后'], 'i4': ['I', '/aɪ/', 'pron.', '我'], 'walk': ['walk to school', '/wɔːk tə skuːl/', 'phr.', '走路去上学'],
        'its2': ['It’s', '/ɪts/', 'phr.', '那是（it is）'], 'only': ['only', '/ˈəʊnli/', 'adv.', '只，仅仅'], 'walk10': ['a 10-minute walk', '/ə ˌten ˈmɪnɪt wɔːk/', 'n.', '10 分钟的步行路程']},
  noteOf=expand({'name': [0, 1], 'is': [2], 'timo': [3, 4], 'im': [5], 'age': (6, 8), 'i1': [9], 'live': [10, 11], 'parents': [12, 13], 'in': [14], 'helsinki': [15, 16],
                 'now': [17], 'its': [18], 'december': [19], 'tuesday': [20, 21], 'i2': [22], 'usually': [23], 'getup': [24, 25], 'at740': [26, 27],
                 'i3': [28], 'often': [29], 'listen': [30, 31], 'news': [32, 33], 'or': [34], 'music': [35], 'after': [36, 37], 'i4': [38], 'walk': (39, 41),
                 'its2': [42], 'only': [43], 'walk10': (44, 46)}),
  anat={4: [
    {'id': 'i', 'parts': [['I', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '我', 'gl': '主语', 'ps': [22]},
    {'id': 'getup', 'parts': [['get up', 'ink']], 'kind': 'trunk', 'g': '起床', 'gl': '谓语（一般现在时：每次都这样）', 'ps': [24, 25]},
    {'id': 'every', 'parts': [['Every Tuesday,', 'chopin']], 'kind': 'mod', 'head': 'getup', 'ref': 'chopin', 'q': 'How often? 多久一次？', 'g': '每个星期二', 'gl': '时间状语（every + 星期几：每一个星期二都这样）', 'ps': [20, 21]},
    {'id': 'usually', 'parts': [['usually', 'ink']], 'kind': 'mod', 'head': 'getup', 'q': 'How often? 多常？', 'g': '通常', 'gl': '频度副词（放在实义动词前）', 'ps': [23]},
    {'id': 'at', 'parts': [['at 7:40.', 'chopin']], 'kind': 'mod', 'head': 'getup', 'ref': 'chopin', 'q': 'What time? 几点？', 'g': '在 7 点 40 分', 'gl': '时间状语（at + 钟点）', 'ps': [26, 27]}]},
  marks=[[], [], [], [], [['under', [20, 21]], ['box', [26, 27]]], [['box', [34]]], [['box', [36, 37]]], [['under', R(44, 46)]]],
  actors={'bal': ['timo', [3, 4], 'Timo Halla'], 'folk': ['parents', [12, 13], 'my parents'], 'chopin': ['tuesday', [20, 21], 'Every Tuesday']},
  routes={'bal': {3: 'Timo Halla', 4: 'Timo Halla', 24: 'get up', 25: 'get up', 39: 'walk to school', 40: 'walk to school', 41: 'walk to school'},
          'folk': {12: 'my parents', 13: 'my parents', 15: 'Helsinki, Finland', 16: 'Helsinki, Finland'},
          'chopin': {19: 'December', 20: 'Every Tuesday', 21: 'Every Tuesday', 26: 'at 7:40', 27: 'at 7:40', **{i: 'a 10-minute walk' for i in R(44, 46)}}})
# ── 第 2 段：上午的课：9:00 上课，18 个学生，每节 45 分钟，课间休息；一节芬兰语、两节家政课
P['p2'] = dict(no=2, sent=[[0, 4], [5, 11], [12, 23], [24, 36]],
  chunks=[[0, 1, 2], [3, 4], [5, 6, 7, 8], [9, 10, 11], [12, 13, 14], [15, 16, 17], [18, 19, 20, 21], [22, 23], [24, 25, 26, 27, 28], [29, 30, 31, 32, 33], [34, 35, 36]],
  refs={'bal': [[24]], 'folk': [[7, 8]], 'chopin': [[3, 4], R(15, 17), [22, 23]]},
  note={'school': ['My school', '/maɪ skuːl/', 'n.', '我的学校'], 'begins': ['begins', '/bɪˈɡɪnz/', 'v.', '开始（上课）'], 'at900': ['at 9:00', '/æt naɪn/', 'phr.', '在 9 点'],
        'thereare': ['There are', '/ðeər ɑː/', 'phr.', '有（there be）'], 'students': ['18 students', '/ˌeɪˈtiːn ˈstjuːdnts/', 'n.', '18 名学生'], 'inclass': ['in my class', '/ɪn maɪ klɑːs/', 'phr.', '在我们班'],
        'each': ['Each lesson', '/iːtʃ ˈlesn/', 'n.', '每节课'], 'is': ['is', '/ɪz/', 'v.', '是'], 'long': ['45 minutes long', '/ˌfɔːti ˈfaɪv ˈmɪnɪts lɒŋ/', 'phr.', '45 分钟长'],
        'and': ['and', '/ænd/', 'conj.', '并且'], 'theres': ['there’s', '/ðeəz/', 'phr.', '有（there is）'], 'break': ['a break', '/ə breɪk/', 'n.', '课间休息'],
        'between': ['between lessons', '/bɪˈtwiːn ˈlesnz/', 'phr.', '在两节课之间'], 'i': ['I', '/aɪ/', 'pron.', '我'], 'have': ['have', '/hæv/', 'v.', '有（课）'],
        'finnish': ['one Finnish lesson', '/wʌn ˈfɪnɪʃ ˈlesn/', 'n.', '一节芬兰语课'], 'and2': ['and', '/ænd/', 'conj.', '和'],
        'homeec': ['two home economics lessons', '/tuː həʊm ˌiːkəˈnɒmɪks ˈlesnz/', 'n.', '两节家政课'], 'morning': ['in the morning', '/ɪn ðə ˈmɔːnɪŋ/', 'phr.', '在上午']},
  noteOf=expand({'school': [0, 1], 'begins': [2], 'at900': [3, 4], 'thereare': [5, 6], 'students': [7, 8], 'inclass': (9, 11), 'each': [12, 13], 'is': [14], 'long': (15, 17),
                 'and': [18], 'theres': [19], 'break': [20, 21], 'between': [22, 23], 'i': [24], 'have': [25], 'finnish': (26, 28), 'and2': [29], 'homeec': (30, 33), 'morning': (34, 36)}),
  anat={2: [
    {'id': 'each', 'parts': [['Each lesson', 'ink']], 'kind': 'trunk', 'g': '每节课', 'gl': '主语（each + 单数名词）', 'ps': [12, 13]},
    {'id': 'is', 'parts': [['is', 'ink']], 'kind': 'trunk', 'g': '是', 'gl': '系动词', 'ps': [14]},
    {'id': 'long', 'parts': [['45 minutes long,', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '45 分钟长', 'gl': '表语（数量 + long：持续多久）', 'ps': R(15, 17)},
    {'id': 'break', 'parts': [['and there’s a break', 'ink']], 'kind': 'next', 'g': '而且有一次课间休息', 'gl': 'and 连接的并列句（there be 句型）', 'ps': R(18, 21)},
    {'id': 'between', 'parts': [['between lessons.', 'chopin']], 'kind': 'mod', 'head': 'break', 'ref': 'chopin', 'q': 'When? 什么时候？', 'g': '在两节课之间', 'gl': '时间状语（between：夹在两者中间）', 'ps': [22, 23]}]},
  marks=[[['box', [3, 4]]], [], [['box', R(15, 17)], ['under', [22, 23]]], [['under', R(34, 36)]]],
  actors={'bal': ['i', [24], 'I'], 'folk': ['students', [7, 8], '18 students'], 'chopin': ['long', R(15, 17), '45 minutes long']},
  routes={'bal': {**{i: 'one Finnish lesson' for i in R(26, 28)}, **{i: 'two home economics lessons' for i in R(30, 33)}},
          'folk': {7: '18 students', 8: '18 students'},
          'chopin': {3: 'at 9:00', 4: 'at 9:00', **{i: '45 minutes long' for i in R(15, 17)}, 22: 'between lessons', 23: 'between lessons', **{i: 'in the morning' for i in R(34, 36)}}})
# ── 第 3 段：12:00 午饭，下午 12:30—2:15 上课，然后冰球俱乐部，四点左右到家，天已经黑了
P['p3'] = dict(no=3, sent=[[0, 6], [7, 16], [17, 24], [25, 30], [31, 34]],
  chunks=[[0, 1], [2, 3, 4], [5, 6], [7, 8, 9], [10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20], [21, 22, 23, 24], [25, 26, 27, 28], [29, 30], [31, 32, 33, 34]],
  refs={'bal': [[2], [18], [25]], 'folk': [R(21, 24)], 'chopin': [[5, 6], [11, 12], [15, 16], [29, 30]]},
  note={'after': ['After that', '/ˈɑːftə ðæt/', 'phr.', '那之后'], 'i1': ['I', '/aɪ/', 'pron.', '我'], 'lunch': ['have lunch', '/hæv lʌntʃ/', 'phr.', '吃午饭'],
        'at12': ['at 12:00', '/æt twelv/', 'phr.', '在 12 点'], 'afternoon': ['The afternoon lessons', '/ði ˌɑːftəˈnuːn ˈlesnz/', 'n.', '下午的课'], 'begin': ['begin', '/bɪˈɡɪn/', 'v.', '开始'],
        'at1230': ['at 12:30', '/æt ˌtwelv ˈθɜːti/', 'phr.', '在 12 点 30 分'], 'and': ['and', '/ænd/', 'conj.', '并且'], 'finish': ['finish', '/ˈfɪnɪʃ/', 'v.', '结束'],
        'at215': ['at 2:15', '/æt ˌtuː fɪfˈtiːn/', 'phr.', '在 2 点 15 分'], 'then': ['Then', '/ðen/', 'adv.', '然后'], 'i2': ['I', '/aɪ/', 'pron.', '我'], 'goto': ['go to', '/ɡəʊ tə/', 'v.', '去'],
        'club': ['my ice hockey club', '/maɪ aɪs ˈhɒki klʌb/', 'n.', '我的冰球俱乐部'], 'i3': ['I', '/aɪ/', 'pron.', '我'], 'usually': ['usually', '/ˈjuːʒuəli/', 'adv.', '通常'],
        'gethome': ['get home', '/ɡet həʊm/', 'phr.', '到家'], 'around': ['around 4:00', '/əˈraʊnd fɔː/', 'phr.', '大约 4 点'], 'its': ['It’s', '/ɪts/', 'phr.', '（天）是（it is）'],
        'already': ['already', '/ɔːlˈredi/', 'adv.', '已经'], 'dark': ['dark', '/dɑːk/', 'adj.', '黑的，暗的'], 'outside': ['outside', '/ˌaʊtˈsaɪd/', 'adv.', '在外面']},
  noteOf=expand({'after': [0, 1], 'i1': [2], 'lunch': [3, 4], 'at12': [5, 6], 'afternoon': (7, 9), 'begin': [10], 'at1230': [11, 12], 'and': [13], 'finish': [14], 'at215': [15, 16],
                 'then': [17], 'i2': [18], 'goto': [19, 20], 'club': (21, 24), 'i3': [25], 'usually': [26], 'gethome': [27, 28], 'around': [29, 30], 'its': [31], 'already': [32], 'dark': [33], 'outside': [34]}),
  marks=[[['box', [0, 1]]], [['box', [11, 12]], ['box', [15, 16]]], [['box', [17]]], [['box', [29, 30]]], [['under', [32, 33]]]],
  actors={'bal': ['i2', [18], 'I'], 'folk': ['club', R(21, 24), 'my ice hockey club'], 'chopin': ['around', [29, 30], 'around 4:00']},
  routes={'bal': {3: 'have lunch', 4: 'have lunch', 27: 'get home', 28: 'get home'}, 'folk': {i: 'my ice hockey club' for i in R(21, 24)},
          'chopin': {5: 'at 12:00', 6: 'at 12:00', 11: 'at 12:30', 12: 'at 12:30', 15: 'at 2:15', 16: 'at 2:15', 29: 'around 4:00', 30: 'around 4:00', 32: 'already dark', 33: 'already dark'}})
# ── 第 4 段：晚上在家：6:00 晚饭，和爸妈读一个小时书，收拾书包，9:30 上床
P['p4'] = dict(no=4, sent=[[0, 5], [6, 15], [16, 23], [24, 32], [33, 42]],
  chunks=[[0, 1, 2, 3], [4, 5], [6, 7], [8, 9, 10, 11, 12], [13, 14, 15], [16, 17, 18, 19], [20, 21, 22, 23], [24, 25, 26], [27, 28], [29, 30, 31, 32], [33, 34], [35, 36, 37, 38], [39, 40, 41, 42]],
  refs={'bal': [[0], [8], [25], [38]], 'folk': [[11, 12]], 'chopin': [[4, 5], [13, 14, 15], [33, 34]]},
  note={'i1': ['I', '/aɪ/', 'pron.', '我'], 'often': ['often', '/ˈɒfn/', 'adv.', '经常'], 'dinner': ['have dinner', '/hæv ˈdɪnə/', 'phr.', '吃晚饭'], 'at6': ['at 6:00', '/æt sɪks/', 'phr.', '在 6 点'],
        'after': ['After that', '/ˈɑːftə ðæt/', 'phr.', '那之后'], 'i2': ['I', '/aɪ/', 'pron.', '我'], 'read': ['read with', '/riːd wɪð/', 'v.', '和……一起读书'], 'parents': ['my parents', '/maɪ ˈpeərənts/', 'n.', '我的父母'],
        'hour': ['for an hour', '/fər ən ˈaʊə/', 'phr.', '一个小时（持续多久）'], 'thats': ['That’s', '/ðæts/', 'phr.', '那是（that is）'], 'part': ['an important part', '/ən ɪmˈpɔːtnt pɑːt/', 'n.', '重要的一部分'],
        'of': ['of my everyday life', '/əv maɪ ˈevrideɪ laɪf/', 'phr.', '我日常生活的'], 'then': ['Then', '/ðen/', 'adv.', '然后'], 'i3': ['I', '/aɪ/', 'pron.', '我'], 'prepare': ['prepare', '/prɪˈpeə/', 'v.', '准备，收拾'],
        'bag': ['my schoolbag', '/maɪ ˈskuːlbæɡ/', 'n.', '我的书包'], 'next': ['for the next day', '/fə ðə nekst deɪ/', 'phr.', '为第二天'], 'at930': ['At 9:30', '/æt ˌnaɪn ˈθɜːti/', 'phr.', '在 9 点 30 分'],
        'time': ['it’s time for me', '/ɪts taɪm fə miː/', 'phr.', '是我该……的时候了'], 'bed': ['to go to bed', '/tə ɡəʊ tə bed/', 'phr.', '去睡觉']},
  noteOf=expand({'i1': [0], 'often': [1], 'dinner': [2, 3], 'at6': [4, 5], 'after': [6, 7], 'i2': [8], 'read': [9, 10], 'parents': [11, 12], 'hour': (13, 15), 'thats': [16], 'part': (17, 19), 'of': (20, 23),
                 'then': [24], 'i3': [25], 'prepare': [26], 'bag': [27, 28], 'next': (29, 32), 'at930': [33, 34], 'time': (35, 38), 'bed': (39, 42)}),
  anat={4: [
    {'id': 'at', 'parts': [['At 9:30,', 'chopin']], 'kind': 'next', 'ref': 'chopin', 'q': 'What time? 几点？', 'g': '在 9 点 30 分', 'gl': '时间状语（at + 钟点）', 'ps': [33, 34]},
    {'id': 'time', 'parts': [['it’s time', 'ink']], 'kind': 'trunk', 'g': '是……的时候了', 'gl': 'it’s time 句型（it 指时间）', 'ps': [35, 36]},
    {'id': 'for', 'parts': [['for me', 'bal']], 'kind': 'mod', 'head': 'time', 'ref': 'bal', 'q': 'For whom? 谁该？', 'g': '对我来说', 'gl': 'for + 人：谁去做', 'ps': [37, 38]},
    {'id': 'bed', 'parts': [['to go to bed.', 'ink']], 'kind': 'mod', 'head': 'time', 'q': 'Time to do what? 该做什么？', 'g': '去睡觉', 'gl': '不定式（time to do sth.）', 'ps': R(39, 42)}]},
  marks=[[['box', [4, 5]]], [['box', [13, 14, 15]]], [], [], [['box', [33, 34]]]],
  actors={'bal': ['i2', [8], 'I'], 'folk': ['parents', [11, 12], 'my parents'], 'chopin': ['hour', R(13, 15), 'for an hour']},
  routes={'bal': {26: 'prepare my schoolbag', 27: 'prepare my schoolbag', 28: 'prepare my schoolbag', **{i: 'go to bed' for i in R(39, 42)}},
          'folk': {11: 'my parents', 12: 'my parents'},
          'chopin': {4: 'at 6:00', 5: 'at 6:00', 13: 'for an hour', 14: 'for an hour', 15: 'for an hour', 33: 'At 9:30', 34: 'At 9:30'}})
