"""Per-paragraph data, 九上 Unit 6 Section B (How far can we go into space?)."""
def expand(m):
    out = {}
    for k, v in m.items():
        idx = list(range(v[0], v[1] + 1)) if isinstance(v, tuple) else v
        for i in idx: out[i] = k
    return out
R = lambda a, b: list(range(a, b + 1))
def chunks_of(noteOf, n):          # 意群：按词块切，连续的同一词块算一组
    out, cur, last = [], [], None
    for i in range(n):
        k = noteOf[i]
        if k != last and cur: out.append(cur); cur = []
        cur.append(i); last = k
    if cur: out.append(cur)
    return out
P = {}
# 颜色槽：chopin = 航天器（旅行者 1 号、载人飞船、更快的飞船），bal = 人和人带去的东西（古人、唱片、宇航员），folk = 星星和距离（恒星、比邻星、一段段距离）
# ── 第 1 段：人类一直好奇星星；科学让我们知道它们是像太阳一样的地方，而且远得想不到
_n1 = expand({'since': [0], 'beginning': (1, 5), 'people': [6], 'looked': (7, 10), 'stars1': [11, 12], 'and1': [13], 'wondered': [14], 'whatlike': (15, 18),
              'cultures': (19, 21), 'believed': [22], 'that1': [23], 'points': (24, 27), 'werefrom': [28, 29], 'gods': [30], 'or': [31], 'worlds': (32, 34),
              'however': [35], 'as': [36], 'science': (37, 39), 'developed': [40], 'we1': [41], 'learnt': [42], 'truth': (43, 46),
              'they1': [47], 'are1': [48], 'places': [49, 50], 'like': (51, 54), 'and2': [55], 'they2': [56], 'are2': [57], 'farther': (58, 60), 'anyone': [61, 62],
              'this': [63], 'raises': (64, 66), 'can': (67, 69), 'stars2': [70, 71], 'oneday': [72, 73]})
P['p1'] = dict(no=1, sent=[[0, 18], [19, 34], [35, 46], [47, 62], [63, 73]],
  chunks=chunks_of(_n1, 74),
  refs={'bal': [[6], [19, 20, 21], [41]], 'folk': [[11, 12], [16], R(24, 27), [44, 45, 46], [47], [53, 54], [56], [70, 71]]},
  note={'since': ['Since', '/sɪns/', 'prep.', '自从'], 'beginning': ['the beginning of human history', '/ðə bɪˈɡɪnɪŋ əv ˈhjuːmən ˈhɪstri/', 'n.', '人类历史的开端'],
        'people': ['people', '/ˈpiːpl/', 'n.', '人们'], 'looked': ['have looked up at', '/həv lʊkt ʌp æt/', 'v.', '（一直）抬头看（现在完成时）'],
        'stars1': ['the stars', '/ðə stɑːz/', 'n.', '星星'], 'and1': ['and', '/ænd/', 'conj.', '并且'], 'wondered': ['wondered', '/ˈwʌndəd/', 'v.', '想知道'],
        'whatlike': ['what they were like', '/wɒt ðeɪ wɜː laɪk/', 'phr.', '它们是什么样子'], 'cultures': ['Many ancient cultures', '/ˈmeni ˈeɪnʃənt ˈkʌltʃəz/', 'n.', '许多古代文化'],
        'believed': ['believed', '/bɪˈliːvd/', 'v.', '相信，认为'], 'that1': ['that', '/ðæt/', 'conj.', '（引导宾语从句）'], 'points': ['these points of light', '/ðiːz pɔɪnts əv laɪt/', 'n.', '这些光点'],
        'werefrom': ['were from', '/wɜː frɒm/', 'phr.', '来自'], 'gods': ['gods', '/ɡɒdz/', 'n.', '神'], 'or': ['or', '/ɔː/', 'conj.', '或者'],
        'worlds': ['other mysterious worlds', '/ˈʌðə mɪˈstɪəriəs wɜːldz/', 'n.', '其他神秘的世界'], 'however': ['However', '/haʊˈevə/', 'adv.', '然而'], 'as': ['as', '/æz/', 'conj.', '随着'],
        'science': ['science and technology', '/ˈsaɪəns ənd tekˈnɒlədʒi/', 'n.', '科学技术'], 'developed': ['developed', '/dɪˈveləpt/', 'v.', '发展'], 'we1': ['we', '/wiː/', 'pron.', '我们（人类）'],
        'learnt': ['learnt', '/lɜːnt/', 'v.', '得知（learn 的过去式）'], 'truth': ['the truth about stars', '/ðə truːθ əˈbaʊt stɑːz/', 'n.', '关于恒星的真相'],
        'they1': ['They', '/ðeɪ/', 'pron.', '它们（恒星）'], 'are1': ['are', '/ɑː/', 'v.', '是'], 'places': ['real places', '/rɪəl ˈpleɪsɪz/', 'n.', '真实存在的地方'],
        'like': ['like our own sun', '/laɪk ˈaʊər əʊn sʌn/', 'phr.', '像我们自己的太阳'], 'and2': ['and', '/ænd/', 'conj.', '而且'], 'they2': ['they', '/ðeɪ/', 'pron.', '它们（恒星）'],
        'are2': ['are', '/ɑː/', 'v.', '是'], 'farther': ['farther away than', '/ˈfɑːðər əˈweɪ ðæn/', 'phr.', '比……更远（far 的比较级）'], 'anyone': ['anyone imagined', '/ˈeniwʌn ɪˈmædʒɪnd/', 'phr.', '任何人想象的'],
        'this': ['This', '/ðɪs/', 'pron.', '这（指上面说的这些）'], 'raises': ['raises the question', '/ˈreɪzɪz ðə ˈkwestʃən/', 'phr.', '引出这个问题'],
        'can': ['Can we visit', '/kæn wiː ˈvɪzɪt/', 'phr.', '我们能去……吗'], 'stars2': ['the stars', '/ðə stɑːz/', 'n.', '恒星'], 'oneday': ['one day', '/wʌn deɪ/', 'phr.', '有一天（将来）']},
  noteOf=_n1,
  anat={},
  marks=[[['box', [7, 8]]], [], [['under', [44]]], [['box', [58, 59, 60]]], []],
  actors={'bal': ['people', [6], 'people'], 'folk': ['stars1', [11, 12], 'the stars']},
  routes={'bal': {**{i: 'looked up at the stars' for i in R(7, 12)}}, 'folk': {**{i: 'points of light' for i in R(24, 27)}, **{i: 'the truth' for i in [43, 44]}, **{i: 'farther away than anyone imagined' for i in R(58, 62)}}})
# ── 第 2 段：旅行者 1 号——人造物体里飞得最远的；1977 年发射，带着金唱片；到 2025 年离地球 250 多亿千米，可比邻星还远得多
_n2 = expand({'object': (0, 2), 'which': [3], 'travelled': [4, 5], 'farthest': [6], 'from1': [7, 8], 'is1': [9], 'v1': [10, 11],
              'this': [12, 13], 'launched': [14, 15], 'in1977': [16, 17],
              'incase': [18, 19], 'v1b': [20, 21], 'found': [22, 23], 'by': [24], 'alien': [25, 26], 'record': (27, 29), 'with': [30], 'sounds': (31, 33), 'from2': [34, 35], 'carried': [36, 37], 'onboard': [38, 39],
              'it': [40], 'shows': [41], 'who': (42, 44), 'and': [45], 'where': (46, 49),
              'by2025': [50, 51], 'v1c': [52, 53], 'was': [54], 'over': [55], 'km25': (56, 58), 'from3': [59, 60], 'but': [61], 'that': [62], 'is2': [63], 'still': [64], 'longway': (65, 68),
              'second': (69, 71), 'proxima': [72, 73], 'thatstar': [74, 75], 'is3': [76], 'ly': (77, 79), 'away': [80], 'km40': (81, 83)})
P['p2'] = dict(no=2, sent=[[0, 11], [12, 17], [18, 39], [40, 49], [50, 73], [74, 83]],
  chunks=chunks_of(_n2, 84),
  refs={'chopin': [[0, 1, 2], [3], [10, 11], [12, 13], [20, 21], [52, 53]], 'bal': [[27, 28, 29], [40]], 'folk': [[56, 57, 58], [62], [69, 70, 71], [72, 73], [74, 75], [77, 78, 79], [81, 82, 83]]},
  note={'object': ['The man-made object', '/ðə ˌmæn ˈmeɪd ˈɒbdʒɪkt/', 'n.', '人造物体'], 'which': ['which', '/wɪtʃ/', 'pron.', '（引导定语从句，指这个人造物体）'],
        'travelled': ['has travelled', '/hæz ˈtrævld/', 'v.', '已经飞行（现在完成时）'], 'farthest': ['farthest', '/ˈfɑːðɪst/', 'adv.', '最远（far 的最高级）'], 'from1': ['from Earth', '/frəm ɜːθ/', 'phr.', '离地球'],
        'is1': ['is', '/ɪz/', 'v.', '是'], 'v1': ['Voyager 1', '/ˈvɔɪɪdʒə wʌn/', 'n.', '旅行者 1 号（探测器）'],
        'this': ['This spacecraft', '/ðɪs ˈspeɪskrɑːft/', 'n.', '这个航天器'], 'launched': ['was launched', '/wɒz lɔːntʃt/', 'v.', '被发射（被动）'], 'in1977': ['in 1977', '/ɪn ˌnaɪntiːn ˌsevnti ˈsevn/', 'phr.', '在 1977 年'],
        'incase': ['In case', '/ɪn keɪs/', 'conj.', '万一，以防'], 'v1b': ['Voyager 1', '/ˈvɔɪɪdʒə wʌn/', 'n.', '旅行者 1 号'], 'found': ['is found', '/ɪz faʊnd/', 'v.', '被发现（被动）'],
        'by': ['by', '/baɪ/', 'prep.', '被（引出动作的发出者）'], 'alien': ['alien life', '/ˈeɪliən laɪf/', 'n.', '外星生命'], 'record': ['a special record', '/ə ˈspeʃl ˈrekɔːd/', 'n.', '一张特别的唱片'],
        'with': ['with', '/wɪð/', 'prep.', '带有'], 'sounds': ['sounds and pictures', '/saʊndz ənd ˈpɪktʃəz/', 'n.', '声音和图片'], 'from2': ['from Earth', '/frəm ɜːθ/', 'phr.', '来自地球的'],
        'carried': ['is carried', '/ɪz ˈkærid/', 'v.', '被携带（被动）'], 'onboard': ['on board', '/ɒn bɔːd/', 'phr.', '在（航天器）上'],
        'it': ['It', '/ɪt/', 'pron.', '它（这张唱片）'], 'shows': ['shows', '/ʃəʊz/', 'v.', '展示'], 'who': ['who we are', '/huː wiː ɑː/', 'phr.', '我们是谁'], 'and': ['and', '/ænd/', 'conj.', '和'],
        'where': ['where we are from', '/weə wiː ɑː frɒm/', 'phr.', '我们来自哪里'],
        'by2025': ['By 2025', '/baɪ ˌtwenti ˌtwenti ˈfaɪv/', 'phr.', '到 2025 年'], 'v1c': ['Voyager 1', '/ˈvɔɪɪdʒə wʌn/', 'n.', '旅行者 1 号'], 'was': ['was', '/wɒz/', 'v.', '（那时）离'],
        'over': ['over', '/ˈəʊvə/', 'adv.', '超过'], 'km25': ['25 billion kilometres', '/ˌtwenti ˈfaɪv ˈbɪljən ˈkɪləmiːtəz/', 'n.', '250 亿千米'], 'from3': ['from Earth', '/frəm ɜːθ/', 'phr.', '离地球'],
        'but': ['but', '/bʌt/', 'conj.', '但是'], 'that': ['that', '/ðæt/', 'pron.', '那（指 250 多亿千米这段距离）'], 'is2': ['is', '/ɪz/', 'v.', '是'], 'still': ['still', '/stɪl/', 'adv.', '仍然'],
        'longway': ['a long way from', '/ə lɒŋ weɪ frəm/', 'phr.', '离……很远'], 'second': ['Earth’s second-closest star', '/ɜːθs ˈsekənd ˈkləʊsɪst stɑː/', 'n.', '离地球第二近的恒星'],
        'proxima': ['Proxima Centauri', '/ˈprɒksɪmə senˈtɔːraɪ/', 'n.', '比邻星'], 'thatstar': ['That star', '/ðæt stɑː/', 'n.', '那颗恒星（比邻星）'], 'is3': ['is', '/ɪz/', 'v.', '是'],
        'ly': ['4.2 light years', '/fɔː pɔɪnt tuː laɪt jɪəz/', 'n.', '4.2 光年'], 'away': ['away—about', '/əˈweɪ əˈbaʊt/', 'phr.', '远——大约'], 'km40': ['40 trillion kilometres', '/ˈfɔːti ˈtrɪljən ˈkɪləmiːtəz/', 'n.', '40 万亿千米']},
  noteOf=_n2,
  anat={0: [
    {'id': 'obj', 'parts': [['The man-made object', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '人造物体', 'gl': '主语', 'ps': [0, 1, 2]},
    {'id': 'which', 'parts': [['which has travelled farthest from Earth', 'chopin']], 'kind': 'mod', 'head': 'obj', 'ref': 'chopin', 'q': 'Which object? 哪一个人造物体？', 'g': '离地球飞得最远的（那一个）', 'gl': '定语从句（which 指 object；has travelled 现在完成时；farthest 最高级）', 'ps': R(3, 8)},
    {'id': 'is', 'parts': [['is', 'ink']], 'kind': 'trunk', 'g': '是', 'gl': '系动词', 'ps': [9]},
    {'id': 'v1', 'parts': [['Voyager 1.', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '旅行者 1 号', 'gl': '表语', 'ps': [10, 11]}],
        2: [
    {'id': 'incase', 'parts': [['In case Voyager 1 is found by alien life,', 'ink']], 'kind': 'next', 'q': 'In case of what? 以防什么？', 'g': '万一旅行者 1 号被外星生命发现', 'gl': '状语从句（in case 万一；is found 被动语态）', 'ps': R(18, 26)},
    {'id': 'rec', 'parts': [['a special record', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '一张特别的唱片', 'gl': '主语', 'ps': [27, 28, 29]},
    {'id': 'with', 'parts': [['with sounds and pictures from Earth', 'bal']], 'kind': 'mod', 'head': 'rec', 'ref': 'bal', 'q': 'What kind of record? 什么样的唱片？', 'g': '录着来自地球的声音和图片', 'gl': '介词短语作定语', 'ps': R(30, 35)},
    {'id': 'carried', 'parts': [['is carried on board.', 'ink']], 'kind': 'trunk', 'g': '被带在探测器上', 'gl': '谓语（被动语态 is + 过去分词）', 'ps': R(36, 39)}]},
  marks=[[['under', [6]]], [['box', [14, 15]]], [['box', [22, 23]], ['box', [36, 37]]], [], [['under', [70]]], []],
  actors={'chopin': ['v1', [10, 11], 'Voyager 1'], 'bal': ['record', [27, 28, 29], 'a special record'], 'folk': ['proxima', [72, 73], 'Proxima Centauri']},
  routes={'chopin': {**{i: 'travelled farthest' for i in [5, 6]}, **{i: 'was launched' for i in [14, 15]}},
          'bal': {**{i: 'a special record' for i in R(27, 29)}, **{i: 'who we are' for i in R(42, 44)}},
          'folk': {**{i: 'second-closest star' for i in [70, 71]}}})
# ── 第 3 段：人去过最远的只是月球背面；去火星要六到九个月，吃喝、健康安全都是难题；去另一颗星要几十万年
_n3 = expand({'challenge': (0, 5), 'gets': (6, 8), 'for': [9], 'flights': (10, 13),
              'farthest': [14, 15], 'that': [16], 'anyhuman': [17, 18], 'travelled': [19, 20], 'inspace': [21, 22], 'is1': [23], 'only': [24, 25], 'km400': [26, 27], 'farside': (28, 34),
              'time': [35], 'is2': [36], 'problem': (37, 39),
              'atpresent': [40, 41], 'even': [42], 'journey': (43, 48), 'willtake': [49, 50], 'months': (51, 55),
              'what': [56], 'will': [57], 'astronauts': (58, 60), 'eat': (61, 63), 'during': (64, 66),
              'howabout': (67, 69), 'health': (70, 73),
              'problems': [74, 75], 'grow': [76], 'when': [77], 'we': [78], 'talk': [79, 80], 'visiting': (81, 83),
              'it': [84], 'mighttake': [85, 86], 'years': (87, 91), 'getthere': (92, 94)})
P['p3'] = dict(no=3, sent=[[0, 13], [14, 34], [35, 39], [40, 55], [56, 66], [67, 73], [74, 83], [84, 94]],
  chunks=chunks_of(_n3, 95),
  refs={'chopin': [R(10, 13)], 'bal': [[17, 18], R(58, 60), [70]], 'folk': [[26, 27], R(51, 55), R(87, 91)]},
  note={'challenge': ['The challenge of visiting the stars', '/ðə ˈtʃælɪndʒ əv ˈvɪzɪtɪŋ ðə stɑːz/', 'n.', '探访恒星的挑战'], 'gets': ['gets even bigger', '/ɡets ˈiːvn ˈbɪɡə/', 'phr.', '变得更大（big 的比较级）'],
        'for': ['for', '/fɔː/', 'prep.', '对……来说'], 'flights': ['space flights with humans', '/speɪs flaɪts wɪð ˈhjuːmənz/', 'n.', '载人航天飞行'],
        'farthest': ['The farthest', '/ðə ˈfɑːðɪst/', 'n.', '最远的距离（far 的最高级）'], 'that': ['that', '/ðæt/', 'pron.', '（引导定语从句）'], 'anyhuman': ['any human', '/ˈeni ˈhjuːmən/', 'n.', '任何人'],
        'travelled': ['has travelled', '/hæz ˈtrævld/', 'v.', '已经到过（现在完成时）'], 'inspace': ['in space', '/ɪn speɪs/', 'phr.', '在太空中'], 'is1': ['is', '/ɪz/', 'v.', '是'],
        'only': ['only about', '/ˈəʊnli əˈbaʊt/', 'adv.', '只有大约'], 'km400': ['400,000 kilometres', '/fɔː ˈhʌndrəd ˈθaʊznd ˈkɪləmiːtəz/', 'n.', '40 万千米'],
        'farside': ['to the far side of the moon', '/tə ðə fɑː saɪd əv ðə muːn/', 'phr.', '到月球背面'], 'time': ['Time', '/taɪm/', 'n.', '时间'], 'is2': ['is', '/ɪz/', 'v.', '是'],
        'problem': ['a big problem', '/ə bɪɡ ˈprɒbləm/', 'n.', '一个大问题'], 'atpresent': ['At present', '/æt ˈpreznt/', 'phr.', '目前'], 'even': ['even', '/ˈiːvn/', 'adv.', '就连'],
        'journey': ['a journey to the planet Mars', '/ə ˈdʒɜːni tə ðə ˈplænɪt mɑːz/', 'n.', '去火星的旅程'], 'willtake': ['will take', '/wɪl teɪk/', 'v.', '将要花费（时间）'],
        'months': ['around six to nine months', '/əˈraʊnd sɪks tə naɪn mʌnθs/', 'phr.', '大约六到九个月'], 'what': ['What', '/wɒt/', 'pron.', '什么'], 'will': ['will', '/wɪl/', 'v.', '将要'],
        'astronauts': ['the astronauts', '/ði ˈæstrənɔːts/', 'n.', '宇航员'], 'eat': ['eat and drink', '/iːt ənd drɪŋk/', 'v.', '吃和喝'], 'during': ['during this period', '/ˈdjʊərɪŋ ðɪs ˈpɪəriəd/', 'phr.', '在这段时间里'],
        'howabout': ['And how about', '/ənd haʊ əˈbaʊt/', 'phr.', '还有……怎么样'], 'health': ['their health and safety', '/ðeə helθ ənd ˈseɪfti/', 'n.', '他们的健康和安全'],
        'problems': ['These problems', '/ðiːz ˈprɒbləmz/', 'n.', '这些问题'], 'grow': ['grow', '/ɡrəʊ/', 'v.', '变大'], 'when': ['when', '/wen/', 'conj.', '当……的时候'], 'we': ['we', '/wiː/', 'pron.', '我们'],
        'talk': ['talk about', '/tɔːk əˈbaʊt/', 'v.', '谈到'], 'visiting': ['visiting another star', '/ˈvɪzɪtɪŋ əˈnʌðə stɑː/', 'phr.', '去另一颗恒星'],
        'it': ['It', '/ɪt/', 'pron.', '（形式主语，指后面的 to get there）'], 'mighttake': ['might take', '/maɪt teɪk/', 'v.', '可能要花费'],
        'years': ['hundreds of thousands of years', '/ˈhʌndrədz əv ˈθaʊzndz əv jɪəz/', 'phr.', '几十万年'], 'getthere': ['to get there', '/tə ɡet ðeə/', 'phr.', '到达那里']},
  noteOf=_n3,
  anat={},
  marks=[[['box', [7, 8]]], [['under', [14, 15]], ['box', [19, 20]]], [], [['box', [49, 50]]], [], [], [['under', [76]]], [['box', [85, 86]]]],
  actors={'chopin': ['flights', R(10, 13), 'space flights with humans'], 'bal': ['astronauts', R(58, 60), 'the astronauts']},
  routes={'chopin': {**{i: 'space flights with humans' for i in R(10, 13)}}, 'folk': {**{i: '400,000 kilometres' for i in [26, 27]}, **{i: 'six to nine months' for i in R(51, 55)}, **{i: 'hundreds of thousands of years' for i in R(87, 91)}},
          'bal': {**{i: 'health and safety' for i in R(70, 73)}}})
# ── 第 4 段：科学家的想法——让宇航员冬眠、造更快的飞船；各国合作有希望；人类已经做到的事；有一天会到达恒星
_n4 = expand({'scientists': [0], 'however': [1], 'believe': [2], 'that1': [3], 'visiting': (4, 6), 'isnot': [7, 8], 'dream': (9, 12),
              'oneidea': [13, 14], 'is1': [15], 'tohave': [16, 17], 'astronauts': [18, 19], 'sleep': [20], 'during': (21, 23), 'like': [24], 'animals': [25, 26], 'do': [27], 'winter': [28, 29],
              'another': [30], 'is2': [31], 'develop': [32, 33], 'faster': (34, 36),
              'while': [37], 'this': [38], 'notpossible': (39, 41), 'rightnow': [42, 43], 'with': [44], 'nations': (45, 47), 'cooperating': (48, 51), 'thereis': [52, 53], 'hope': [54], 'that2': [55], 'technology': (56, 58), 'developed': (59, 61),
              'humans': [62], 'photographed': [63, 64], 'galaxies': [65, 66], 'setfoot': (67, 71), 'and': [72], 'even': [73], 'successfully': [74], 'landed': (75, 78),
              'it': (79, 81), 'that3': [82], 'oneday': [83, 84], 'we': [85], 'reach': [86, 87], 'stars': [88, 89]})
P['p4'] = dict(no=4, sent=[[0, 12], [13, 29], [30, 36], [37, 61], [62, 78], [79, 89]],
  chunks=chunks_of(_n4, 90),
  refs={'chopin': [R(34, 36)], 'bal': [[0], [18, 19], [45, 46, 47], [62], [85]], 'folk': [[5, 6], [88, 89]]},
  note={'scientists': ['Scientists', '/ˈsaɪəntɪsts/', 'n.', '科学家们'], 'however': ['however', '/haʊˈevə/', 'adv.', '然而'], 'believe': ['believe', '/bɪˈliːv/', 'v.', '相信，认为'],
        'that1': ['that', '/ðæt/', 'conj.', '（引导宾语从句）'], 'visiting': ['visiting the stars', '/ˈvɪzɪtɪŋ ðə stɑːz/', 'phr.', '探访恒星'], 'isnot': ['is not', '/ɪz nɒt/', 'v.', '不是'],
        'dream': ['a completely wild dream', '/ə kəmˈpliːtli waɪld driːm/', 'n.', '完全不切实际的梦想'], 'oneidea': ['One idea', '/wʌn aɪˈdɪə/', 'n.', '一个想法'], 'is1': ['is', '/ɪz/', 'v.', '是'],
        'tohave': ['to have', '/tə hæv/', 'v.', '让（have sb. do sth.）'], 'astronauts': ['the astronauts', '/ði ˈæstrənɔːts/', 'n.', '宇航员'], 'sleep': ['sleep', '/sliːp/', 'v.', '睡觉'],
        'during': ['during their journey', '/ˈdjʊərɪŋ ðeə ˈdʒɜːni/', 'phr.', '在旅途中'], 'like': ['like', '/laɪk/', 'conj.', '就像'], 'animals': ['some animals', '/sʌm ˈænɪmlz/', 'n.', '一些动物'],
        'do': ['do', '/duː/', 'v.', '（代替前面的 sleep）'], 'winter': ['in winter', '/ɪn ˈwɪntə/', 'phr.', '在冬天'], 'another': ['Another', '/əˈnʌðə/', 'pron.', '另一个（想法）'], 'is2': ['is', '/ɪz/', 'v.', '是'],
        'develop': ['to develop', '/tə dɪˈveləp/', 'v.', '研制'], 'faster': ['much faster spacecraft', '/mʌtʃ ˈfɑːstə ˈspeɪskrɑːft/', 'n.', '快得多的航天器'],
        'while': ['While', '/waɪl/', 'conj.', '虽然'], 'this': ['this', '/ðɪs/', 'pron.', '这（指上面的想法）'], 'notpossible': ['is not possible', '/ɪz nɒt ˈpɒsəbl/', 'phr.', '是不可能的'],
        'rightnow': ['right now', '/raɪt naʊ/', 'phr.', '眼下'], 'with': ['with', '/wɪð/', 'prep.', '随着，有了'], 'nations': ['nations and scientists', '/ˈneɪʃnz ənd ˈsaɪəntɪsts/', 'n.', '各国和科学家'],
        'cooperating': ['cooperating with one another', '/kəʊˈɒpəreɪtɪŋ wɪð wʌn əˈnʌðə/', 'phr.', '互相合作'], 'thereis': ['there is', '/ðeər ɪz/', 'phr.', '有（there be）'], 'hope': ['hope', '/həʊp/', 'n.', '希望'],
        'that2': ['that', '/ðæt/', 'conj.', '（引导同位语从句，说明 hope 的内容）'], 'technology': ['the necessary technology', '/ðə ˈnesəsəri tekˈnɒlədʒi/', 'n.', '必要的技术'],
        'developed': ['will be developed', '/wɪl bi dɪˈveləpt/', 'v.', '将被研制出来（被动）'], 'humans': ['Humans', '/ˈhjuːmənz/', 'n.', '人类'],
        'photographed': ['have photographed', '/həv ˈfəʊtəɡrɑːft/', 'v.', '已经拍摄过（现在完成时）'], 'galaxies': ['other galaxies', '/ˈʌðə ˈɡæləksiz/', 'n.', '其他星系'],
        'setfoot': ['set foot on the moon', '/set fʊt ɒn ðə muːn/', 'phr.', '踏上月球'], 'and': ['and', '/ænd/', 'conj.', '并且'], 'even': ['even', '/ˈiːvn/', 'adv.', '甚至'],
        'successfully': ['successfully', '/səkˈsesfəli/', 'adv.', '成功地'], 'landed': ['landed rovers on Mars', '/ˈlændɪd ˈrəʊvəz ɒn mɑːz/', 'phr.', '让火星车降落在火星上'],
        'it': ['It seems likely', '/ɪt siːmz ˈlaɪkli/', 'phr.', '看起来很可能'], 'that3': ['that', '/ðæt/', 'conj.', '（引导主语从句）'], 'oneday': ['one day', '/wʌn deɪ/', 'phr.', '有一天（将来）'],
        'we': ['we', '/wiː/', 'pron.', '我们（人类）'], 'reach': ['will reach', '/wɪl riːtʃ/', 'v.', '将到达'], 'stars': ['the stars', '/ðə stɑːz/', 'n.', '恒星']},
  noteOf=_n4,
  anat={},
  marks=[[], [['box', [16, 17]]], [['under', [35]]], [['box', [59, 60, 61]]], [['box', [63, 64]]], []],
  actors={'bal': ['astronauts', [18, 19], 'the astronauts'], 'chopin': ['faster', R(34, 36), 'much faster spacecraft'], 'folk': ['stars', [88, 89], 'the stars']},
  routes={'bal': {**{i: 'sleep during their journey' for i in R(18, 23)}, **{i: 'cooperating' for i in R(48, 51)}}, 'chopin': {**{i: 'much faster spacecraft' for i in R(34, 36)}},
          'folk': {**{i: 'we will reach the stars' for i in R(85, 89)}}})
