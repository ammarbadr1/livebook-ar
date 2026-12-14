"""Per-paragraph data, 七下 Unit 1 Section B 1b (Malee’s post: My Favourite Animal: The Elephant)."""
R = lambda a, b: list(range(a, b + 1))
P = {}
# 三个颜色槽沿用引擎的名字：chopin（金）= 大象；bal（蓝）= 马莉（I、my、we、us、Let’s）；folk（红）= 这一段的另一方：
#   第 1 段 泰国大象节的那一桌水果；第 2 段 别的动物（狗、鸡）和那根粗木头；第 3 段 水；第 4 段 森林（林边的树）
# 标记：方框 = 连接关系的词（because、different from、with、like、after、when、however、but、for）；下划线 = 形容词和关键词块
# 单元语法：because 引出原因；名词复数说一类动物；描写动物的形容词
def notes(rows):
    return {k: [t, ipa, pos, zh] for k, t, ipa, pos, zh in rows}
# ── 开头一句和第 1 段：马莉住在泰国；大象是她最喜欢的动物，因为强壮又聪明；好运的象征、国家的动物；3 月 13 日泰国大象日
n1 = [
    ('hi', 'Hi', '/haɪ/', 'interj.', '你好；嗨'), ('im', 'I’m', '/aɪm/', 'pron.', '我是（I am 的缩写）'), ('malee', 'Malee', '/mɑːˈliː/', 'n.', '马莉（人名）'),
    ('and', 'and', '/ənd/', 'conj.', '和；而且'), ('i', 'I', '/aɪ/', 'pron.', '我'), ('live', 'live', '/lɪv/', 'v.', '住；居住'), ('in', 'in', '/ɪn/', 'prep.', '在……里'),
    ('thailand', 'Thailand', '/ˈtaɪlænd/', 'n.', '泰国'), ('the', 'The', '/ði/', 'det.', '（the + 单数名词，泛指这一类）'), ('elephant', 'elephant', '/ˈelɪfənt/', 'n.', '大象'),
    ('is', 'is', '/ɪz/', 'v.', '是'), ('my', 'my', '/maɪ/', 'det.', '我的'), ('favourite', 'favourite', '/ˈfeɪvərɪt/', 'adj.', '最喜爱的'), ('animal', 'animal', '/ˈænɪml/', 'n.', '动物'),
    ('i2', 'I', '/aɪ/', 'pron.', '我'), ('love', 'love', '/lʌv/', 'v.', '喜爱'), ('elephants', 'elephants', '/ˈelɪfənts/', 'n.', '大象（复数）'), ('because', 'because', '/bɪˈkɒz/', 'conj.', '因为'),
    ('they', 'they', '/ðeɪ/', 'pron.', '它们（大象）'), ('are', 'are', '/ɑː/', 'v.', '是'), ('strong', 'strong', '/strɒŋ/', 'adj.', '强壮的；力气大的'), ('and2', 'and', '/ənd/', 'conj.', '和'),
    ('clever', 'clever', '/ˈklevə/', 'adj.', '聪明的'), ('they2', 'They', '/ðeɪ/', 'pron.', '它们（大象）'), ('are2', 'are', '/ɑː/', 'v.', '是'), ('also', 'also', '/ˈɔːlsəʊ/', 'adv.', '也'),
    ('a', 'a', '/ə/', 'det.', '一个'), ('symbol', 'symbol', '/ˈsɪmbl/', 'n.', '象征'), ('of', 'of', '/əv/', 'prep.', '……的'), ('good', 'good', '/ɡʊd/', 'adj.', '好的'),
    ('luck', 'luck', '/lʌk/', 'n.', '运气'), ('here', 'here', '/hɪə/', 'adv.', '在这里（在泰国）'), ('the2', 'The', '/ði/', 'det.', '（the + 单数名词，泛指这一类）'), ('elephant2', 'elephant', '/ˈelɪfənt/', 'n.', '大象'),
    ('is2', 'is', '/ɪz/', 'v.', '是'), ('our', 'our', '/ˈaʊə/', 'det.', '我们的'), ('national', 'national', '/ˈnæʃnəl/', 'adj.', '国家的'), ('animal2', 'animal', '/ˈænɪml/', 'n.', '动物'),
    ('on', 'On', '/ɒn/', 'prep.', '在（某一天）'), ('date', '13 March', '/ðə ˌθɜːˈtiːnθ əv mɑːtʃ/', 'n.', '3 月 13 日'), ('date2', '13 March', '/ðə ˌθɜːˈtiːnθ əv mɑːtʃ/', 'n.', '3 月 13 日'),
    ('we', 'we', '/wiː/', 'pron.', '我们（泰国人）'), ('celebrate', 'celebrate', '/ˈselɪbreɪt/', 'v.', '庆祝'), ('ted', 'Thai Elephant Day', '/ˌtaɪ ˈelɪfənt deɪ/', 'n.', '泰国大象日'),
]
k1 = [r[0] for r in n1]
k1 = k1[:43] + ['ted', 'ted', 'ted']
P['p1'] = dict(no=1, sent=[[0, 7], [8, 13], [14, 22], [23, 31], [32, 37], [38, 45]],
  chunks=[[0], [1, 2], [3, 4, 5], [6, 7], [8, 9], R(10, 13), R(14, 16), R(17, 19), R(20, 22), R(23, 25), R(26, 28), R(29, 31), [32, 33], R(34, 37), R(38, 40), [41, 42], R(43, 45)],
  refs={'bal': [[1], [2], [4], [11], [14], [35], [41]], 'chopin': [[9], [16], [18], [23], [33]], 'folk': [[43, 44, 45]]},
  note=notes(n1), noteOf={i: k for i, k in enumerate(k1)},
  anat={2: [
    {'id': 'i', 'parts': [['I', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '我（马莉）', 'gl': '主语', 'ps': [14]},
    {'id': 'love', 'parts': [['love', 'ink']], 'kind': 'trunk', 'g': '喜爱', 'gl': '谓语', 'ps': [15]},
    {'id': 'el', 'parts': [['elephants', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '大象', 'gl': '宾语（复数）', 'ps': [16]},
    {'id': 'bc', 'parts': [['because ', 'ink'], ['they', 'chopin'], [' are strong and clever.', 'ink']], 'kind': 'mod', 'head': 'love', 'ref': 'chopin',
     'q': 'Why? 为什么喜爱？', 'g': '因为它们强壮又聪明', 'gl': '原因状语从句（because 引导，回答 Why）', 'ps': R(17, 22)}]},
  marks=[[], [['under', [12]]], [['box', [17]], ['under', [20, 21, 22]]], [['under', [27, 28, 29, 30]]], [['under', [36, 37]]], [['under', [43, 44, 45]]]],
  actors={'bal': ['malee', [2], 'Malee'], 'chopin': ['elephants', [16], 'elephants'], 'folk': ['table', [43, 44, 45], 'Thai Elephant Day']},
  routes={'chopin': {20: 'strong and clever', 21: 'strong and clever', 22: 'strong and clever', 27: 'a symbol of good luck', 28: 'a symbol of good luck', 29: 'a symbol of good luck', 30: 'a symbol of good luck'},
          'folk': {43: 'Thai Elephant Day', 44: 'Thai Elephant Day', 45: 'Thai Elephant Day'}})
# ── 第 2 段：大象和别的动物看起来很不一样；巨大；大耳朵、长鼻子；能用鼻子拿起、搬走重的东西
n2 = [
    ('elephants', 'Elephants', '/ˈelɪfənts/', 'n.', '大象（复数）'), ('look', 'look', '/lʊk/', 'v.', '看起来'), ('very', 'very', '/ˈveri/', 'adv.', '非常'),
    ('different', 'different', '/ˈdɪfrənt/', 'adj.', '不同的'), ('from', 'from', '/frəm/', 'prep.', '（different from 和……不同）'), ('other', 'other', '/ˈʌðə/', 'adj.', '别的；其他的'),
    ('animals', 'animals', '/ˈænɪmlz/', 'n.', '动物（复数）'), ('they', 'They', '/ðeɪ/', 'pron.', '它们（大象）'), ('are', 'are', '/ɑː/', 'v.', '是'), ('huge', 'huge', '/hjuːdʒ/', 'adj.', '巨大的'),
    ('they2', 'They', '/ðeɪ/', 'pron.', '它们（大象）'), ('have', 'have', '/hæv/', 'v.', '有'), ('large', 'large', '/lɑːdʒ/', 'adj.', '大的'), ('ears', 'ears', '/ɪəz/', 'n.', '耳朵（复数）'),
    ('and', 'and', '/ənd/', 'conj.', '和'), ('long', 'long', '/lɒŋ/', 'adj.', '长的'), ('trunks', 'trunks', '/trʌŋks/', 'n.', '象鼻（复数）'), ('they3', 'They', '/ðeɪ/', 'pron.', '它们（大象）'),
    ('can', 'can', '/kæn/', 'v.', '能；会'), ('pick', 'pick', '/pɪk/', 'v.', '（pick up 拿起；举起）'), ('up', 'up', '/ʌp/', 'adv.', '（pick up 拿起；举起）'), ('and2', 'and', '/ənd/', 'conj.', '和；然后'),
    ('carry', 'carry', '/ˈkæri/', 'v.', '搬；拿着走'), ('heavy', 'heavy', '/ˈhevi/', 'adj.', '重的'), ('things', 'things', '/θɪŋz/', 'n.', '东西（复数）'), ('with', 'with', '/wɪð/', 'prep.', '用'),
    ('their', 'their', '/ðeə/', 'det.', '它们的'), ('trunks2', 'trunks', '/trʌŋks/', 'n.', '象鼻（复数）'),
]
P['p2'] = dict(no=2, sent=[[0, 6], [7, 9], [10, 16], [17, 27]],
  chunks=[[0, 1], [2, 3], [4, 5, 6], [7, 8, 9], [10, 11], [12, 13], [14, 15, 16], R(17, 20), [21, 22], [23, 24], [25, 26, 27]],
  refs={'chopin': [[0], [7], [10], [17], [26]], 'folk': [[5, 6], [23, 24]]},
  note=notes(n2), noteOf={i: r[0] for i, r in enumerate(n2)},
  anat={3: [
    {'id': 'they', 'parts': [['They', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '它们（大象）', 'gl': '主语', 'ps': [17]},
    {'id': 'can', 'parts': [['can ', 'ink'], ['pick up', 'ink'], [' and ', 'ink'], ['carry', 'ink']], 'kind': 'trunk', 'g': '能拿起，再搬走', 'gl': '谓语（两个动作）', 'ps': R(18, 22)},
    {'id': 'things', 'parts': [['heavy things', 'folk']], 'kind': 'trunk', 'ref': 'folk', 'g': '重的东西', 'gl': '两个动作共用的宾语', 'ps': [23, 24]},
    {'id': 'with', 'parts': [['with ', 'ink'], ['their trunks.', 'chopin']], 'kind': 'mod', 'head': 'can', 'ref': 'chopin', 'q': 'With what? 用什么？', 'g': '用它们的鼻子', 'gl': '方式状语（with 表示用什么）', 'ps': [25, 26, 27]}]},
  marks=[[['box', [3, 4]]], [['under', [9]]], [['under', [12, 13]], ['under', [15, 16]]], [['under', [19, 20]], ['under', [22]], ['box', [25]]]],
  actors={'chopin': ['elephants', [0], 'Elephants'], 'folk': ['others', [5, 6], 'other animals']},
  routes={'chopin': {9: 'huge', 12: 'large ears', 13: 'large ears', 15: 'long trunks', 16: 'long trunks', 19: 'pick up and carry', 20: 'pick up and carry', 21: 'pick up and carry', 22: 'pick up and carry'},
          'folk': {3: 'different from', 4: 'different from'}})
# ── 第 3 段：大象有些地方和我们一样；爱玩水；游泳好手；聪明，记得彼此、记得有吃有水的地方；善良，照顾不舒服的同伴；大象帮小象
n3 = [
    ('elephants', 'Elephants', '/ˈelɪfənts/', 'n.', '大象（复数）'), ('are', 'are', '/ɑː/', 'v.', '是'), ('like', 'like', '/laɪk/', 'prep.', '像'), ('us', 'us', '/ʌs/', 'pron.', '我们（人）'),
    ('in', 'in', '/ɪn/', 'prep.', '在（某些方面）'), ('some', 'some', '/sʌm/', 'det.', '一些'), ('ways', 'ways', '/weɪz/', 'n.', '方面（复数）'), ('they', 'They', '/ðeɪ/', 'pron.', '它们（大象）'),
    ('are2', 'are', '/ɑː/', 'v.', '是'), ('very', 'very', '/ˈveri/', 'adv.', '非常'), ('playful', 'playful', '/ˈpleɪfl/', 'adj.', '爱嬉戏的；爱玩的'), ('and', 'and', '/ənd/', 'conj.', '而且'),
    ('love', 'love', '/lʌv/', 'v.', '喜爱'), ('to', 'to', '/tə/', 'part.', '（不定式符号）'), ('play', 'play', '/pleɪ/', 'v.', '玩'), ('in2', 'in', '/ɪn/', 'prep.', '在……里'),
    ('the', 'the', '/ðə/', 'det.', '（特指）'), ('water', 'water', '/ˈwɔːtə/', 'n.', '水'), ('they2', 'They', '/ðeɪ/', 'pron.', '它们（大象）'), ('are3', 'are', '/ɑː/', 'v.', '是'),
    ('great', 'great', '/ɡreɪt/', 'adj.', '很棒的'), ('swimmers', 'swimmers', '/ˈswɪməz/', 'n.', '游泳者（复数）'), ('they3', 'They', '/ðeɪ/', 'pron.', '它们（大象）'), ('are4', 'are', '/ɑː/', 'v.', '是'),
    ('also', 'also', '/ˈɔːlsəʊ/', 'adv.', '也'), ('clever', 'clever', '/ˈklevə/', 'adj.', '聪明的'), ('for', 'For', '/fə/', 'prep.', '（for example 例如）'), ('example', 'example', '/ɪɡˈzɑːmpl/', 'n.', '（for example 例如）'),
    ('they4', 'they', '/ðeɪ/', 'pron.', '它们（大象）'), ('can', 'can', '/kæn/', 'v.', '能'), ('remember', 'remember', '/rɪˈmembə/', 'v.', '记得'), ('one', 'one', '/wʌn/', 'pron.', '（one another 互相）'),
    ('another', 'another', '/əˈnʌðə/', 'pron.', '（one another 互相）'), ('and2', 'and', '/ənd/', 'conj.', '和'), ('places', 'places', '/ˈpleɪsɪz/', 'n.', '地方（复数）'), ('with', 'with', '/wɪð/', 'prep.', '有；带有'),
    ('food', 'food', '/fuːd/', 'n.', '食物'), ('and3', 'and', '/ənd/', 'conj.', '和'), ('water2', 'water', '/ˈwɔːtə/', 'n.', '水'), ('after', 'after', '/ˈɑːftə/', 'prep.', '在……以后'),
    ('many', 'many', '/ˈmeni/', 'det.', '许多'), ('years', 'years', '/jɪəz/', 'n.', '年（复数）'), ('elephants2', 'Elephants', '/ˈelɪfənts/', 'n.', '大象（复数）'), ('are5', 'are', '/ɑː/', 'v.', '是'),
    ('very2', 'very', '/ˈveri/', 'adv.', '非常'), ('kind', 'kind', '/kaɪnd/', 'adj.', '善良的；友好的'), ('too', 'too', '/tuː/', 'adv.', '也'), ('they5', 'They', '/ðeɪ/', 'pron.', '它们（大象）'),
    ('look', 'look', '/lʊk/', 'v.', '（look after 照顾）'), ('after2', 'after', '/ˈɑːftə/', 'prep.', '（look after 照顾）'), ('other', 'other', '/ˈʌðə/', 'adj.', '别的；其他的'), ('elephants3', 'elephants', '/ˈelɪfənts/', 'n.', '大象（复数）'),
    ('when', 'when', '/wen/', 'conj.', '当……的时候'), ('they6', 'they', '/ðeɪ/', 'pron.', '它们（不舒服的那些大象）'), ('dont', 'don’t', '/dəʊnt/', 'v.', '不（do not 的缩写）'), ('feel', 'feel', '/fiːl/', 'v.', '感觉'),
    ('well', 'well', '/wel/', 'adj.', '身体好的'), ('the2', 'The', '/ðə/', 'det.', '（特指）'), ('big', 'big', '/bɪɡ/', 'adj.', '大的'), ('elephants4', 'elephants', '/ˈelɪfənts/', 'n.', '大象（复数）'),
    ('also2', 'also', '/ˈɔːlsəʊ/', 'adv.', '也；还'), ('help', 'help', '/help/', 'v.', '帮助'), ('the3', 'the', '/ðə/', 'det.', '（特指）'), ('baby', 'baby', '/ˈbeɪbi/', 'n.', '小的；幼小的（baby 作定语）'),
    ('ones', 'ones', '/wʌnz/', 'pron.', '（代替前面的 elephants）'),
]
P['p3'] = dict(no=3, sent=[[0, 6], [7, 17], [18, 21], [22, 25], [26, 41], [42, 46], [47, 56], [57, 64]],
  chunks=[[0, 1, 2, 3], [4, 5, 6], [7, 8, 9, 10], [11, 12, 13, 14], [15, 16, 17], R(18, 21), R(22, 25), [26, 27], [28, 29, 30], [31, 32], [33, 34], R(35, 38), [39, 40, 41], R(42, 46), [47, 48, 49], [50, 51], R(52, 56), [57, 58, 59], [60, 61], [62, 63, 64]],
  refs={'chopin': [[0], [7], [18], [22], [28], [42], [47], [57, 58, 59]], 'bal': [[3]], 'folk': [[17], [38]]},
  note=notes(n3), noteOf={i: r[0] for i, r in enumerate(n3)},
  anat={4: [
    {'id': 'they', 'parts': [['they', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '它们（大象）', 'gl': '主语', 'ps': [28]},
    {'id': 'rem', 'parts': [['can remember', 'ink']], 'kind': 'trunk', 'g': '能记得', 'gl': '谓语', 'ps': [29, 30]},
    {'id': 'oa', 'parts': [['one another', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '彼此', 'gl': '宾语（一）', 'ps': [31, 32]},
    {'id': 'pl', 'parts': [['and ', 'ink'], ['places', 'folk']], 'kind': 'trunk', 'ref': 'folk', 'g': '和地方', 'gl': '宾语（二）', 'ps': [33, 34]},
    {'id': 'wf', 'parts': [['with food and water', 'folk']], 'kind': 'mod', 'head': 'pl', 'ref': 'folk', 'q': 'What places? 什么样的地方？', 'g': '有食物和水的', 'gl': '定语（什么样的地方）', 'ps': R(35, 38)},
    {'id': 'af', 'parts': [['after many years.', 'ink']], 'kind': 'mod', 'head': 'rem', 'q': 'When? 什么时候还记得？', 'g': '很多年以后', 'gl': '时间状语', 'ps': [39, 40, 41]},
    {'id': 'fe', 'parts': [['For example,', 'ink']], 'kind': 'next', 'q': 'Why say this? 为什么说这句？', 'g': '例如（举例说明大象聪明）', 'gl': '插入语', 'ps': [26, 27]}]},
  marks=[[['box', [2]]], [['under', [10]]], [['under', [20, 21]]], [], [['under', [31, 32]], ['box', [39]]], [['under', [45]]], [['under', [48, 49]], ['box', [52]]], [['under', [62, 63, 64]]]],
  actors={'chopin': ['elephants', [0], 'Elephants'], 'bal': ['malee', [3], 'us'], 'folk': ['water', [17], 'water']},
  routes={'chopin': {10: 'playful', 20: 'great swimmers', 21: 'great swimmers', 31: 'one another', 32: 'one another', 48: 'look after', 49: 'look after'},
          'bal': {2: 'like us', 3: 'like us'}})
# ── 第 4 段：大象是泰国生活和文化的重要部分；可是它们处境危险：森林被砍、为了象牙被杀；保护森林、不买象牙制品；每一头大象都要紧
n4 = [
    ('elephants', 'Elephants', '/ˈelɪfənts/', 'n.', '大象（复数）'), ('are', 'are', '/ɑː/', 'v.', '是'), ('an', 'an', '/ən/', 'det.', '一个'), ('important', 'important', '/ɪmˈpɔːtnt/', 'adj.', '重要的'),
    ('part', 'part', '/pɑːt/', 'n.', '部分'), ('of', 'of', '/əv/', 'prep.', '……的'), ('thai', 'Thai', '/taɪ/', 'adj.', '泰国的'), ('life', 'life', '/laɪf/', 'n.', '生活'),
    ('and', 'and', '/ənd/', 'conj.', '和'), ('culture', 'culture', '/ˈkʌltʃə/', 'n.', '文化'), ('however', 'However', '/haʊˈevə/', 'adv.', '然而；不过'), ('they', 'they', '/ðeɪ/', 'pron.', '它们（大象）'),
    ('are2', 'are', '/ɑː/', 'v.', '是；处于'), ('in', 'in', '/ɪn/', 'prep.', '（in danger 处于危险之中）'), ('danger', 'danger', '/ˈdeɪndʒə/', 'n.', '危险'), ('they2', 'They', '/ðeɪ/', 'pron.', '它们（大象）'),
    ('live', 'live', '/lɪv/', 'v.', '生活；居住'), ('in2', 'in', '/ɪn/', 'prep.', '在……里'), ('forests', 'forests', '/ˈfɒrɪsts/', 'n.', '森林（复数）'), ('but', 'but', '/bət/', 'conj.', '但是'),
    ('people', 'people', '/ˈpiːpl/', 'n.', '人们'), ('cut', 'cut', '/kʌt/', 'v.', '（cut down 砍倒；砍伐）'), ('down', 'down', '/daʊn/', 'adv.', '（cut down 砍倒；砍伐）'), ('too', 'too', '/tuː/', 'adv.', '太'),
    ('many', 'many', '/ˈmeni/', 'det.', '多'), ('trees', 'trees', '/triːz/', 'n.', '树（复数）'), ('people2', 'People', '/ˈpiːpl/', 'n.', '人们'), ('also', 'also', '/ˈɔːlsəʊ/', 'adv.', '还；也'),
    ('kill', 'kill', '/kɪl/', 'v.', '杀死'), ('elephants2', 'elephants', '/ˈelɪfənts/', 'n.', '大象（复数）'), ('for', 'for', '/fə/', 'prep.', '为了（得到）'), ('their', 'their', '/ðeə/', 'det.', '它们的'),
    ('ivory', 'ivory', '/ˈaɪvəri/', 'n.', '象牙'), ('lets', 'Let’s', '/lets/', 'v.', '让我们（Let us 的缩写）'), ('save', 'save', '/seɪv/', 'v.', '救；保护'), ('the', 'the', '/ðə/', 'det.', '（特指）'),
    ('forests2', 'forests', '/ˈfɒrɪsts/', 'n.', '森林（复数）'), ('and2', 'and', '/ənd/', 'conj.', '和'), ('not', 'not', '/nɒt/', 'adv.', '不'), ('buy', 'buy', '/baɪ/', 'v.', '买'),
    ('things', 'things', '/θɪŋz/', 'n.', '东西（复数）'), ('made', 'made', '/meɪd/', 'v.', '（made of 由……制成的）'), ('of2', 'of', '/əv/', 'prep.', '（made of 由……制成的）'), ('ivory2', 'ivory', '/ˈaɪvəri/', 'n.', '象牙'),
    ('every', 'Every', '/ˈevri/', 'det.', '每一个'), ('elephant', 'elephant', '/ˈelɪfənt/', 'n.', '大象'), ('counts', 'counts', '/kaʊnts/', 'v.', '重要；要紧'),
]
P['p4'] = dict(no=4, sent=[[0, 9], [10, 14], [15, 25], [26, 32], [33, 43], [44, 46]],
  chunks=[[0, 1], [2, 3, 4], R(5, 9), [10], [11, 12], [13, 14], [15, 16], [17, 18], [19, 20], [21, 22], [23, 24, 25], [26, 27, 28], [29], [30, 31, 32], [33, 34], [35, 36], [37, 38, 39], R(40, 43), [44, 45, 46]],
  refs={'chopin': [[0], [11], [15], [29], [44, 45]], 'folk': [[18], [25], [36]], 'bal': [[33]]},
  note=notes(n4), noteOf={i: r[0] for i, r in enumerate(n4)},
  anat={},
  marks=[[['under', [3, 4]]], [['box', [10]], ['under', [13, 14]]], [['box', [19]], ['under', [21, 22]], ['under', [23, 24]]], [['under', [28]], ['box', [30]]], [['under', [38, 39]], ['under', [41, 42]]], [['under', [44, 45, 46]]]],
  actors={'chopin': ['elephants', [0], 'Elephants'], 'folk': ['forests', [18], 'forests'], 'bal': ['malee', [33], 'Let’s']},
  routes={'chopin': {13: 'in danger', 14: 'in danger', 44: 'Every elephant counts', 45: 'Every elephant counts', 46: 'Every elephant counts'},
          'folk': {21: 'cut down', 22: 'cut down', 23: 'too many', 24: 'too many'}})
