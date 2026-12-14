"""u1elephant 的词卡（wordcards.json，逐词五行）、旧格式词卡（cards.json）、entmap.json、exercise.json。改了重跑：python3 mk_data.py
词卡逐词手写在下面（不是程序拼的）；脚本只负责装进 json、核对显示文字和原文一致。成分标签照 tools/reading/成分标签统一记录.md 的最终标签。
单元语法：because 引出原因（回答 Why）；名词复数说一类动物（elephants、ears、trunks…；the baby ones 的 ones 代替 elephants）；描写动物的形容词。七年级：词卡写到够用就停，不展开。"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
ns = {}; exec(open(os.path.join(D, 'paras_def.py')).read(), ns); P = ns['P']
W = json.load(open(os.path.join(D, 'words.json')))
PL = {'n': ('noun', 'Noun · 可数名词'), 'np': ('noun', 'Noun (Plural) · 可数名词复数'), 'nu': ('noun', 'Noun (Uncountable) · 不可数名词'), 'npl': ('noun', 'Noun (Plural Meaning) · 名词（表示复数意义）'),
      'nmod': ('noun', 'Noun as Modifier · 名词作定语'), 'name': ('noun', 'Proper Noun (Name) · 专有名词（人名）'), 'place': ('noun', 'Proper Noun (Place) · 专有名词（国名）'),
      'hol': ('noun', 'Proper Noun (Festival) · 专有名词（节日名）'), 'date': ('noun', 'Noun Phrase (Date) · 日期'),
      'interj': ('interj', 'Interjection · 感叹词'), 'im': ('pron', 'Pronoun + be · I am 的缩写（一般现在时）'),
      'vpres': ('verb', 'Verb (Present Tense) · 动词（一般现在时）'), 'v3': ('verb', 'Verb (Present Tense, Third Person Singular) · 动词第三人称单数（一般现在时）'),
      'vbase': ('verb', 'Verb · 动词原形（跟在 can 后面）'), 'vlet': ('verb', 'Verb · 动词原形（跟在 Let’s 后面）'), 'vinf': ('verb', 'Verb · 动词原形（不定式）'), 'vpp': ('verb', 'Past Participle · 过去分词'),
      'linkpres': ('verb', 'Linking Verb (Present Tense) · 系动词（一般现在时）'), 'linkbase': ('verb', 'Linking Verb · 系动词原形（跟在 don’t 后面）'),
      'lets': ('verb', 'Let’s = Let us · 祈使句（提议一起做）'), 'modal': ('aux', 'Modal Verb · 情态动词'), 'dont': ('aux', 'Auxiliary Verb · 助动词（do not 的缩写，一般现在时否定）'),
      'adj': ('adj', 'Adjective · 形容词'), 'adv': ('adv', 'Adverb · 副词'), 'however': ('adv', 'Adverb · 副词（表转折）'), 'partp': ('adv', 'Particle · 小品词'),
      'prep': ('prep', 'Preposition · 介词'), 'subj': ('pron', 'Subject Pronoun · 主格代词'), 'obj': ('pron', 'Object Pronoun · 宾格代词'),
      'recip': ('pron', 'Reciprocal Pronoun · 相互代词（one another）'), 'ones': ('pron', 'Pronoun · 代词（ones 代替前面说过的复数名词）'),
      'the': ('det', 'Definite Article · 定冠词'), 'a': ('det', 'Indefinite Article · 不定冠词'), 'quant': ('det', 'Quantifier · 数量限定词'), 'poss': ('det', 'Possessive Determiner · 形容词性物主代词'),
      'conj': ('conj', 'Coordinating Conjunction · 并列连词'), 'but': ('conj', 'Coordinating Conjunction · 并列连词（表转折）'),
      'because': ('conj', 'Subordinating Conjunction · 从属连词（引出原因状语从句）'), 'when': ('conj', 'Subordinating Conjunction · 从属连词（引出时间状语从句）'), 'part': ('part', 'Infinitive Marker · 不定式符号')}
S = {'s': 'subject · 主语', 'p': 'predicate · 谓语', 'o': 'object · 宾语', 'pv': 'predicative · 表语', 'at': 'attribute · 定语', 'ad': 'adverbial · 状语',
     'ta': 'time adverbial · 时间状语', 'pla': 'place adverbial · 地点状语', 'ma': 'manner adverbial · 方式状语', 'ra': 'reason adverbial · 原因状语', 'pua': 'purpose adverbial · 目的状语',
     'oc': 'object complement · 宾语补足语', 'lv': 'linking verb · 系动词', 'aux': 'auxiliary verb · 助动词', 'mv': 'modal verb · 情态动词', 'pr': 'preposition · 介词', 'po': 'object of a preposition · 介词宾语',
     'cj': 'conjunction · 连词', 'art': 'article · 冠词', 'det': 'determiner · 限定词', 'inf': 'infinitive · 不定式', 'pt': 'particle · 小品词', 'ref': 'referent · 指代对象', 'ant': 'antecedent · 先行词',
     'ind': 'independent element · 独立成分', 'gr': 'greeting · 问候语', 'slv': 'subject + linking verb · 主语＋系动词', 'pvo': 'predicate + object · 谓语＋宾语',
     'avcl': 'adverbial clause · 状语从句'}
ZH = {k: v.split(' · ')[1] for k, v in S.items()}
WC = {}
def c(p, i, pos, ipa, mean, se, lk=(), ch=None, wb=None, **kw):
    pk, pl = PL[pos]; d = {'w': W[p]['words'][i]['w'], 'pos': pk, 'posL': pl, 'ipa': ipa, 'mean': mean, 'se': se, 'lk': []}
    for q in lk:
        r = [q[0], S[q[1]]]
        if len(q) > 2: r += [q[2]] + ([ZH[q[3]] if q[3] in ZH else q[3]] if len(q) > 3 else [])
        d['lk'].append(r)
    if ch: d['ch'] = ch
    if wb: d['wb'] = wb
    d.update(kw); WC.setdefault(p, {})[str(i)] = d
PL_EL = 'elephant → elephants（名词复数：加 -s）'
BECAUSE = 'because 引出原因，回答 Why：Why do you love elephants? — Because they are strong and clever.'
SOG = 'a symbol of good luck 好运的象征'
TED = 'Thai Elephant Day'
# ── 开头一句和第 1 段
p = 'p1'
c(p, 0, 'interj', '/haɪ/', '你好；嗨', '问候语', [], 'Hi! 你好！（打招呼，比 Hello 更随意）')
c(p, 1, 'im', '/aɪm/', '我是', '主语＋系动词', [(2, 'pv')], 'I’m = I am')
c(p, 2, 'name', '/mɑːˈliː/', '马莉（人名）', '表语', [(1, 'slv')])
c(p, 3, 'conj', '/ənd/', '而且', '连词', [(1, 'slv'), (5, 'p')])
c(p, 4, 'subj', '/aɪ/', '我（马莉）', '主语', [(5, 'p')])
c(p, 5, 'vpres', '/lɪv/', '住；居住', '谓语', [(4, 's'), (7, 'pla', 'in Thailand', 'pla')], 'live in + 地方 住在某地')
c(p, 6, 'prep', '/ɪn/', '在（某个国家）', '介词', [(7, 'po'), (5, 'p')], 'live in + 地方 住在某地')
c(p, 7, 'place', '/ˈtaɪlænd/', '泰国', '介词宾语', [(6, 'pr')], wb='Thai（泰国的）+ land（国土）→ Thailand')
c(p, 8, 'the', '/ði/', '（the + 单数名词：泛指大象这一类动物）', '冠词', [(9, 's')])
c(p, 9, 'n', '/ˈelɪfənt/', '大象', '主语', [(8, 'art'), (10, 'lv'), (13, 'pv', 'my favourite animal', 'pv')])
c(p, 10, 'linkpres', '/ɪz/', '是', '系动词', [(9, 's', 'The elephant', 's'), (13, 'pv', 'my favourite animal', 'pv')])
c(p, 11, 'poss', '/maɪ/', '我的', '限定词', [(13, 'pv')])
c(p, 12, 'adj', '/ˈfeɪvərɪt/', '最喜爱的', '定语', [(13, 'pv'), (11, 'det')], 'my favourite animal 我最喜爱的动物', '英式拼作 favourite，美式拼作 favorite')
c(p, 13, 'n', '/ˈænɪml/', '动物', '表语', [(10, 'lv'), (12, 'at')])
c(p, 14, 'subj', '/aɪ/', '我（马莉）', '主语', [(15, 'p')])
c(p, 15, 'vpres', '/lʌv/', '喜爱', '谓语', [(14, 's'), (16, 'o'), (18, 'ra', 'because they are strong and clever', 'ra')])
c(p, 16, 'np', '/ˈelɪfənts/', '大象（复数：说的是大象这一类）', '宾语', [(15, 'p')], wb=PL_EL)
c(p, 17, 'because', '/bɪˈkɒz/', '因为', '连词', [(15, 'p'), (18, 'ra', 'because they are strong and clever', 'ra')], BECAUSE)
c(p, 18, 'subj', '/ðeɪ/', '它们（大象）', '主语', [(19, 'lv'), (16, 'ref', 'elephants', 'ref')])
c(p, 19, 'linkpres', '/ɑː/', '是', '系动词', [(18, 's'), (20, 'pv', 'strong and clever', 'pv')])
c(p, 20, 'adj', '/strɒŋ/', '强壮的；力气大的', '表语', [(19, 'lv'), (22, 'pv')])
c(p, 21, 'conj', '/ənd/', '和（又强壮又聪明）', '连词', [(20, 'pv'), (22, 'pv')])
c(p, 22, 'adj', '/ˈklevə/', '聪明的', '表语', [(19, 'lv'), (20, 'pv')])
c(p, 23, 'subj', '/ðeɪ/', '它们（大象）', '主语', [(24, 'lv'), (16, 'ref', 'elephants', 'ref')])
c(p, 24, 'linkpres', '/ɑː/', '是', '系动词', [(23, 's'), (27, 'pv', 'a symbol of good luck', 'pv')])
c(p, 25, 'adv', '/ˈɔːlsəʊ/', '也', '状语', [(24, 'lv')])
c(p, 26, 'a', '/ə/', '一个', '冠词', [(27, 'pv')])
c(p, 27, 'n', '/ˈsɪmbl/', '象征', '表语', [(24, 'lv'), (26, 'art'), (30, 'at', 'of good luck', 'at')], SOG)
c(p, 28, 'prep', '/əv/', '……的', '介词', [(30, 'po', 'good luck', 'po'), (27, 'pv')], SOG)
c(p, 29, 'adj', '/ɡʊd/', '好的', '定语', [(30, 'po')], 'good luck 好运')
c(p, 30, 'nu', '/lʌk/', '运气', '介词宾语', [(28, 'pr'), (29, 'at')], 'good luck 好运')
c(p, 31, 'adv', '/hɪə/', '在这里（在泰国）', '地点状语', [(24, 'lv')])
c(p, 32, 'the', '/ði/', '（the + 单数名词：泛指大象这一类动物）', '冠词', [(33, 's')])
c(p, 33, 'n', '/ˈelɪfənt/', '大象', '主语', [(32, 'art'), (34, 'lv'), (37, 'pv', 'our national animal', 'pv')])
c(p, 34, 'linkpres', '/ɪz/', '是', '系动词', [(33, 's', 'The elephant', 's'), (37, 'pv', 'our national animal', 'pv')])
c(p, 35, 'poss', '/ˈaʊə/', '我们的（泰国人的）', '限定词', [(37, 'pv')])
c(p, 36, 'adj', '/ˈnæʃnəl/', '国家的', '定语', [(37, 'pv'), (35, 'det')], 'national animal 国家的象征动物', 'nation（国家）+ -al → national')
c(p, 37, 'n', '/ˈænɪml/', '动物', '表语', [(34, 'lv'), (36, 'at')])
c(p, 38, 'prep', '/ɒn/', '在（某一天）', '介词', [(39, 'po', '13 March', 'po'), (42, 'p')], 'on + 具体的某一天')
for i in (39, 40):
    c(p, i, 'date', '/ðə ˌθɜːˈtiːnθ əv mɑːtʃ/', '3 月 13 日', '介词宾语', [(38, 'pr'), (42, 'p')], 'on 13 March 在 3 月 13 日', '英式写法日在前、月在后，读作 the thirteenth of March', grp=[39, 40], head='13 March')
c(p, 41, 'subj', '/wiː/', '我们（泰国人）', '主语', [(42, 'p')])
c(p, 42, 'vpres', '/ˈselɪbreɪt/', '庆祝', '谓语', [(41, 's'), (45, 'o', TED, 'o'), (38, 'ta', 'On 13 March', 'ta')], wb='celebrate → celebration（庆祝活动）')
for i in (43, 44, 45):
    c(p, i, 'hol', '/ˌtaɪ ˈelɪfənt deɪ/', '泰国大象日', '宾语', [(42, 'p')], wb='节日名每个词首字母都大写', grp=[43, 44, 45], head=TED)
# ── 第 2 段
p = 'p2'
DIF = 'be / look different from … 和……不一样'
c(p, 0, 'np', '/ˈelɪfənts/', '大象（复数：说的是大象这一类）', '主语', [(1, 'lv'), (3, 'pv')], wb=PL_EL)
c(p, 1, 'linkpres', '/lʊk/', '看起来', '系动词', [(0, 's'), (3, 'pv')], 'look + 形容词 看起来……')
c(p, 2, 'adv', '/ˈveri/', '非常', '状语', [(3, 'pv')])
c(p, 3, 'adj', '/ˈdɪfrənt/', '不同的；不一样的', '表语', [(1, 'lv'), (2, 'ad'), (6, 'po', 'other animals', 'po')], DIF)
c(p, 4, 'prep', '/frəm/', '（different from 和……不同）', '介词', [(3, 'pv'), (6, 'po', 'other animals', 'po')], DIF)
c(p, 5, 'adj', '/ˈʌðə/', '别的；其他的', '定语', [(6, 'po')])
c(p, 6, 'np', '/ˈænɪmlz/', '动物（复数）', '介词宾语', [(4, 'pr'), (5, 'at')], wb='animal → animals（名词复数：加 -s）')
c(p, 7, 'subj', '/ðeɪ/', '它们（大象）', '主语', [(8, 'lv'), (0, 'ref', 'Elephants', 'ref')])
c(p, 8, 'linkpres', '/ɑː/', '是', '系动词', [(7, 's'), (9, 'pv')])
c(p, 9, 'adj', '/hjuːdʒ/', '巨大的', '表语', [(8, 'lv'), (7, 's')], wb='huge 表示“非常大”')
c(p, 10, 'subj', '/ðeɪ/', '它们（大象）', '主语', [(11, 'p')])
c(p, 11, 'vpres', '/hæv/', '有', '谓语', [(10, 's'), (13, 'o', 'large ears', 'o'), (16, 'o', 'long trunks', 'o')])
c(p, 12, 'adj', '/lɑːdʒ/', '大的', '定语', [(13, 'o')])
c(p, 13, 'np', '/ɪəz/', '耳朵（复数：一头象一对耳朵）', '宾语', [(11, 'p'), (12, 'at')], wb='ear → ears（名词复数：加 -s）')
c(p, 14, 'conj', '/ənd/', '和', '连词', [(13, 'o'), (16, 'o')])
c(p, 15, 'adj', '/lɒŋ/', '长的', '定语', [(16, 'o')])
c(p, 16, 'np', '/trʌŋks/', '象鼻（复数：每头象一条）', '宾语', [(11, 'p'), (15, 'at')], wb='trunk → trunks（名词复数：加 -s）')
PU = 'pick up 拿起；举起'
c(p, 17, 'subj', '/ðeɪ/', '它们（大象）', '主语', [(18, 'mv'), (19, 'p', 'pick up', 'p'), (22, 'p')])
c(p, 18, 'modal', '/kæn/', '能；会', '情态动词', [(17, 's'), (19, 'p', 'pick up', 'p'), (22, 'p')], 'can + 动词原形 能做……')
c(p, 19, 'vbase', '/pɪk/', '拿起（和 up 一起）', '谓语', [(20, 'pt'), (18, 'mv'), (24, 'o', 'heavy things', 'o')], PU)
c(p, 20, 'partp', '/ʌp/', '（pick up 里的 up：往上）', '小品词', [(19, 'p')], PU)
c(p, 21, 'conj', '/ənd/', '和（先拿起，再搬走）', '连词', [(19, 'p', 'pick up', 'p'), (22, 'p')])
c(p, 22, 'vbase', '/ˈkæri/', '搬；拿着走', '谓语', [(18, 'mv'), (24, 'o', 'heavy things', 'o'), (27, 'ma', 'with their trunks', 'ma')])
c(p, 23, 'adj', '/ˈhevi/', '重的', '定语', [(24, 'o')])
c(p, 24, 'np', '/θɪŋz/', '东西（复数）', '宾语', [(19, 'p', 'pick up', 'p'), (22, 'p'), (23, 'at')], 'pick up 和 carry 共用这一个宾语')
c(p, 25, 'prep', '/wɪð/', '用', '介词', [(27, 'po', 'their trunks', 'po'), (22, 'p')], 'with + 工具 用……')
c(p, 26, 'poss', '/ðeə/', '它们的（大象的）', '限定词', [(27, 'po')])
c(p, 27, 'np', '/trʌŋks/', '象鼻（复数）', '介词宾语', [(25, 'pr'), (26, 'det')], wb='trunk → trunks（名词复数：加 -s）')
# ── 第 3 段
p = 'p3'
LIKE = 'be like … 像……'
WAYS = 'in some ways 在某些方面'
FE = 'for example 例如'
OA = 'one another 互相；彼此'
LA = 'look after 照顾'
c(p, 0, 'np', '/ˈelɪfənts/', '大象（复数）', '主语', [(1, 'lv'), (3, 'pv', 'like us', 'pv')], wb=PL_EL)
c(p, 1, 'linkpres', '/ɑː/', '是', '系动词', [(0, 's'), (3, 'pv', 'like us', 'pv')])
c(p, 2, 'prep', '/laɪk/', '像', '介词', [(3, 'po'), (1, 'lv'), (2, 'pv', 'like us', 'pv')], LIKE)
c(p, 3, 'obj', '/ʌs/', '我们（人）', '介词宾语', [(2, 'pr'), (2, 'pv', 'like us', 'pv')], LIKE)
c(p, 4, 'prep', '/ɪn/', '在（某些方面）', '介词', [(6, 'po', 'some ways', 'po'), (1, 'lv')], WAYS)
c(p, 5, 'quant', '/sʌm/', '一些', '限定词', [(6, 'po')], WAYS)
c(p, 6, 'np', '/weɪz/', '方面（复数）', '介词宾语', [(4, 'pr'), (5, 'det')], WAYS)
c(p, 7, 'subj', '/ðeɪ/', '它们（大象）', '主语', [(8, 'lv'), (12, 'p')])
c(p, 8, 'linkpres', '/ɑː/', '是', '系动词', [(7, 's'), (10, 'pv')])
c(p, 9, 'adv', '/ˈveri/', '非常', '状语', [(10, 'pv')])
c(p, 10, 'adj', '/ˈpleɪfl/', '爱嬉戏的；爱玩的', '表语', [(8, 'lv'), (9, 'ad')], wb='play（玩）+ -ful（充满……的）→ playful')
c(p, 11, 'conj', '/ənd/', '而且', '连词', [(8, 'lv'), (12, 'p')])
c(p, 12, 'vpres', '/lʌv/', '喜爱', '谓语', [(7, 's'), (14, 'o', 'to play', 'o')], 'love to do 喜欢做某事')
c(p, 13, 'part', '/tə/', '（不定式符号）', '不定式', [(14, 'o', 'to play', 'o'), (12, 'p')], 'love to do 喜欢做某事')
c(p, 14, 'vinf', '/pleɪ/', '玩', '宾语', [(13, 'inf'), (12, 'p'), (17, 'pla', 'in the water', 'pla')], 'love to play 喜欢玩')
c(p, 15, 'prep', '/ɪn/', '在……里', '介词', [(17, 'po', 'the water', 'po'), (14, 'o')])
c(p, 16, 'the', '/ðə/', '（特指：河里的水）', '冠词', [(17, 'po')])
c(p, 17, 'nu', '/ˈwɔːtə/', '水', '介词宾语', [(15, 'pr'), (16, 'art')])
c(p, 18, 'subj', '/ðeɪ/', '它们（大象）', '主语', [(19, 'lv'), (21, 'pv', 'great swimmers', 'pv')])
c(p, 19, 'linkpres', '/ɑː/', '是', '系动词', [(18, 's'), (21, 'pv', 'great swimmers', 'pv')])
c(p, 20, 'adj', '/ɡreɪt/', '很棒的；出色的', '定语', [(21, 'pv')], 'great swimmers 游泳好手')
c(p, 21, 'np', '/ˈswɪməz/', '游泳者（复数）', '表语', [(19, 'lv'), (20, 'at')], 'great swimmers 游泳好手', 'swim（游泳）+ m + -er（……的人或动物）→ swimmer，复数 swimmers')
c(p, 22, 'subj', '/ðeɪ/', '它们（大象）', '主语', [(23, 'lv'), (25, 'pv')])
c(p, 23, 'linkpres', '/ɑː/', '是', '系动词', [(22, 's'), (25, 'pv')])
c(p, 24, 'adv', '/ˈɔːlsəʊ/', '也', '状语', [(23, 'lv')])
c(p, 25, 'adj', '/ˈklevə/', '聪明的', '表语', [(23, 'lv')], '下一句用 for example 举例说明它们聪明')
c(p, 26, 'prep', '/fə/', '（for example 例如）', '介词', [(27, 'po'), (26, 'ind', 'For example', 'ind')], FE)
c(p, 27, 'n', '/ɪɡˈzɑːmpl/', '例子', '介词宾语', [(26, 'pr'), (26, 'ind', 'For example', 'ind')], FE)
c(p, 28, 'subj', '/ðeɪ/', '它们（大象）', '主语', [(29, 'mv'), (30, 'p')])
c(p, 29, 'modal', '/kæn/', '能', '情态动词', [(28, 's'), (30, 'p')], 'can + 动词原形 能做……')
c(p, 30, 'vbase', '/rɪˈmembə/', '记得', '谓语', [(29, 'mv'), (32, 'o', 'one another', 'o'), (34, 'o'), (41, 'ta', 'after many years', 'ta')])
c(p, 31, 'recip', '/wʌn/', '（one another 互相；彼此）', '宾语', [(31, 'o', 'one another', 'o'), (30, 'p')], OA)
c(p, 32, 'recip', '/əˈnʌðə/', '（one another 互相；彼此）', '宾语', [(31, 'o', 'one another', 'o'), (30, 'p')], OA)
c(p, 33, 'conj', '/ənd/', '和', '连词', [(32, 'o', 'one another', 'o'), (34, 'o')])
c(p, 34, 'np', '/ˈpleɪsɪz/', '地方（复数）', '宾语', [(30, 'p'), (38, 'at', 'with food and water', 'at')], wb='place → places（加 -s，复数词尾读 /ɪz/）')
c(p, 35, 'prep', '/wɪð/', '有；带有', '介词', [(38, 'po', 'food and water', 'po'), (34, 'o')], 'places with food and water 有吃有喝的地方')
c(p, 36, 'nu', '/fuːd/', '食物', '介词宾语', [(35, 'pr'), (38, 'po')])
c(p, 37, 'conj', '/ənd/', '和', '连词', [(36, 'po'), (38, 'po')])
c(p, 38, 'nu', '/ˈwɔːtə/', '水', '介词宾语', [(35, 'pr'), (36, 'po')])
c(p, 39, 'prep', '/ˈɑːftə/', '在……以后', '介词', [(41, 'po', 'many years', 'po'), (30, 'p')], 'after many years 很多年以后')
c(p, 40, 'quant', '/ˈmeni/', '许多', '限定词', [(41, 'po')], 'many + 可数名词复数')
c(p, 41, 'np', '/jɪəz/', '年（复数）', '介词宾语', [(39, 'pr'), (40, 'det')])
c(p, 42, 'np', '/ˈelɪfənts/', '大象（复数）', '主语', [(43, 'lv'), (45, 'pv')])
c(p, 43, 'linkpres', '/ɑː/', '是', '系动词', [(42, 's'), (45, 'pv')])
c(p, 44, 'adv', '/ˈveri/', '非常', '状语', [(45, 'pv')])
c(p, 45, 'adj', '/kaɪnd/', '善良的；友好的', '表语', [(43, 'lv'), (44, 'ad')])
c(p, 46, 'adv', '/tuː/', '也', '状语', [(43, 'lv')], 'too 放在句末，表示“也”')
c(p, 47, 'subj', '/ðeɪ/', '它们（大象）', '主语', [(48, 'p', 'look after', 'p')])
c(p, 48, 'vpres', '/lʊk/', '照顾（和 after 一起）', '谓语', [(49, 'pr'), (51, 'o', 'other elephants', 'o'), (56, 'ta', 'when they don’t feel well', 'ta')], LA)
c(p, 49, 'prep', '/ˈɑːftə/', '（look after 里的 after）', '介词', [(48, 'p', 'look after', 'p'), (51, 'o', 'other elephants', 'o')], LA)
c(p, 50, 'adj', '/ˈʌðə/', '别的；其他的', '定语', [(51, 'o')])
c(p, 51, 'np', '/ˈelɪfənts/', '大象（复数）', '宾语', [(48, 'p', 'look after', 'p'), (50, 'at')])
c(p, 52, 'when', '/wen/', '当……的时候', '连词', [(48, 'p', 'look after', 'p'), (56, 'ta', 'when they don’t feel well', 'ta')], 'when 引出时间状语从句，说明什么时候照顾')
c(p, 53, 'subj', '/ðeɪ/', '它们（不舒服的那些大象）', '主语', [(54, 'aux'), (55, 'lv'), (51, 'ref', 'other elephants', 'ref')])
c(p, 54, 'dont', '/dəʊnt/', '不（do not）', '助动词', [(53, 's'), (55, 'lv')], 'don’t = do not')
c(p, 55, 'linkbase', '/fiːl/', '感觉', '系动词', [(53, 's'), (54, 'aux'), (56, 'pv')], 'feel well 感觉身体好；don’t feel well 身体不舒服')
c(p, 56, 'adj', '/wel/', '身体好的；健康的', '表语', [(55, 'lv')], 'feel well 感觉身体好', 'well 在这里是形容词“身体好”')
c(p, 57, 'the', '/ðə/', '（特指：象群里的）', '冠词', [(59, 's')])
c(p, 58, 'adj', '/bɪɡ/', '大的', '定语', [(59, 's')])
c(p, 59, 'np', '/ˈelɪfənts/', '大象（复数）', '主语', [(58, 'at'), (61, 'p'), (64, 'o', 'the baby ones', 'o')])
c(p, 60, 'adv', '/ˈɔːlsəʊ/', '也；还', '状语', [(61, 'p')])
c(p, 61, 'vpres', '/help/', '帮助', '谓语', [(59, 's', 'The big elephants', 's'), (64, 'o', 'the baby ones', 'o')])
c(p, 62, 'the', '/ðə/', '（特指）', '冠词', [(64, 'o')])
c(p, 63, 'nmod', '/ˈbeɪbi/', '小的；幼小的（说的是小象）', '定语', [(64, 'o')], 'the baby ones = the baby elephants 小象')
c(p, 64, 'ones', '/wʌnz/', '象（ones 代替复数名词 elephants，the baby ones 就是小象）', '宾语', [(59, 'ref', 'elephants', 'ref'), (63, 'at'), (61, 'p')], 'the baby ones = the baby elephants 小象', 'one → ones（代替复数名词时用 ones）')
# ── 第 4 段
p = 'p4'
PART = 'an important part of … ……的重要部分'
CD = 'cut down 砍倒；砍伐'
MO = 'be made of … 由……制成；things made of ivory 象牙制品'
c(p, 0, 'np', '/ˈelɪfənts/', '大象（复数）', '主语', [(1, 'lv'), (4, 'pv', 'an important part', 'pv')])
c(p, 1, 'linkpres', '/ɑː/', '是', '系动词', [(0, 's'), (4, 'pv', 'an important part', 'pv')])
c(p, 2, 'a', '/ən/', '一个（important 以元音音素开头，用 an）', '冠词', [(4, 'pv')], PART)
c(p, 3, 'adj', '/ɪmˈpɔːtnt/', '重要的', '定语', [(4, 'pv')], PART)
c(p, 4, 'n', '/pɑːt/', '部分', '表语', [(1, 'lv'), (3, 'at'), (9, 'at', 'of Thai life and culture', 'at')], PART)
c(p, 5, 'prep', '/əv/', '……的', '介词', [(9, 'po', 'Thai life and culture', 'po'), (4, 'pv')], PART)
c(p, 6, 'adj', '/taɪ/', '泰国的', '定语', [(7, 'po'), (9, 'po')], wb='Thailand（泰国）→ Thai（泰国的）')
c(p, 7, 'nu', '/laɪf/', '生活', '介词宾语', [(5, 'pr'), (6, 'at')])
c(p, 8, 'conj', '/ənd/', '和', '连词', [(7, 'po'), (9, 'po')])
c(p, 9, 'nu', '/ˈkʌltʃə/', '文化', '介词宾语', [(5, 'pr'), (6, 'at')])
c(p, 10, 'however', '/haʊˈevə/', '然而；不过', '状语', [(12, 'lv')], 'However, … 然而……（放在句首，后面加逗号）')
c(p, 11, 'subj', '/ðeɪ/', '它们（大象）', '主语', [(12, 'lv'), (14, 'pv', 'in danger', 'pv')])
c(p, 12, 'linkpres', '/ɑː/', '是；处于', '系动词', [(11, 's'), (14, 'pv', 'in danger', 'pv')])
c(p, 13, 'prep', '/ɪn/', '（in danger 处于危险之中）', '介词', [(14, 'po'), (13, 'pv', 'in danger', 'pv')], 'in danger 处于危险之中')
c(p, 14, 'nu', '/ˈdeɪndʒə/', '危险', '介词宾语', [(13, 'pr'), (13, 'pv', 'in danger', 'pv')], 'in danger 处于危险之中', 'danger（危险）→ dangerous（危险的）')
c(p, 15, 'subj', '/ðeɪ/', '它们（大象）', '主语', [(16, 'p')])
c(p, 16, 'vpres', '/lɪv/', '生活；居住', '谓语', [(15, 's'), (18, 'pla', 'in forests', 'pla')])
c(p, 17, 'prep', '/ɪn/', '在……里', '介词', [(18, 'po'), (16, 'p')])
c(p, 18, 'np', '/ˈfɒrɪsts/', '森林（复数）', '介词宾语', [(17, 'pr')], wb='forest → forests（名词复数：加 -s）')
c(p, 19, 'but', '/bət/', '但是', '连词', [(16, 'p'), (21, 'p')])
c(p, 20, 'npl', '/ˈpiːpl/', '人们', '主语', [(21, 'p')], wb='people 本身就表示复数，不加 -s')
c(p, 21, 'vpres', '/kʌt/', '砍（和 down 一起：砍倒）', '谓语', [(20, 's'), (22, 'pt'), (25, 'o', 'too many trees', 'o')], CD)
c(p, 22, 'partp', '/daʊn/', '（cut down 里的 down：倒下）', '小品词', [(21, 'p')], CD)
c(p, 23, 'adv', '/tuː/', '太', '状语', [(24, 'det')], 'too many + 可数名词复数 太多的……')
c(p, 24, 'quant', '/ˈmeni/', '多', '限定词', [(23, 'ad'), (25, 'o')], 'too many + 可数名词复数 太多的……')
c(p, 25, 'np', '/triːz/', '树（复数）', '宾语', [(21, 'p'), (24, 'det')], wb='tree → trees（名词复数：加 -s）')
c(p, 26, 'npl', '/ˈpiːpl/', '人们', '主语', [(28, 'p')])
c(p, 27, 'adv', '/ˈɔːlsəʊ/', '还；也', '状语', [(28, 'p')])
c(p, 28, 'vpres', '/kɪl/', '杀死', '谓语', [(26, 's'), (29, 'o'), (32, 'pua', 'for their ivory', 'pua')])
c(p, 29, 'np', '/ˈelɪfənts/', '大象（复数）', '宾语', [(28, 'p')])
c(p, 30, 'prep', '/fə/', '为了（得到）', '介词', [(32, 'po', 'their ivory', 'po'), (28, 'p')], 'for + 名词 为了得到……')
c(p, 31, 'poss', '/ðeə/', '它们的（大象的）', '限定词', [(32, 'po')])
c(p, 32, 'nu', '/ˈaɪvəri/', '象牙', '介词宾语', [(30, 'pr'), (31, 'det')])
c(p, 33, 'lets', '/lets/', '让我们（一起）', '谓语＋宾语', [(34, 'oc'), (39, 'oc')], 'Let’s + 动词原形 我们（一起）……吧')
c(p, 34, 'vlet', '/seɪv/', '保护；救', '宾语补足语', [(33, 'pvo'), (36, 'o', 'the forests', 'o')])
c(p, 35, 'the', '/ðə/', '（特指：大象生活的森林）', '冠词', [(36, 'o')])
c(p, 36, 'np', '/ˈfɒrɪsts/', '森林（复数）', '宾语', [(34, 'oc'), (35, 'art')])
c(p, 37, 'conj', '/ənd/', '和；并且', '连词', [(34, 'oc'), (39, 'oc')])
c(p, 38, 'adv', '/nɒt/', '不', '状语', [(39, 'oc')], 'Let’s … and not … 我们……，并且不……')
c(p, 39, 'vlet', '/baɪ/', '买', '宾语补足语', [(33, 'pvo'), (38, 'ad'), (40, 'o')])
c(p, 40, 'np', '/θɪŋz/', '东西（复数）', '宾语', [(39, 'oc'), (43, 'at', 'made of ivory', 'at')], MO)
c(p, 41, 'vpp', '/meɪd/', '（made of 由……制成的）', '定语', [(43, 'at', 'made of ivory', 'at'), (40, 'o')], MO, 'make → made（过去式、过去分词）')
c(p, 42, 'prep', '/əv/', '（made of 里的 of）', '介词', [(43, 'po'), (41, 'at')], MO)
c(p, 43, 'nu', '/ˈaɪvəri/', '象牙', '介词宾语', [(42, 'pr')])
c(p, 44, 'quant', '/ˈevri/', '每一（头）', '限定词', [(45, 's')], 'every + 可数名词单数（谓语用单数）')
c(p, 45, 'n', '/ˈelɪfənt/', '大象', '主语', [(44, 'det'), (46, 'p')])
c(p, 46, 'v3', '/kaʊnts/', '重要；要紧', '谓语', [(45, 's', 'Every elephant', 's')], 'Every … counts. 每一个……都要紧', '第三人称单数：count → counts')
# 检查：每个词都有卡，显示文字和原文对得上
cl = lambda s: ''.join(ch for ch in s if ch not in '.,!?;:“”"')
for pk in P:
    ws = [x['w'] for x in W[pk]['words']]
    assert set(WC[pk]) == {str(i) for i in range(len(ws))}, (pk, set(map(str, range(len(ws)))) - set(WC[pk]))
    for i, d in WC[pk].items():
        for r in d['lk']:
            assert 0 <= r[0] < len(ws), (pk, i, r)
            if len(r) > 2:
                txt = r[2].split(); j = r[0]; ok = any(' '.join(cl(w) for w in ws[a:a + len(txt)]) == r[2] for a in range(max(0, j - len(txt) + 1), j + 1))
                assert ok, (pk, i, r)
json.dump(WC, open(os.path.join(D, 'wordcards.json'), 'w'), ensure_ascii=False, indent=1)
# ── 旧格式词卡（按 note key）
PM = {'n.': 'noun', 'v.': 'verb', 'adj.': 'adj', 'adv.': 'adv', 'prep.': 'prep', 'pron.': 'pron', 'conj.': 'conj', 'phr.': 'phr', 'det.': 'det', 'num.': 'num', 'aux.': 'verb', 'part.': 'part', 'interj.': 'interj'}
CARDS = {pk: {k: {'pos': PM[v[2]], 'role': v[3], 'scene': '', 'links': []} for k, v in P[pk]['note'].items()} for pk in P}
json.dump(CARDS, open(os.path.join(D, 'cards.json'), 'w'), ensure_ascii=False, indent=1)
exec(open(os.path.join(D, 'mk_ent.py')).read())
