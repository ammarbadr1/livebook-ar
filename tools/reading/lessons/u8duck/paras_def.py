"""Per-paragraph data, 七下 Unit 8 Section B 1b (The Ugly Duckling, adapted from Hans Christian Andersen)."""
def expand(m):
    out = {}
    for k, v in m.items():
        idx = list(range(v[0], v[1] + 1)) if isinstance(v, tuple) else v
        for i in idx: out[i] = k
    return out
R = lambda a, b: list(range(a, b + 1))
P = {}
# 三个颜色槽沿用引擎的名字：bal（蓝）= 丑小鸭本人；folk（红）= 说他不像、不要他的那些（五只小鸭、别的鸟、猫和母鸡）；chopin（金）= 说他是“我们”一样的（鸭妈妈、天鹅）
# 标记：方框 = 连接对照、结果、原因的词（but、so、because）；下划线 = look like 这条线和关键短语
# 单元语法：叙述是一般过去时，引号里是一般现在时（词卡里写清）
N = {
    'once': ['Once', '/wʌns/', 'adv.', '从前；曾经'], 'upon': ['upon', '/əˈpɒn/', 'prep.', '在……（once upon a time 从前）'], 'a': ['a', '/ə/', 'det.', '一（个、只）'], 'time': ['time', '/taɪm/', 'n.', '时候'],
    'there': ['there', '/ðeə/', 'pron.', '（存在句的引导词）'], 'was': ['was', '/wəz/', 'v.', '是；有（be 的过去式）'], 'mother': ['mother', '/ˈmʌðə/', 'n.', '母亲'], 'duck': ['duck', '/dʌk/', 'n.', '鸭子'],
    'she': ['She', '/ʃiː/', 'pron.', '她（鸭妈妈）'], 'had': ['had', '/hæd/', 'v.', '有（have 的过去式）'], 'six': ['six', '/sɪks/', 'num.', '六'], 'little': ['little', '/ˈlɪtl/', 'adj.', '小的'],
    'ducklings': ['ducklings', '/ˈdʌklɪŋz/', 'n.', '小鸭子（复数）'], 'five': ['Five', '/faɪv/', 'num.', '五（只）'], 'of': ['of', '/əv/', 'prep.', '……之中的'], 'the': ['the', '/ðə/', 'det.', '这；那（特指）'],
    'were': ['were', '/wə/', 'v.', '是（be 的过去式）'], 'small': ['small', '/smɔːl/', 'adj.', '小的'], 'and': ['and', '/ənd/', 'conj.', '和；又'], 'yellow': ['yellow', '/ˈjeləʊ/', 'adj.', '黄色的'],
    'but': ['but', '/bʌt/', 'conj.', '但是'], 'last': ['last', '/lɑːst/', 'adj.', '最后的'], 'duckling': ['duckling', '/ˈdʌklɪŋ/', 'n.', '小鸭子'], 'big': ['big', '/bɪɡ/', 'adj.', '大的'],
    'grey': ['grey', '/ɡreɪ/', 'adj.', '灰色的'], 'he': ['He', '/hiː/', 'pron.', '他（丑小鸭）'], 'doesnt': ['doesn’t', '/ˈdʌznt/', 'aux.', '不（does not 的缩写）'], 'look': ['look', '/lʊk/', 'v.', '看起来'],
    'like': ['like', '/laɪk/', 'prep.', '像'], 'us': ['us', '/ʌs/', 'pron.', '我们（宾格）'], 'what': ['What', '/wɒt/', 'det.', '多么（感叹）'], 'an': ['an', '/ən/', 'det.', '一（只）'],
    'ugly': ['ugly', '/ˈʌɡli/', 'adj.', '丑的'], 'other': ['other', '/ˈʌðə/', 'adj.', '其他的'], 'said': ['said', '/sed/', 'v.', '说（say 的过去式）'], 'thats': ['That’s', '/ðæts/', 'pron.', '那是（that is 的缩写）'],
    'not': ['not', '/nɒt/', 'adv.', '不'], 'nice': ['nice', '/naɪs/', 'adj.', '友好的；好的'], 'motherduck': ['Mother Duck', '/ˈmʌðə dʌk/', 'n.', '鸭妈妈'], 'hes': ['He’s', '/hiːz/', 'pron.', '他是（he is 的缩写）'],
    'still': ['still', '/stɪl/', 'adv.', '仍然；还是'],
}
def notes(keys):
    return {k: N[k] for k in keys}
# ── 第 1 段：鸭妈妈和六只小鸭；最后那只又大又灰；“他不像我们”；鸭妈妈：“他还是和我们一样的鸭子”
k1 = ['once', 'upon', 'a', 'time', 'there', 'was', 'a', 'mother', 'duck', 'she', 'had', 'six', 'little', 'ducklings', 'five', 'of', 'the', 'ducklings', 'were', 'small', 'and', 'yellow', 'but', 'the', 'last', 'duckling', 'was', 'big', 'and', 'grey',
      'he', 'doesnt', 'look', 'like', 'us', 'what', 'an', 'ugly', 'duckling', 'the', 'other', 'ducklings', 'said', 'thats', 'not', 'nice', 'said', 'motherduck', 'motherduck', 'hes', 'still', 'a', 'duck', 'like', 'us2']
N['us2'] = ['us', '/ʌs/', 'pron.', '我们（鸭子）']
P['p1'] = dict(no=1, sent=[[0, 8], [9, 13], [14, 29], [30, 34], [35, 42], [43, 48], [49, 54]],
  chunks=[R(0, 3), [4, 5], R(6, 8), [9, 10], R(11, 13), R(14, 17), R(18, 21), R(22, 25), R(26, 29), R(30, 34), R(35, 38), R(39, 42), R(43, 45), R(46, 48), R(49, 52), [53, 54]],
  refs={'bal': [R(23, 25), [30], R(36, 38), [49]], 'folk': [R(14, 17), [34], R(39, 41)], 'chopin': [R(6, 8), [9], [47, 48]]},
  note=notes(dict.fromkeys(k1)), noteOf={i: k for i, k in enumerate(k1)},
  anat={2: [
    {'id': 'five', 'parts': [['Five', 'folk']], 'kind': 'trunk', 'ref': 'folk', 'g': '五只', 'gl': '主语', 'ps': [14]},
    {'id': 'of', 'parts': [['of the ducklings', 'folk']], 'kind': 'mod', 'head': 'five', 'ref': 'folk', 'q': 'Five of what? 哪些里面的五只？', 'g': '小鸭们当中的', 'gl': '定语（介词短语，说明是哪些里的五只）', 'ps': R(15, 17)},
    {'id': 'were', 'parts': [['were', 'ink']], 'kind': 'trunk', 'g': '是', 'gl': '系动词', 'ps': [18]},
    {'id': 'sy', 'parts': [['small and yellow,', 'folk']], 'kind': 'trunk', 'ref': 'folk', 'g': '又小又黄', 'gl': '表语', 'ps': R(19, 21)},
    {'id': 'but', 'parts': [['but ', 'ink'], ['the last duckling was big and grey.', 'bal']], 'kind': 'next', 'ref': 'bal', 'q': 'And the last one? 最后那只呢？', 'g': '但是最后那只小鸭又大又灰', 'gl': '并列分句（but 引出对照的另一半）', 'ps': R(22, 29)}]},
  marks=[[], [], [['box', [22]]], [['under', R(31, 33)]], [], [], [['under', [53]]]],
  actors={'bal': ['duck', R(23, 25), 'the last duckling'], 'chopin': ['mother', R(6, 8), 'a mother duck'], 'folk': ['five', R(14, 17), 'Five of the ducklings']},
  routes={'folk': {19: 'small and yellow', 20: 'small and yellow', 21: 'small and yellow', 31: 'doesn’t look like us', 32: 'doesn’t look like us', 33: 'doesn’t look like us', 34: 'doesn’t look like us'},
          'bal': {27: 'big and grey', 28: 'big and grey', 29: 'big and grey'},
          'chopin': {50: 'still a duck like us', 51: 'still a duck like us', 52: 'still a duck like us', 53: 'still a duck like us', 54: 'still a duck like us'}})
# ── 第 2 段：在河里一样会游；还是被笑、被赶走；难过，所以去找新家；别的鸟也嫌他丑，不让他住
N.update({
    'at': ['At', '/ət/', 'prep.', '在'], 'river': ['river', '/ˈrɪvə/', 'n.', '河'], 'swam': ['swam', '/swæm/', 'v.', '游泳（swim 的过去式）'], 'well': ['well', '/wel/', 'adv.', '好地'],
    'just': ['just', '/dʒʌst/', 'adv.', '正好；完全'], 'all': ['all', '/ɔːl/', 'det.', '所有的'], 'laughed': ['laughed', '/lɑːft/', 'v.', '笑（laugh 的过去式）'], 'at2': ['at', '/ət/', 'prep.', '（laugh at 嘲笑）'],
    'him': ['him', '/hɪm/', 'pron.', '他（宾格）'], 'told': ['told', '/təʊld/', 'v.', '告诉；叫（tell 的过去式）'], 'to': ['to', '/tə/', 'part.', '（不定式符号）'], 'go': ['go', '/ɡəʊ/', 'v.', '走；离开'],
    'away': ['away', '/əˈweɪ/', 'adv.', '离开；走开'], 'it': ['It', '/ɪt/', 'pron.', '这（指被嘲笑、被赶走这件事）'], 'made': ['made', '/meɪd/', 'v.', '使（make 的过去式）'], 'poor': ['poor', '/pɔː/', 'adj.', '可怜的'],
    'very': ['very', '/ˈveri/', 'adv.', '非常'], 'sad': ['sad', '/sæd/', 'adj.', '难过的'], 'so': ['so', '/səʊ/', 'conj.', '所以'], 'decided': ['decided', '/dɪˈsaɪdɪd/', 'v.', '决定（decide 的过去式）'],
    'search': ['search', '/sɜːtʃ/', 'v.', '寻找（search for）'], 'for': ['for', '/fə/', 'prep.', '（search for 寻找）'], 'new': ['new', '/njuː/', 'adj.', '新的'], 'home': ['home', '/həʊm/', 'n.', '家'],
    'met': ['met', '/met/', 'v.', '遇见（meet 的过去式）'], 'many': ['many', '/ˈmeni/', 'det.', '许多'], 'birds': ['birds', '/bɜːdz/', 'n.', '鸟（复数）'], 'them': ['them', '/ðəm/', 'pron.', '他们（宾格，指那些鸟）'],
    'thought': ['thought', '/θɔːt/', 'v.', '认为（think 的过去式）'], 'that': ['that', '/ðət/', 'conj.', '（引出宾语从句）'], 'too': ['too', '/tuː/', 'adv.', '也'], 'they': ['They', '/ðeɪ/', 'pron.', '他们（那些鸟）'],
    'did': ['did', '/dɪd/', 'aux.', '（助动词，构成一般过去时的否定）'], 'want': ['want', '/wɒnt/', 'v.', '想要'], 'live': ['live', '/lɪv/', 'v.', '生活；居住'], 'with': ['with', '/wɪð/', 'prep.', '和……一起'],
    'he2': ['he', '/hiː/', 'pron.', '他（丑小鸭）'], 'but2': ['But', '/bʌt/', 'conj.', '但是'], 'them2': ['them', '/ðəm/', 'pron.', '他们（那些鸟自己）'], 'thecap': ['the', '/ðə/', 'det.', '这；那（特指）'],
})
k2 = ['at', 'the', 'river', 'the', 'ugly', 'duckling', 'swam', 'well', 'just', 'like', 'all', 'the', 'other', 'ducklings', 'but2', 'the', 'other', 'ducklings', 'still', 'laughed', 'at2', 'him', 'and', 'told', 'him', 'to', 'go', 'away',
      'it', 'made', 'the', 'poor', 'duckling', 'very', 'sad', 'so', 'he2', 'decided', 'to', 'search', 'for', 'a', 'new', 'home', 'he', 'met', 'many', 'other', 'birds', 'but', 'all', 'of', 'them', 'thought', 'that', 'he2', 'was', 'ugly', 'too',
      'they', 'did', 'not', 'want', 'him', 'to', 'live', 'with', 'them2']
N['still'] = ['still', '/stɪl/', 'adv.', '仍然；还是']
P['p2'] = dict(no=2, sent=[[0, 13], [14, 27], [28, 43], [44, 58], [59, 67]],
  chunks=[R(0, 2), R(3, 5), [6, 7], R(8, 13), R(14, 17), R(18, 21), R(22, 27), [28, 29], R(30, 32), [33, 34], R(35, 37), R(38, 43), R(44, 48), R(49, 52), R(53, 58), R(59, 63), R(64, 67)],
  refs={'bal': [R(3, 5), [21], [24], R(30, 32), [36], [44], [55], [63]], 'folk': [R(10, 13), R(15, 17), R(46, 48), R(50, 52), [59], [67]]},
  note=notes(dict.fromkeys(k2)), noteOf={i: k for i, k in enumerate(k2)},
  anat={2: [
    {'id': 'it', 'parts': [['It', 'ink']], 'kind': 'trunk', 'g': '这件事（被笑、被赶走）', 'gl': '主语', 'ps': [28]},
    {'id': 'made', 'parts': [['made', 'ink']], 'kind': 'trunk', 'g': '使', 'gl': '谓语', 'ps': [29]},
    {'id': 'pd', 'parts': [['the poor duckling', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '这只可怜的小鸭', 'gl': '宾语', 'ps': R(30, 32)},
    {'id': 'sad', 'parts': [['very sad,', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '非常难过', 'gl': '宾语补足语（make + 宾语 + 形容词）', 'ps': [33, 34]},
    {'id': 'so', 'parts': [['so ', 'ink'], ['he', 'bal'], [' decided', 'ink']], 'kind': 'next', 'ref': 'bal', 'q': 'So what did he do? 结果他怎么做？', 'g': '所以他决定……', 'gl': '并列分句（so 引出结果）', 'ps': R(35, 37)},
    {'id': 'srch', 'parts': [['to search for a new home.', 'bal']], 'kind': 'mod', 'head': 'so', 'ref': 'bal', 'q': 'Decided what? 决定做什么？', 'g': '去找一个新家', 'gl': '宾语（decide to do 决定做某事）', 'ps': R(38, 43)}]},
  marks=[[['under', [8, 9]]], [['under', [19, 20]], ['under', R(25, 27)]], [['box', [35]], ['under', R(39, 43)]], [['box', [49]]], []],
  actors={'bal': ['duck', R(3, 5), 'the ugly duckling'], 'folk': ['others', R(15, 17), 'the other ducklings']},
  routes={'bal': {6: 'swam well', 7: 'swam well', 39: 'search for a new home', 40: 'search for a new home', 41: 'search for a new home', 42: 'search for a new home', 43: 'search for a new home'},
          'folk': {19: 'laughed at him', 20: 'laughed at him', 21: 'laughed at him', 25: 'to go away', 26: 'to go away', 27: 'to go away', 57: 'ugly too', 58: 'ugly too'}})
# ── 第 3 段：猫和母鸡；“我可以和你们住吗？”；它们说不行：他不会打呼噜，也不会下蛋
N.update({
    'one': ['One', '/wʌn/', 'det.', '某一（one day 有一天）'], 'day': ['day', '/deɪ/', 'n.', '天'], 'cat': ['cat', '/kæt/', 'n.', '猫'], 'hen': ['hen', '/hen/', 'n.', '母鸡'],
    'may': ['May', '/meɪ/', 'v.', '可以（请求许可）'], 'i': ['I', '/aɪ/', 'pron.', '我'], 'stay': ['stay', '/steɪ/', 'v.', '待；住下'], 'you': ['you', '/juː/', 'pron.', '你们'],
    'he3': ['he', '/hiː/', 'pron.', '他（丑小鸭）'], 'asked': ['asked', '/ɑːskt/', 'v.', '问（ask 的过去式）'], 'hopefully': ['hopefully', '/ˈhəʊpfəli/', 'adv.', '满怀希望地'],
    'two': ['two', '/tuː/', 'num.', '两（只）'], 'animals': ['animals', '/ˈænɪmlz/', 'n.', '动物（复数）'], 'no': ['no', '/nəʊ/', 'n.', '不（said no 拒绝）'], 'they3': ['They', '/ðeɪ/', 'pron.', '它们（猫和母鸡）'],
    'like3': ['like', '/laɪk/', 'v.', '喜欢'], 'because': ['because', '/bɪˈkɒz/', 'conj.', '因为'], 'could': ['could', '/kʊd/', 'v.', '能（can 的过去式）'], 'purr': ['purr', '/pɜː/', 'v.', '（猫）打呼噜'],
    'or': ['or', '/ɔː/', 'conj.', '或；也不（用在否定句里）'], 'lay': ['lay', '/leɪ/', 'v.', '下（蛋）'], 'eggs': ['eggs', '/eɡz/', 'n.', '蛋（复数）'], 'said3': ['said', '/sed/', 'v.', '说（say 的过去式）'],
})
k3 = ['one', 'day', 'the', 'duckling', 'met', 'a', 'cat', 'and', 'a', 'hen', 'may', 'i', 'stay', 'with', 'you', 'he3', 'asked', 'hopefully', 'but2', 'the', 'two', 'animals', 'said3', 'no',
      'they3', 'did', 'not', 'like3', 'him', 'because', 'he3', 'could', 'not', 'purr', 'or', 'lay', 'eggs']
P['p3'] = dict(no=3, sent=[[0, 9], [10, 17], [18, 23], [24, 36]],
  chunks=[[0, 1], R(2, 4), R(5, 9), R(10, 14), R(15, 17), R(18, 21), [22, 23], R(24, 28), R(29, 33), R(34, 36)],
  refs={'bal': [[2, 3], [11], [15], [28], [30]], 'folk': [[5, 6], [8, 9], [14], R(19, 21), [24]]},
  note=notes(dict.fromkeys(k3)), noteOf={i: k for i, k in enumerate(k3)},
  anat={},
  marks=[[], [['under', [12, 13, 14]]], [], [['box', [29]], ['under', [33]], ['under', [35, 36]]]],
  actors={'bal': ['duck', [2, 3], 'the duckling'], 'folk': ['two', [5, 6, 7, 8, 9], 'a cat and a hen']},
  routes={'folk': {5: 'a cat and a hen', 6: 'a cat and a hen', 7: 'a cat and a hen', 8: 'a cat and a hen', 9: 'a cat and a hen', 33: 'purr or lay eggs', 34: 'purr or lay eggs', 35: 'purr or lay eggs', 36: 'purr or lay eggs'},
          'bal': {12: 'stay with you', 13: 'stay with you', 14: 'stay with you'}})
# ── 第 4 段：湖；三只长脖子、白羽毛的天鹅；“我真希望像你们”；“你确实像我们！看看水里！”；低头一看，他自己也是一只美丽的白天鹅
N.update({
    'some': ['Some', '/sʌm/', 'det.', '几（个）；一些'], 'days': ['days', '/deɪz/', 'n.', '天（复数）'], 'later': ['later', '/ˈleɪtə/', 'adv.', '……以后'], 'came': ['came', '/keɪm/', 'v.', '来（come 的过去式）'],
    'to4': ['to', '/tə/', 'prep.', '到'], 'lake': ['lake', '/leɪk/', 'n.', '湖'], 'there4': ['There', '/ðeə/', 'adv.', '在那里'], 'saw': ['saw', '/sɔː/', 'v.', '看见（see 的过去式）'],
    'three': ['three', '/θriː/', 'num.', '三（只）'], 'beautiful': ['beautiful', '/ˈbjuːtɪfl/', 'adj.', '美丽的'], 'swans': ['swans', '/swɒnz/', 'n.', '天鹅（复数）'], 'with4': ['with', '/wɪð/', 'prep.', '有；带着'],
    'long': ['long', '/lɒŋ/', 'adj.', '长的'], 'necks': ['necks', '/neks/', 'n.', '脖子（复数）'], 'white': ['white', '/waɪt/', 'adj.', '白色的'], 'feathers': ['feathers', '/ˈfeðəz/', 'n.', '羽毛（复数）'],
    'i4': ['I', '/aɪ/', 'pron.', '我（丑小鸭）'], 'wish': ['wish', '/wɪʃ/', 'v.', '希望；但愿（一般现在时）'], 'looked': ['looked', '/lʊkt/', 'v.', '看起来（wish 后面用过去式）'], 'you4': ['you', '/juː/', 'pron.', '你们（天鹅）'],
    'cried': ['cried', '/kraɪd/', 'v.', '喊；叫（cry 的过去式）'], 'my': ['My', '/maɪ/', 'det.', '我的'], 'friend': ['friend', '/frend/', 'n.', '朋友'], 'you5': ['you', '/juː/', 'pron.', '你（丑小鸭）'],
    'do': ['do', '/duː/', 'aux.', '确实（加强语气）'], 'look4': ['look', '/lʊk/', 'v.', '看起来'], 'us4': ['us', '/ʌs/', 'pron.', '我们（天鹅）'], 'lookimp': ['Look', '/lʊk/', 'v.', '看（祈使句）'],
    'in': ['in', '/ɪn/', 'prep.', '在……里'], 'water': ['water', '/ˈwɔːtə/', 'n.', '水'], 'one4': ['one', '/wʌn/', 'pron.', '一只'], 'looked2': ['looked', '/lʊkt/', 'v.', '看（look 的过去式）'],
    'down': ['down', '/daʊn/', 'adv.', '向下'], 'his': ['his', '/hɪz/', 'det.', '他的'], 'surprise': ['surprise', '/səˈpraɪz/', 'n.', '惊讶（to his surprise 让他吃惊的是）'], 'swan': ['swan', '/swɒn/', 'n.', '天鹅'],
    'he4': ['he', '/hiː/', 'pron.', '他（丑小鸭）'], 'thecap4': ['The', '/ðə/', 'det.', '这；那（特指）'], 'to5': ['to', '/tə/', 'prep.', '（to his surprise 让他吃惊的是）'], 'said4': ['said', '/sed/', 'v.', '说（say 的过去式）'],
})
k4 = ['some', 'days', 'later', 'the', 'ugly', 'duckling', 'came', 'to4', 'a', 'lake', 'there4', 'he4', 'saw', 'three', 'beautiful', 'swans', 'with4', 'long', 'necks', 'and', 'white', 'feathers',
      'i4', 'wish', 'i4', 'looked', 'like', 'you4', 'he4', 'cried', 'my', 'friend', 'you5', 'do', 'look4', 'like', 'us4', 'lookimp', 'in', 'the', 'water', 'one4', 'of', 'the', 'swans', 'said4',
      'thecap4', 'duckling', 'looked2', 'down', 'and', 'to5', 'his', 'surprise', 'he4', 'saw', 'that', 'he4', 'was', 'a', 'beautiful', 'white', 'swan', 'too']
P['p4'] = dict(no=4, sent=[[0, 9], [10, 21], [22, 29], [30, 36], [37, 45], [46, 63]],
  chunks=[R(0, 2), R(3, 5), R(6, 9), R(10, 12), R(13, 15), R(16, 21), R(22, 27), [28, 29], R(30, 31), R(32, 36), R(37, 40), R(41, 45), R(46, 49), R(50, 53), R(54, 56), R(57, 63)],
  refs={'bal': [R(3, 5), [11], [22], [24], [28], [31], [32], R(46, 47), [52], [54], [57]], 'chopin': [R(13, 15), [27], [36], R(41, 44)]},
  note=notes(dict.fromkeys(k4)), noteOf={i: k for i, k in enumerate(k4)},
  anat={5: [
    {'id': 'duck', 'parts': [['The duckling', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '小鸭', 'gl': '主语', 'ps': [46, 47]},
    {'id': 'down', 'parts': [['looked down,', 'ink']], 'kind': 'trunk', 'g': '往下看', 'gl': '谓语', 'ps': [48, 49]},
    {'id': 'and', 'parts': [['and', 'ink']], 'kind': 'trunk', 'g': '然后', 'gl': '连词', 'ps': [50]},
    {'id': 'surp', 'parts': [['to his surprise,', 'ink']], 'kind': 'next', 'q': 'How did he feel? 他什么感觉？', 'g': '让他吃惊的是', 'gl': '插入语（说出他的感受）', 'ps': R(51, 53)},
    {'id': 'he', 'parts': [['he', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '他', 'gl': '主语', 'ps': [54]},
    {'id': 'saw', 'parts': [['saw', 'ink']], 'kind': 'trunk', 'g': '看见', 'gl': '谓语（see 的过去式）', 'ps': [55]},
    {'id': 'that', 'parts': [['that ', 'ink'], ['he was a beautiful white swan too!', 'bal']], 'kind': 'mod', 'head': 'saw', 'ref': 'bal', 'q': 'Saw what? 看见了什么？', 'g': '他自己也是一只美丽的白天鹅', 'gl': '宾语从句（that 引导，作 saw 的宾语）', 'ps': R(56, 63)}]},
  marks=[[], [['under', R(17, 21)]], [['under', [25, 26]]], [['under', R(34, 35)]], [['under', R(37, 40)]], [['under', [48, 49]]]],
  actors={'bal': ['duck', R(3, 5), 'the ugly duckling'], 'chopin': ['swans', R(13, 15), 'three beautiful swans']},
  routes={'chopin': {17: 'long necks and white feathers', 18: 'long necks and white feathers', 19: 'long necks and white feathers', 20: 'long necks and white feathers', 21: 'long necks and white feathers',
                     33: 'do look like us', 34: 'do look like us', 35: 'do look like us', 36: 'do look like us'},
          'bal': {25: 'looked like you', 26: 'looked like you', 27: 'looked like you', 60: 'a beautiful white swan', 61: 'a beautiful white swan', 62: 'a beautiful white swan'}})
