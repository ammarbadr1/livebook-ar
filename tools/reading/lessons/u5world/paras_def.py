"""Per-paragraph data, 七下 Unit 5 Section B (What is happening around the world right now?)."""
def expand(m):
    out = {}
    for k, v in m.items():
        idx = list(range(v[0], v[1] + 1)) if isinstance(v, tuple) else v
        for i in idx: out[i] = k
    return out
R = lambda a, b: list(range(a, b + 1))
P = {}
# 颜色槽：chopin = 三只钟（时间），bal = Some people（这一拨人），folk = others（另一拨人）
# ── 第 1 段：开头的问题；重庆晚上 8 点
P['p1'] = dict(no=1, sent=[[0, 11], [12, 18], [19, 22], [23, 31], [32, 38], [39, 45], [46, 61], [62, 73]],
  chunks=[[0, 1, 2], R(3, 6), [7, 8, 9], [10, 11], R(12, 15), [16, 17, 18], [19], [20, 21, 22], [23, 24], [25, 26], [27, 28, 29], [30, 31], [32, 33], R(34, 38), [39, 40, 41], [42, 43], [44, 45],
          [46, 47, 48], [49], [50, 51, 52], [53, 54, 55], [56, 57, 58], [59, 60, 61], [62, 63, 64], [65, 66], R(67, 71), [72, 73]],
  refs={'chopin': [[10, 11], R(4, 6), [19]], 'bal': [[23, 24]], 'folk': [[33], [39]]},
  note={'what': ['What', '/wɒt/', 'pron.', '什么'], 'happening': ['is happening', '/ɪz ˈhæpənɪŋ/', 'v.', '正在发生（现在进行时）'],
        'in1': ['in', '/ɪn/', 'prep.', '在……里'], 'zones': ['different time zones', '/ˈdɪfrənt taɪm zəʊnz/', 'n.', '不同的时区'],
        'world': ['around the world', '/əˈraʊnd ðə wɜːld/', 'phr.', '在世界各地'], 'rightnow': ['right now', '/raɪt naʊ/', 'phr.', '此刻，就在现在'],
        'what2': ['What', '/wɒt/', 'pron.', '什么'], 'doing': ['are … doing', '/ɑː ˈduːɪŋ/', 'v.', '正在做（现在进行时）'], 'people1': ['people', '/ˈpiːpl/', 'n.', '人们'],
        'in2': ['in', '/ɪn/', 'prep.', '在……里'], 'places': ['different places', '/ˈdɪfrənt ˈpleɪsɪz/', 'n.', '不同的地方'],
        'its': ['It’s', '/ɪts/', 'phr.', '现在是（it is；后面空着的是钟点：晚上 8 点）'], 'in3': ['in', '/ɪn/', 'prep.', '在（城市里）'],
        'cq': ['Chongqing, China', '/ˌtʃʊŋˈtʃɪŋ ˈtʃaɪnə/', 'n.', '中国重庆'],
        'some': ['Some people', '/sʌm ˈpiːpl/', 'n.', '一些人'], 'rushing': ['are rushing', '/ɑː ˈrʌʃɪŋ/', 'v.', '正急匆匆地赶（现在进行时）'],
        'gethome': ['to get home', '/tə ɡet həʊm/', 'phr.', '回到家'], 'fromwork': ['from work', '/frəm wɜːk/', 'phr.', '下班（从工作的地方）'],
        'but': ['But', '/bʌt/', 'conj.', '但是'], 'others': ['others', '/ˈʌðəz/', 'pron.', '另一些人'],
        'hurry': ['are not in a hurry', '/ɑː nɒt ɪn ə ˈhʌri/', 'phr.', '不着急'],
        'they': ['They', '/ðeɪ/', 'pron.', '他们（不着急的那些人）'], 'enjoying': ['are enjoying', '/ɑːr ɪnˈdʒɔɪɪŋ/', 'v.', '正在享受（现在进行时）'],
        'city': ['the city', '/ðə ˈsɪti/', 'n.', '这座城市'], 'night': ['at night', '/ət naɪt/', 'phr.', '在夜里'],
        'lights': ['Lights', '/laɪts/', 'n.', '灯光'], 'shining': ['are shining', '/ɑː ˈʃaɪnɪŋ/', 'v.', '正照耀着（现在进行时）'], 'brightly': ['brightly', '/ˈbraɪtli/', 'adv.', '明亮地'],
        'across': ['across', '/əˈkrɒs/', 'prep.', '遍布（从这头到那头）'], 'city2': ['the city', '/ðə ˈsɪti/', 'n.', '这座城市'], 'and1': ['and', '/ænd/', 'conj.', '并且'],
        'boats': ['colourful boats', '/ˈkʌləfl bəʊts/', 'n.', '五颜六色的船'], 'moving': ['are moving', '/ɑː ˈmuːvɪŋ/', 'v.', '正在行驶（现在进行时）'], 'slowly': ['slowly', '/ˈsləʊli/', 'adv.', '慢慢地'],
        'down': ['down', '/daʊn/', 'prep.', '沿着（顺流而下）'], 'river': ['the river', '/ðə ˈrɪvə/', 'n.', '江'],
        'people2': ['People', '/ˈpiːpl/', 'n.', '人们'], 'eating': ['are eating', '/ɑːr ˈiːtɪŋ/', 'v.', '正在吃（现在进行时）'], 'food': ['delicious food', '/dɪˈlɪʃəs fuːd/', 'n.', '美味的食物'],
        'suchas': ['such as', '/sʌtʃ æz/', 'phr.', '比如'], 'hotpot': ['Chongqing hot pot', '/ˌtʃʊŋˈtʃɪŋ ˈhɒt pɒt/', 'n.', '重庆火锅'], 'and2': ['and', '/ænd/', 'conj.', '和'],
        'noodles': ['noodles', '/ˈnuːdlz/', 'n.', '面条']},
  noteOf=expand({'what': [0], 'happening': [1, 2], 'in1': [3], 'zones': (4, 6), 'world': (7, 9), 'rightnow': [10, 11], 'what2': [12], 'doing': [13, 15], 'people1': [14], 'in2': [16], 'places': [17, 18],
                 'its': [19], 'in3': [20], 'cq': [21, 22], 'some': [23, 24], 'rushing': [25, 26], 'gethome': (27, 29), 'fromwork': [30, 31], 'but': [32], 'others': [33], 'hurry': (34, 38),
                 'they': [39], 'enjoying': [40, 41], 'city': [42, 43], 'night': [44, 45], 'lights': [46], 'shining': [47, 48], 'brightly': [49], 'across': [50], 'city2': [51, 52], 'and1': [53],
                 'boats': [54, 55], 'moving': [56, 57], 'slowly': [58], 'down': [59], 'river': [60, 61], 'people2': [62], 'eating': [63, 64], 'food': [65, 66], 'suchas': [67, 68], 'hotpot': (69, 71), 'and2': [72], 'noodles': [73]}),
  anat={0: [
    {'id': 'what', 'parts': [['What', 'ink']], 'kind': 'trunk', 'g': '什么', 'gl': '主语（疑问词）', 'ps': [0]},
    {'id': 'hap', 'parts': [['is happening', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '正在发生', 'gl': '谓语（现在进行时 is + -ing）', 'ps': [1, 2]},
    {'id': 'zones', 'parts': [['in different time zones around the world', 'ink']], 'kind': 'mod', 'head': 'hap', 'q': 'Where? 在哪里？', 'g': '在世界各地不同的时区', 'gl': '地点状语', 'ps': R(3, 9)},
    {'id': 'now', 'parts': [['right now?', 'chopin']], 'kind': 'mod', 'head': 'hap', 'ref': 'chopin', 'q': 'When? 什么时候？', 'g': '此刻', 'gl': '时间状语（和进行时连用）', 'ps': [10, 11]}],
        6: [
    {'id': 'lights', 'parts': [['Lights are shining brightly across the city,', 'ink']], 'kind': 'trunk', 'g': '灯光正明亮地照遍整座城市', 'gl': '第一个分句：主语 + 进行时谓语 + 方式状语 + 地点状语', 'ps': R(46, 52)},
    {'id': 'boats', 'parts': [['and colourful boats are moving slowly down the river.', 'ink']], 'kind': 'next', 'g': '五颜六色的船正沿着江慢慢行驶', 'gl': 'and 连接的第二个分句（同一时刻发生的另一件事）', 'q': 'What else is happening? 同时还在发生什么？', 'ps': R(53, 61)}]},
  marks=[[['box', [1, 2], True], ['under', [10, 11]]], [['box', [13, 15], True]], [], [['box', [25, 26], True], ['under', [23, 24]]], [['under', [33]], ['box', R(34, 38)]], [['box', [40, 41], True]], [['box', [47, 48], True], ['box', [56, 57], True]], [['box', [63, 64], True], ['under', [67, 68]]]],
  actors={'chopin': ['rightnow', [10, 11], 'right now'], 'bal': ['some', [23, 24], 'Some people'], 'folk': ['others', [33], 'others']},
  routes={'chopin': {10: 'right now', 11: 'right now', 47: 'shining brightly', 48: 'shining brightly', 49: 'shining brightly', 57: 'moving slowly', 58: 'moving slowly'},
          'bal': {25: 'rushing to get home', 26: 'rushing to get home'}, 'folk': {i: 'not in a hurry' for i in R(35, 38)}})
# ── 第 2 段：内罗毕下午 3 点
P['p2'] = dict(no=2, sent=[[0, 4], [5, 12], [13, 26], [27, 39], [40, 51]],
  chunks=[[0, 1, 2], [3, 4], R(5, 8), R(9, 12), R(13, 16), [17, 18], R(19, 23), R(24, 26), R(27, 30), R(31, 33), R(34, 36), R(37, 39), R(40, 42), [43, 44], R(45, 47), R(48, 51)],
  refs={'chopin': [[3]], 'bal': [[5, 6]], 'folk': [[27, 28]]},
  note={'in1': ['In', '/ɪn/', 'prep.', '在（城市里）'], 'nairobi': ['Nairobi, Kenya', '/naɪˈrəʊbi ˈkenjə/', 'n.', '肯尼亚内罗毕'],
        'stop': ['.', '', 'punct.', '句号'],
        'its': ['it’s', '/ɪts/', 'phr.', '现在是（it is；后面空着的是钟点：下午 3 点）'],
        'many': ['Many people', '/ˈmeni ˈpiːpl/', 'n.', '许多人'], 'working': ['are working', '/ɑː ˈwɜːkɪŋ/', 'v.', '正在工作（现在进行时）'], 'hard': ['hard', '/hɑːd/', 'adv.', '努力地'],
        'in2': ['in', '/ɪn/', 'prep.', '在……里'], 'offices': ['their offices', '/ðeər ˈɒfɪsɪz/', 'n.', '他们的办公室'],
        'some': ['Some people', '/sʌm ˈpiːpl/', 'n.', '一些人'], 'shopping': ['are shopping', '/ɑː ˈʃɒpɪŋ/', 'v.', '正在购物（现在进行时）'], 'for': ['for', '/fɔː/', 'prep.', '为了（买）'], 'gifts': ['gifts', '/ɡɪfts/', 'n.', '礼物'],
        'suchas': ['such as', '/sʌtʃ æz/', 'phr.', '比如'], 'paintings': ['paintings', '/ˈpeɪntɪŋz/', 'n.', '画'], 'and1': ['and', '/ænd/', 'conj.', '和'], 'bags': ['bags', '/bæɡz/', 'n.', '包'],
        'in3': ['in', '/ɪn/', 'prep.', '在……里'], 'markets': ['the markets', '/ðə ˈmɑːkɪts/', 'n.', '集市'],
        'others': ['Many others', '/ˈmeni ˈʌðəz/', 'pron.', '另外许多人'], 'walking': ['are walking', '/ɑː ˈwɔːkɪŋ/', 'v.', '正在散步（现在进行时）'],
        'in4': ['in', '/ɪn/', 'prep.', '在……里'], 'parks': ['the parks', '/ðə pɑːks/', 'n.', '公园'], 'and2': ['and', '/ænd/', 'conj.', '并且'],
        'looking': ['looking at', '/ˈlʊkɪŋ æt/', 'v.', '（正在）看'], 'elephants': ['elephants', '/ˈelɪfənts/', 'n.', '大象'], 'and3': ['and', '/ænd/', 'conj.', '和'], 'giraffes': ['giraffes', '/dʒəˈrɑːfs/', 'n.', '长颈鹿'],
        'in5': ['In', '/ɪn/', 'prep.', '在（城市里）'], 'city': ['this city', '/ðɪs ˈsɪti/', 'n.', '这座城市'], 'people': ['people', '/ˈpiːpl/', 'n.', '人们'],
        'live': ['live', '/lɪv/', 'v.', '生活（一般现在时：一直如此）'], 'sbs': ['side by side', '/saɪd baɪ saɪd/', 'phr.', '并肩，共处'], 'with': ['with', '/wɪð/', 'prep.', '和……一起'],
        'animals': ['many wonderful animals', '/ˈmeni ˈwʌndəfl ˈænɪmlz/', 'n.', '许多奇妙的动物']},
  noteOf=expand({'in1': [0], 'nairobi': [1, 2], 'its': [3], 'stop': [4], 'many': [5, 6], 'working': [7, 8], 'hard': [9], 'in2': [10], 'offices': [11, 12], 'some': [13, 14], 'shopping': [15, 16], 'for': [17], 'gifts': [18],
                 'suchas': [19, 20], 'paintings': [21], 'and1': [22], 'bags': [23], 'in3': [24], 'markets': [25, 26], 'others': [27, 28], 'walking': [29, 30], 'in4': [31], 'parks': [32, 33], 'and2': [34],
                 'looking': [35, 36], 'elephants': [37], 'and3': [38], 'giraffes': [39], 'in5': [40], 'city': [41, 42], 'people': [43], 'live': [44], 'sbs': (45, 47), 'with': [48], 'animals': (49, 51)}),
  anat={3: [
    {'id': 'oth', 'parts': [['Many others', 'folk']], 'kind': 'trunk', 'ref': 'folk', 'g': '另外许多人', 'gl': '主语', 'ps': [27, 28]},
    {'id': 'walk', 'parts': [['are walking in the parks', 'ink']], 'kind': 'trunk', 'g': '正在公园里散步', 'gl': '谓语一（现在进行时）+ 地点状语', 'ps': R(29, 33)},
    {'id': 'look', 'parts': [['and looking at elephants and giraffes.', 'ink']], 'kind': 'next', 'g': '并且正在看大象和长颈鹿', 'gl': '并列的第二个动作，与 walking 共用 are', 'q': 'What else are they doing? 他们同时还在做什么？', 'ps': R(34, 39)}],
        4: [
    {'id': 'ppl', 'parts': [['people', 'ink']], 'kind': 'trunk', 'g': '人们', 'gl': '主语', 'ps': [43]},
    {'id': 'live', 'parts': [['live', 'ink']], 'kind': 'trunk', 'g': '生活', 'gl': '谓语（一般现在时：一直是这样，不是此刻的动作）', 'ps': [44]},
    {'id': 'sbs', 'parts': [['side by side', 'chopin']], 'kind': 'mod', 'head': 'live', 'ref': 'chopin', 'q': 'How? 怎样生活？', 'g': '并肩，挨在一起', 'gl': '方式状语', 'ps': R(45, 47)},
    {'id': 'with', 'parts': [['with many wonderful animals!', 'ink']], 'kind': 'mod', 'head': 'live', 'q': 'With whom? 和谁？', 'g': '和许多奇妙的动物', 'gl': '状语（介词短语）', 'ps': R(48, 51)},
    {'id': 'city', 'parts': [['In this city,', 'ink']], 'kind': 'next', 'g': '在这座城市里', 'gl': '地点状语（放在句首）', 'q': 'Where? 在哪里？', 'ps': R(40, 42)}]},
  marks=[[], [['box', [7, 8], True]], [['box', [15, 16], True], ['under', [19, 20]]], [['box', [29, 30], True], ['under', [35, 36]]], [['box', [44]], ['under', R(45, 47)]]],
  actors={'chopin': ['its', [3], 'it’s 3 p.m.'], 'bal': ['many', [5, 6], 'Many people'], 'folk': ['others', [27, 28], 'Many others']},
  routes={'bal': {7: 'working hard', 8: 'working hard', 9: 'working hard'}, 'chopin': {**{i: 'shopping for gifts' for i in R(15, 18)}, **{i: 'side by side' for i in R(45, 47)}},
          'folk': {35: 'looking at', 36: 'looking at'}})
# ── 第 3 段：纽约早上 8 点
P['p3'] = dict(no=3, sent=[[0, 4], [5, 12], [13, 19], [20, 24], [25, 34], [35, 45], [46, 55]],
  chunks=[[0], R(1, 4), R(5, 7), R(8, 12), R(13, 16), R(17, 19), R(20, 22), [23, 24], R(25, 27), R(28, 30), R(31, 34), R(35, 38), R(39, 42), R(43, 45), R(46, 49), R(50, 52), R(53, 55)],
  refs={'chopin': [[0]], 'bal': [[13, 14], [20]], 'folk': [[46]]},
  note={'its': ['It’s', '/ɪts/', 'phr.', '现在是（it is；后面空着的是钟点：早上 8 点）'], 'in1': ['in', '/ɪn/', 'prep.', '在（城市里）'], 'ny': ['New York, USA', '/njuː ˈjɔːk juː es ˈeɪ/', 'n.', '美国纽约'],
        'its2': ['It’s', '/ɪts/', 'phr.', '现在是（it is）'], 'rushhour': ['rush hour', '/ˈrʌʃ aʊə/', 'n.', '（上下班的）高峰时间'], 'and1': ['and', '/ænd/', 'conj.', '而且'],
        'city': ['the city', '/ðə ˈsɪti/', 'n.', '这座城市'], 'is': ['is', '/ɪz/', 'v.', '是'], 'busy': ['busy', '/ˈbɪzi/', 'adj.', '繁忙的，热闹的'],
        'many': ['Many people', '/ˈmeni ˈpiːpl/', 'n.', '许多人'], 'rushing': ['are rushing', '/ɑː ˈrʌʃɪŋ/', 'v.', '正急匆匆地赶（现在进行时）'], 'to1': ['to', '/tə/', 'prep.', '到，往'], 'subway': ['the subway', '/ðə ˈsʌbweɪ/', 'n.', '地铁'],
        'they': ['They', '/ðeɪ/', 'pron.', '他们（赶地铁的人）'], 'going': ['are going', '/ɑː ˈɡəʊɪŋ/', 'v.', '正在去（现在进行时）'], 'towork': ['to work', '/tə wɜːk/', 'phr.', '去上班'],
        'taxis': ['Bright yellow taxis', '/braɪt ˈjeləʊ ˈtæksiz/', 'n.', '亮黄色的出租车'], 'picking': ['are picking up', '/ɑː ˈpɪkɪŋ ʌp/', 'v.', '正在接（乘客上车）'], 'and2': ['and', '/ænd/', 'conj.', '和'],
        'dropping': ['dropping off', '/ˈdrɒpɪŋ ɒf/', 'v.', '（正在）让……下车'], 'passengers': ['passengers', '/ˈpæsɪndʒəz/', 'n.', '乘客'],
        'some': ['Some people', '/sʌm ˈpiːpl/', 'n.', '一些人'], 'jogging': ['are jogging', '/ɑː ˈdʒɒɡɪŋ/', 'v.', '正在慢跑（现在进行时）'], 'walking': ['walking', '/ˈwɔːkɪŋ/', 'v.', '（正在）散步'], 'and3': ['and', '/ænd/', 'conj.', '和'],
        'riding': ['riding', '/ˈraɪdɪŋ/', 'v.', '（正在）骑'], 'bikes': ['bikes', '/baɪks/', 'n.', '自行车'], 'in2': ['in', '/ɪn/', 'prep.', '在……里'], 'cp': ['Central Park', '/ˈsentrəl pɑːk/', 'n.', '中央公园（纽约的大公园）'],
        'others': ['Others', '/ˈʌðəz/', 'pron.', '另一些人'], 'drinking': ['are drinking', '/ɑː ˈdrɪŋkɪŋ/', 'v.', '正在喝（现在进行时）'], 'coffee': ['coffee', '/ˈkɒfi/', 'n.', '咖啡'], 'and4': ['and', '/ænd/', 'conj.', '和'],
        'eating': ['eating', '/ˈiːtɪŋ/', 'v.', '（正在）吃'], 'breakfast': ['breakfast', '/ˈbrekfəst/', 'n.', '早饭'], 'in3': ['in', '/ɪn/', 'prep.', '在……里'], 'shops': ['coffee shops', '/ˈkɒfi ʃɒps/', 'n.', '咖啡店']},
  noteOf=expand({'its': [0], 'in1': [1], 'ny': (2, 4), 'its2': [5], 'rushhour': [6, 7], 'and1': [8], 'city': [9, 10], 'is': [11], 'busy': [12], 'many': [13, 14], 'rushing': [15, 16], 'to1': [17], 'subway': [18, 19],
                 'they': [20], 'going': [21, 22], 'towork': [23, 24], 'taxis': (25, 27), 'picking': (28, 30), 'and2': [31], 'dropping': [32, 33], 'passengers': [34], 'some': [35, 36], 'jogging': [37, 38], 'walking': [39], 'and3': [40],
                 'riding': [41], 'bikes': [42], 'in2': [43], 'cp': [44, 45], 'others': [46], 'drinking': [47, 48], 'coffee': [49], 'and4': [50], 'eating': [51], 'breakfast': [52], 'in3': [53], 'shops': [54, 55]}),
  anat={4: [
    {'id': 'taxis', 'parts': [['Bright yellow taxis', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '亮黄色的出租车', 'gl': '主语（bright yellow 是定语）', 'ps': R(25, 27)},
    {'id': 'pick', 'parts': [['are picking up', 'ink']], 'kind': 'trunk', 'g': '正在接', 'gl': '谓语一（现在进行时）', 'ps': R(28, 30)},
    {'id': 'drop', 'parts': [['and dropping off', 'ink']], 'kind': 'trunk', 'g': '和让……下车', 'gl': '并列的第二个动作，与 picking 共用 are', 'ps': R(31, 33)},
    {'id': 'pass', 'parts': [['passengers.', 'ink']], 'kind': 'mod', 'head': 'drop', 'q': 'Who? 接送谁？', 'g': '乘客', 'gl': '两个动词共同的宾语', 'ps': [34]}],
        5: [
    {'id': 'some', 'parts': [['Some people', 'ink']], 'kind': 'trunk', 'g': '一些人', 'gl': '主语', 'ps': [35, 36]},
    {'id': 'three', 'parts': [['are jogging, walking, and riding bikes', 'ink']], 'kind': 'trunk', 'g': '正在慢跑、散步、骑自行车', 'gl': '谓语（三个并列的 -ing 共用一个 are）', 'ps': R(37, 42)},
    {'id': 'cp', 'parts': [['in Central Park.', 'ink']], 'kind': 'mod', 'head': 'three', 'q': 'Where? 在哪里？', 'g': '在中央公园', 'gl': '地点状语', 'ps': R(43, 45)}]},
  marks=[[], [['under', [6, 7]]], [['box', [15, 16], True]], [['box', [21, 22], True]], [['box', R(28, 30), True], ['box', [32, 33]]], [['box', [37, 38], True], ['box', [39]], ['box', [41]]], [['box', [47, 48], True], ['box', [51]]]],
  actors={'chopin': ['its', [0], 'It’s 8 a.m.'], 'bal': ['many', [13, 14], 'Many people'], 'folk': ['others', [46], 'Others']},
  routes={'chopin': {6: 'rush hour', 7: 'rush hour', **{i: 'picking up and dropping off' for i in R(28, 33)}, 37: 'jogging', 38: 'jogging', 39: 'walking', 41: 'riding bikes', 42: 'riding bikes'},
          'bal': {i: 'rushing to the subway' for i in R(15, 19)}, 'folk': {48: 'drinking coffee', 49: 'drinking coffee'}})

# 整体点读的词头也进入每段的独立发音索引。
P['p1']['note']['hotpotAudio'] = ['hot pot', '/ˈhɒt pɒt/', 'n.', '火锅']
P['p3']['note']['nyAudio'] = ['New York', '/njuː ˈjɔːk/', 'n.', '纽约']
