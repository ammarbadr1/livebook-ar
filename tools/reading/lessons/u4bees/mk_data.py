"""u4bees 的词卡（wordcards.json，逐词五行）、旧格式词卡（cards.json）、entmap.json、exercise.json。改了重跑：python3 mk_data.py
词卡逐词手写在下面（不是程序拼的）；脚本只负责装进 json、核对显示文字和原文一致。成分标签照 tools/reading/成分标签统一记录.md 的最终标签。
单元语法：形容词和副词的最高级——词性行写清“形容词最高级”“most 构成最高级”，词块写 one of the + 最高级 + 复数名词。"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
ns = {}; exec(open(os.path.join(D, 'paras_def.py')).read(), ns); P = ns['P']
W = json.load(open(os.path.join(D, 'words.json')))
PL = {'n': ('noun', 'Noun · 可数名词'), 'np': ('noun', 'Noun (Plural) · 可数名词复数'), 'nu': ('noun', 'Noun (Uncountable) · 不可数名词'), 'npl': ('noun', 'Noun (Plural Meaning) · 名词（表示复数意义）'),
      'npc': ('noun', 'Noun · 名词（per cent 百分之……）'),
      'vimp': ('verb', 'Verb (Imperative) · 动词原形（祈使句）'), 'vpres': ('verb', 'Verb (Present Tense) · 动词（一般现在时）'), 'v3': ('verb', 'Verb (Present Tense, Third Person Singular) · 动词第三人称单数（一般现在时）'),
      'v': ('verb', 'Verb · 动词原形'), 'vinf': ('verb', 'Verb · 动词原形（不定式）'), 'vprog': ('verb', 'Verb (Present Participle) · 现在分词（现在进行时）'),
      'linkpres': ('verb', 'Linking Verb (Present Tense) · 系动词（一般现在时）'), 'linkbase': ('verb', 'Linking Verb · 系动词原形（跟在 would 后面）'), 'bethere': ('verb', 'Verb (Present Tense) · be 动词（there be 存在句，一般现在时）'),
      'auxprog': ('aux', 'Auxiliary Verb · 助动词（现在进行时）'), 'modal': ('aux', 'Modal Verb · 情态动词'), 'would': ('aux', 'Modal Verb · 情态动词（表示假设）'), 'cannot': ('aux', 'Modal Verb (Negative) · 情态动词否定式'),
      'adj': ('adj', 'Adjective · 形容词'), 'adjsup': ('adj', 'Adjective (Superlative) · 形容词最高级'), 'adv': ('adv', 'Adverb · 副词'), 'advsup': ('adv', 'Adverb · 副词（most：构成最高级）'),
      'prep': ('prep', 'Preposition · 介词'), 'subj': ('pron', 'Subject Pronoun · 主格代词'), 'obj': ('pron', 'Object Pronoun · 宾格代词'), 'pron': ('pron', 'Pronoun · 代词'), 'one': ('pron', 'Pronoun · 代词（one of … ……之一）'),
      'recip': ('pron', 'Reciprocal Pronoun · 相互代词（each other）'), 'indef': ('pron', 'Indefinite Pronoun · 不定代词'), 'there': ('adv', 'There be · 引导词'),
      'the': ('det', 'Definite Article · 定冠词'), 'a': ('det', 'Indefinite Article · 不定冠词'), 'quant': ('det', 'Quantifier · 数量限定词'), 'poss': ('det', 'Possessive Determiner · 形容词性物主代词'), 'dem': ('det', 'Demonstrative Determiner · 指示限定词'),
      'num': ('num', 'Numeral · 数词'), 'conj': ('conj', 'Coordinating Conjunction · 并列连词'), 'but': ('conj', 'Coordinating Conjunction · 并列连词（表转折）'), 'sub': ('conj', 'Subordinating Conjunction · 从属连词'),
      'part': ('part', 'Infinitive Marker · 不定式符号'), 'wh': ('adv', 'Wh-word · 疑问副词'), 'whp': ('pron', 'Wh-word · 疑问代词'), 'phr': ('phr', 'Phrase · 固定短语（in order to 为了）'), 'however': ('adv', 'Adverb · 副词（表转折）')}
S = {'s': 'subject · 主语', 'p': 'predicate · 谓语', 'o': 'object · 宾语', 'io': 'indirect object · 间接宾语', 'do': 'direct object · 直接宾语', 'pv': 'predicative · 表语', 'at': 'attribute · 定语', 'ad': 'adverbial · 状语',
     'ta': 'time adverbial · 时间状语', 'pla': 'place adverbial · 地点状语', 'ra': 'reason adverbial · 原因状语', 'pua': 'purpose adverbial · 目的状语', 'oc': 'object complement · 宾语补足语', 'ap': 'appositive · 同位语',
     'lv': 'linking verb · 系动词', 'aux': 'auxiliary verb · 助动词', 'mv': 'modal verb · 情态动词', 'pr': 'preposition · 介词', 'po': 'object of a preposition · 介词宾语', 'cj': 'conjunction · 连词', 'art': 'article · 冠词',
     'det': 'determiner · 限定词', 'inf': 'infinitive · 不定式', 'iw': 'introductory word · 引导词', 'qw': 'question word · 疑问词', 'ocl': 'object clause · 宾语从句', 'pcl': 'predicative clause · 表语从句',
     'rcl': 'relative clause · 定语从句', 'avcl': 'adverbial clause · 状语从句', 'ref': 'referent · 指代对象', 'ant': 'antecedent · 先行词', 'ind': 'independent element · 独立成分'}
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
SUP1 = 'one of the + 最高级 + 复数名词：最……的……之一'
FROMTO = 'from … to … 从……到……'
THEREBE = 'there are / there is … 有……（there be 存在句）'
FRUITS = 'fruits vegetables honey milk eggs or chocolate'
# ── 第 1 段
p = 'p1'
c(p, 0, 'vimp', '/ɪˈmædʒɪn/', '想象', '谓语', [(5, 'ocl', 'you go to the supermarket in your area', 'ocl')], 'imagine (that) … 想象……（后面的句子作宾语）')
c(p, 1, 'subj', '/juː/', '你（设想中去超市的人）', '主语', [(2, 'p'), (0, 'p')])
c(p, 2, 'vpres', '/ɡəʊ/', '去', '谓语', [(1, 's'), (5, 'pla', 'to the supermarket', 'pla')])
c(p, 3, 'prep', '/tə/', '到', '介词', [(5, 'po', 'the supermarket', 'po'), (2, 'p')], 'go to … 去……')
c(p, 4, 'the', '/ðə/', '（特指：你那一带的那家）', '冠词', [(5, 'po')])
c(p, 5, 'n', '/ˈsuːpəmɑːkɪt/', '超市', '介词宾语', [(3, 'pr'), (8, 'at', 'in your area', 'at')], wb='super（超级）+ market（市场）→ supermarket')
c(p, 6, 'prep', '/ɪn/', '在……里', '介词', [(8, 'po', 'your area', 'po'), (5, 'po')])
c(p, 7, 'poss', '/jɔː/', '你的', '限定词', [(8, 'po')])
c(p, 8, 'n', '/ˈeəriə/', '地区；一带', '介词宾语', [(6, 'pr'), (7, 'det')])
c(p, 9, 'but', '/bʌt/', '但是（去了超市，却几乎什么都没有）', '连词', [(2, 'p'), (11, 'p')])
c(p, 10, 'there', '/ðeə/', '（引出“有……”的存在句，本身不译）', '引导词', [(11, 'p'), (17, 's', FRUITS, 's')], THEREBE)
c(p, 11, 'bethere', '/ɑː/', '有', '谓语', [(10, 'iw'), (17, 's', FRUITS, 's')], THEREBE)
c(p, 12, 'adv', '/ˈɔːlməʊst/', '几乎', '状语', [(13, 'det'), (17, 's', FRUITS, 's')], 'almost no … 几乎没有……')
c(p, 13, 'quant', '/nəʊ/', '没有', '限定词', [(12, 'ad'), (17, 's', FRUITS, 's')], 'almost no … 几乎没有……')
c(p, 14, 'np', '/fruːts/', '水果', '主语', [(10, 'iw'), (11, 'p'), (13, 'det')], wb='fruit 泛指“水果”时不可数；说各种水果时可以用 fruits')
c(p, 15, 'np', '/ˈvedʒtəblz/', '蔬菜', '主语', [(11, 'p'), (14, 's')])
c(p, 16, 'nu', '/ˈhʌni/', '蜂蜜', '主语', [(11, 'p'), (14, 's')])
c(p, 17, 'nu', '/mɪlk/', '牛奶', '主语', [(11, 'p'), (14, 's')])
c(p, 18, 'np', '/eɡz/', '鸡蛋', '主语', [(11, 'p'), (14, 's')])
c(p, 19, 'conj', '/ɔː/', '或；也（用在否定里：这些都没有）', '连词', [(18, 's'), (20, 's')], 'no A, B, or C：A、B、C 都没有')
c(p, 20, 'nu', '/ˈtʃɒklət/', '巧克力', '主语', [(19, 'cj'), (11, 'p')])
c(p, 21, 'wh', '/haʊ/', '怎样（问感受）', '疑问词', [(22, 'mv'), (23, 's'), (24, 'lv')], 'How would you feel? 你会有什么感觉？')
c(p, 22, 'would', '/wʊd/', '会（假设真遇到这种情况）', '情态动词', [(23, 's'), (24, 'lv')])
c(p, 23, 'subj', '/juː/', '你（问读者）', '主语', [(22, 'mv'), (24, 'lv')])
c(p, 24, 'linkbase', '/fiːl/', '感觉', '系动词', [(21, 'qw'), (23, 's'), (22, 'mv')])
c(p, 25, 'adj', '/ˌdɪsəˈpɔɪntɪd/', '失望的', '表语', [], '省略句：(Would you feel) disappointed? 你会失望吗？', 'disappoint（使失望）→ disappointed（人感到失望的）')
c(p, 26, 'adj', '/ˈæŋɡri/', '生气的', '表语', [], '省略句：(Would you feel) angry? 你会生气吗？')
c(p, 27, 'adj', '/sæd/', '难过的', '表语', [], '省略句：(Would you feel) sad? 你会难过吗？')
c(p, 28, 'prep', '/ət/', '在', '介词', [(30, 'po', 'this moment', 'po'), (32, 'p')], 'at this moment 此刻；在这一刻')
c(p, 29, 'dem', '/ðɪs/', '这（一刻）', '限定词', [(30, 'po')], 'at this moment 此刻；在这一刻')
c(p, 30, 'n', '/ˈməʊmənt/', '时刻', '介词宾语', [(28, 'pr'), (28, 'ta', 'At this moment', 'ta')], 'at this moment 此刻；在这一刻')
c(p, 31, 'subj', '/juː/', '你（设想中去超市的人）', '主语', [(32, 'p')])
c(p, 32, 'vpres', '/ˈriːəlaɪz/', '意识到', '谓语', [(31, 's'), (36, 'ocl', 'people plants and animals are all connected', 'ocl')], 'realize (that) … 意识到……（这里省略了 that）', '英式也拼作 realise')
c(p, 33, 'npl', '/ˈpiːpl/', '人；人们', '主语', [(37, 'lv'), (39, 'pv'), (32, 'p')])
c(p, 34, 'np', '/plɑːnts/', '植物', '主语', [(33, 's'), (35, 'cj'), (37, 'lv')])
c(p, 35, 'conj', '/ənd/', '和', '连词', [(34, 's'), (36, 's')])
c(p, 36, 'np', '/ˈænɪmlz/', '动物', '主语', [(35, 'cj'), (37, 'lv')])
c(p, 37, 'linkpres', '/ɑː/', '是', '系动词', [(33, 's', 'people plants and animals', 's'), (39, 'pv')])
c(p, 38, 'pron', '/ɔːl/', '全都（人、植物、动物三者）', '同位语', [(33, 's', 'people plants and animals', 's')])
c(p, 39, 'adj', '/kəˈnektɪd/', '连在一起的；有联系的', '表语', [(37, 'lv'), (33, 's', 'people plants and animals', 's')], 'be connected (with / to) … 和……连在一起', 'connect（连接）→ connected（连着的）→ connection（联系）')
c(p, 40, 'subj', '/wiː/', '我们（前面提到的人、植物和动物）', '主语', [(41, 'p')])
c(p, 41, 'vpres', '/niːd/', '需要', '谓语', [(40, 's'), (43, 'o', 'each other', 'o'), (45, 'pua', 'to live', 'pua')])
c(p, 42, 'recip', '/iːtʃ/', '彼此（each other）', '宾语', [(43, 'o', 'each other', 'o'), (41, 'p')], 'each other 彼此；互相')
c(p, 43, 'recip', '/ˈʌðə/', '彼此（each other）', '宾语', [(42, 'o', 'each other', 'o'), (41, 'p')], 'each other 彼此；互相')
c(p, 44, 'part', '/tə/', '（不定式符号，表目的）', '不定式', [(45, 'pua', 'to live', 'pua')])
c(p, 45, 'vinf', '/lɪv/', '活下去；生存', '目的状语', [(44, 'inf'), (41, 'p')])
c(p, 46, 'conj', '/ənd/', '而且', '连词', [(41, 'p'), (48, 'lv')])
c(p, 47, 'np', '/biːz/', '蜜蜂', '主语', [(48, 'lv'), (49, 'pv', 'one of the best examples', 'pv')])
c(p, 48, 'linkpres', '/ɑː/', '是', '系动词', [(47, 's'), (49, 'pv', 'one of the best examples', 'pv')])
c(p, 49, 'one', '/wʌn/', '……之一', '表语', [(50, 'pr'), (53, 'po', 'the best examples', 'po')], SUP1)
c(p, 50, 'prep', '/əv/', '……之中的', '介词', [(49, 'pv'), (53, 'po', 'the best examples', 'po')], SUP1)
c(p, 51, 'the', '/ðə/', '（最高级前面用 the）', '冠词', [(52, 'at'), (53, 'po')], SUP1)
c(p, 52, 'adjsup', '/best/', '最好的', '定语', [(53, 'po'), (51, 'art')], SUP1, 'good → better → best（不规则变化）')
c(p, 53, 'np', '/ɪɡˈzɑːmplz/', '例子', '介词宾语', [(50, 'pr'), (52, 'at'), (56, 'at', 'of this connection', 'at')], SUP1)
c(p, 54, 'prep', '/əv/', '……的', '介词', [(56, 'po', 'this connection', 'po'), (53, 'po')])
c(p, 55, 'dem', '/ðɪs/', '这（种）', '限定词', [(56, 'po')])
c(p, 56, 'n', '/kəˈnekʃn/', '联系', '介词宾语', [(54, 'pr'), (55, 'det')], wb='connect + -ion → connection（名词）')
# ── 第 2 段
p = 'p2'
VHA = 'very hard-working animals'
c(p, 0, 'np', '/biːz/', '蜜蜂', '主语', [(1, 'lv'), (4, 'pv', VHA, 'pv')])
c(p, 1, 'linkpres', '/ɑː/', '是', '系动词', [(0, 's'), (4, 'pv', VHA, 'pv')])
c(p, 2, 'adv', '/ˈveri/', '非常', '状语', [(3, 'at')])
c(p, 3, 'adj', '/ˌhɑːdˈwɜːkɪŋ/', '勤劳的；干活努力的', '定语', [(4, 'pv'), (2, 'ad')], wb='hard（努力地）+ working → hard-working（复合形容词）')
c(p, 4, 'np', '/ˈænɪmlz/', '动物', '表语', [(1, 'lv'), (3, 'at')])
c(p, 5, 'conj', '/ənd/', '而且', '连词', [(1, 'lv'), (9, 'lv')])
c(p, 6, 'poss', '/ðeə/', '它们的（蜜蜂的）', '限定词', [(8, 's'), (0, 'ref', 'Bees', 'ref')])
c(p, 7, 'adjsup', '/ˈɡreɪtɪst/', '最了不起的', '定语', [(8, 's'), (6, 'det')], 'their greatest work 它们最了不起的工作', 'great → greater → greatest（单音节词加 -est）')
c(p, 8, 'nu', '/wɜːk/', '工作；劳动', '主语', [(7, 'at'), (9, 'lv'), (10, 'pv')])
c(p, 9, 'linkpres', '/ɪz/', '是', '系动词', [(8, 's', 'their greatest work', 's'), (10, 'pv')])
c(p, 10, 'nu', '/ˌpɒləˈneɪʃən/', '传粉；授粉', '表语', [(9, 'lv'), (8, 's', 'their greatest work', 's')], wb='pollen（花粉）→ pollinate（传粉）→ pollination（名词）')
c(p, 11, 'prep', '/ɒn/', '在……中', '介词', [(13, 'po', 'one trip', 'po'), (16, 'p')], 'on one trip 一趟里；出去一趟')
c(p, 12, 'num', '/wʌn/', '一（趟）', '定语', [(13, 'po')], 'on one trip 一趟里；出去一趟')
c(p, 13, 'n', '/trɪp/', '（出去一趟的）行程', '介词宾语', [(11, 'pr'), (11, 'ta', 'On one trip', 'ta')], 'on one trip 一趟里；出去一趟')
c(p, 14, 'subj', '/ðeɪ/', '它们（蜜蜂）', '主语', [(16, 'p'), (0, 'ref', 'Bees', 'ref')])
c(p, 15, 'adv', '/ˈɒfn/', '常常', '状语', [(16, 'p')])
c(p, 16, 'vpres', '/ˈvɪzɪt/', '逐朵造访（花朵）', '谓语', [(14, 's'), (20, 'o', '50 to 100 flowers', 'o')])
c(p, 17, 'num', '/ˈfɪfti/ · fifty', '五十', '定语', [(20, 'o'), (19, 'at')], '50 to 100 五十到一百')
c(p, 18, 'prep', '/tə/', '到（50 到 100）', '介词', [(17, 'at'), (19, 'po')], '50 to 100 五十到一百')
c(p, 19, 'num', '/wʌn ˈhʌndrəd/ · one hundred', '一百', '介词宾语', [(20, 'o'), (17, 'at')], '50 to 100 五十到一百')
c(p, 20, 'np', '/ˈflaʊəz/', '花', '宾语', [(16, 'p'), (17, 'at', '50 to 100', 'at')])
c(p, 21, 'sub', '/əz/', '当……的时候（两件事同时发生）', '连词', [(24, 'avcl', 'As they fly from one flower to another', 'avcl'), (30, 'p')])
c(p, 22, 'subj', '/ðeɪ/', '它们（蜜蜂）', '主语', [(23, 'p')])
c(p, 23, 'vpres', '/flaɪ/', '飞', '谓语', [(22, 's'), (24, 'ad', 'from one flower to another', 'ad')])
c(p, 24, 'prep', '/frəm/', '从', '介词', [(26, 'po', 'one flower', 'po'), (27, 'pr')], FROMTO)
c(p, 25, 'num', '/wʌn/', '一（朵）', '定语', [(26, 'po')])
c(p, 26, 'n', '/ˈflaʊə/', '花', '介词宾语', [(24, 'pr'), (25, 'at')], FROMTO)
c(p, 27, 'prep', '/tə/', '到', '介词', [(28, 'po'), (24, 'pr')], FROMTO)
c(p, 28, 'pron', '/əˈnʌðə/', '另一朵（花）', '介词宾语', [(27, 'pr'), (26, 'ref', 'flower', 'ref')], FROMTO, 'an + other → another（另一个）')
c(p, 29, 'subj', '/ðeɪ/', '它们（蜜蜂）', '主语', [(30, 'p')])
c(p, 30, 'vpres', '/teɪk/', '带；携带', '谓语', [(29, 's'), (31, 'o'), (32, 'ad', 'with them', 'ad')], 'take … with sb 随身带着……')
c(p, 31, 'nu', '/ˈpɒlən/', '花粉', '宾语', [(30, 'p')], wb='pollen（花粉）→ pollination（传粉）')
c(p, 32, 'prep', '/wɪð/', '和……一起（with them 随它们一起）', '介词', [(33, 'po'), (30, 'p')], 'take … with sb 随身带着……')
c(p, 33, 'obj', '/ðəm/', '它们（蜜蜂自己）', '介词宾语', [(32, 'pr'), (29, 'ref', 'they', 'ref')])
c(p, 34, 'dem', '/ðɪs/', '这个', '限定词', [(35, 's')])
c(p, 35, 'n', '/ˈækʃn/', '行为（带着花粉飞来飞去）', '主语', [(34, 'det'), (36, 'p')], wb='act（行动）+ -ion → action')
c(p, 36, 'v3', '/helps/', '帮助', '谓语', [(35, 's'), (37, 'o'), (38, 'oc')], 'help sb / sth (to) do 帮……做……')
c(p, 37, 'np', '/plɑːnts/', '植物', '宾语', [(36, 'p'), (38, 'oc')], 'help sb / sth (to) do 帮……做……')
c(p, 38, 'v', '/ɡrəʊ/', '生长', '宾语补足语', [(36, 'p'), (37, 'o')], 'help sb / sth (to) do 帮……做……（这里省略了 to）')
c(p, 39, 'prep', '/ɪn/', '（in fact 事实上）', '介词', [(40, 'po'), (39, 'ind', 'In fact', 'ind')], 'in fact 事实上')
c(p, 40, 'n', '/fækt/', '事实', '介词宾语', [(39, 'pr'), (39, 'ind', 'In fact', 'ind')], 'in fact 事实上')
c(p, 41, 'prep', '/wɪˈðaʊt/', '没有（要是没有）', '介词', [(43, 'po', 'their work', 'po'), (41, 'ad', 'without their work', 'ad'), (55, 'p')], 'without … 没有……（这里表示条件：要是没有……就……）')
c(p, 42, 'poss', '/ðeə/', '它们的（蜜蜂的）', '限定词', [(43, 'po')])
c(p, 43, 'nu', '/wɜːk/', '工作；劳动', '介词宾语', [(41, 'pr'), (42, 'det')])
PC80 = 'about 80 per cent'
c(p, 44, 'adv', '/əˈbaʊt/', '大约', '状语', [(45, 'at'), (47, 's', PC80, 's')])
c(p, 45, 'num', '/ˈeɪti/ · eighty', '八十', '定语', [(47, 's', PC80, 's')], '80 per cent 百分之八十')
c(p, 46, 'npc', '/pə/', '（per cent 百分之……）', '主语', [(45, 'at'), (47, 's', PC80, 's')], '80 per cent 百分之八十', '英式写成 per cent，美式多写成 percent')
c(p, 47, 'npc', '/sent/', '（per cent 百分之……）', '主语', [(45, 'at'), (50, 'at', 'of the plants in the world', 'at'), (54, 'mv'), (55, 'p')], '80 per cent 百分之八十')
c(p, 48, 'prep', '/əv/', '……当中的', '介词', [(50, 'po', 'the plants', 'po'), (47, 's', PC80, 's')], '80 per cent of … ……的百分之八十')
c(p, 49, 'the', '/ðə/', '（特指：世界上的植物）', '冠词', [(50, 'po')])
c(p, 50, 'np', '/plɑːnts/', '植物', '介词宾语', [(48, 'pr'), (53, 'at', 'in the world', 'at')])
c(p, 51, 'prep', '/ɪn/', '在……上', '介词', [(53, 'po', 'the world', 'po'), (50, 'po')])
c(p, 52, 'the', '/ðə/', '（特指）', '冠词', [(53, 'po')])
c(p, 53, 'n', '/wɜːld/', '世界', '介词宾语', [(51, 'pr')])
c(p, 54, 'cannot', '/ˈkænɒt/', '不能', '情态动词', [(47, 's', PC80, 's'), (55, 'p')], wb='can + not → cannot（连写）')
c(p, 55, 'v', '/ɡrəʊ/', '生长', '谓语', [(54, 'mv'), (47, 's', PC80, 's')])
c(p, 56, 'prep', '/fə/', '因为', '介词', [(58, 'po', 'this reason', 'po'), (56, 'ra', 'For this reason', 'ra')], 'for this reason 因为这个原因；所以')
c(p, 57, 'dem', '/ðɪs/', '这个', '限定词', [(58, 'po')], 'for this reason 因为这个原因；所以')
c(p, 58, 'n', '/ˈriːzn/', '原因', '介词宾语', [(56, 'pr'), (57, 'det')], 'for this reason 因为这个原因；所以')
c(p, 59, 'quant', '/ˈmeni/', '许多', '定语', [(60, 's')])
c(p, 60, 'np', '/ˈsaɪəntɪsts/', '科学家', '主语', [(59, 'at'), (61, 'p')], wb='science（科学）→ scientist（科学家，-ist：做……的人）')
SUPB = 'that bees are the most important animals on this planet'
c(p, 61, 'vpres', '/bɪˈliːv/', '相信；认为', '谓语', [(60, 's'), (66, 'ocl', SUPB, 'ocl')])
c(p, 62, 'sub', '/ðət/', '（引出宾语从句，本身不译）', '引导词', [(61, 'p'), (66, 'ocl', SUPB, 'ocl')])
MIA = 'the most important animals'
SUPM = 'the most + 形容词：最……的（most + 多音节形容词构成最高级）'
c(p, 63, 'np', '/biːz/', '蜜蜂', '主语', [(64, 'lv'), (68, 'pv', MIA, 'pv')])
c(p, 64, 'linkpres', '/ɑː/', '是', '系动词', [(63, 's'), (68, 'pv', MIA, 'pv')])
c(p, 65, 'the', '/ðə/', '（最高级前面用 the）', '冠词', [(68, 'pv')], SUPM)
c(p, 66, 'advsup', '/məʊst/', '最', '状语', [(67, 'at')], SUPM, 'important 是多音节词，最高级用 most important，不加 -est')
c(p, 67, 'adj', '/ɪmˈpɔːtnt/', '重要的', '定语', [(68, 'pv'), (66, 'ad')], SUPM)
c(p, 68, 'np', '/ˈænɪmlz/', '动物', '表语', [(64, 'lv'), (67, 'at', 'the most important', 'at'), (71, 'at', 'on this planet', 'at')], SUPM)
c(p, 69, 'prep', '/ɒn/', '在……上', '介词', [(71, 'po', 'this planet', 'po'), (68, 'pv')], 'on this planet 在这个星球上（说出比较的范围）')
c(p, 70, 'dem', '/ðɪs/', '这个', '限定词', [(71, 'po')])
c(p, 71, 'n', '/ˈplænɪt/', '星球（这里指地球）', '介词宾语', [(69, 'pr'), (70, 'det')])
# ── 第 3 段
p = 'p3'
MIN = 'one of the most interesting animals'
c(p, 0, 'np', '/biːz/', '蜜蜂', '主语', [(1, 'lv'), (3, 'pv', MIN, 'pv')])
c(p, 1, 'linkpres', '/ɑː/', '是', '系动词', [(0, 's'), (3, 'pv', MIN, 'pv')])
c(p, 2, 'adv', '/ˈɔːlsəʊ/', '也', '状语', [(1, 'lv')])
c(p, 3, 'one', '/wʌn/', '……之一', '表语', [(4, 'pr'), (8, 'po', 'the most interesting animals', 'po')], SUP1)
c(p, 4, 'prep', '/əv/', '……之中的', '介词', [(3, 'pv'), (8, 'po', 'the most interesting animals', 'po')], SUP1)
c(p, 5, 'the', '/ðə/', '（最高级前面用 the）', '冠词', [(8, 'po')], SUP1)
c(p, 6, 'advsup', '/məʊst/', '最', '状语', [(7, 'at')], SUP1, 'interesting 是多音节词，最高级用 most interesting，不加 -est')
c(p, 7, 'adj', '/ˈɪntrəstɪŋ/', '有趣的', '定语', [(8, 'po'), (6, 'ad')], SUP1, 'interesting → most interesting（在形容词前加 most）')
c(p, 8, 'np', '/ˈænɪmlz/', '动物', '介词宾语', [(4, 'pr'), (7, 'at', 'the most interesting', 'at'), (11, 'at', 'in the world', 'at')], SUP1)
c(p, 9, 'prep', '/ɪn/', '在……上', '介词', [(11, 'po', 'the world', 'po'), (8, 'po')], 'in the world 在世界上（说出比较的范围）')
c(p, 10, 'the', '/ðə/', '（特指）', '冠词', [(11, 'po')])
c(p, 11, 'n', '/wɜːld/', '世界', '介词宾语', [(9, 'pr')])
c(p, 12, 'prep', '/fə/', '（for example 例如）', '介词', [(13, 'po'), (12, 'ind', 'For example', 'ind')], 'for example 例如')
c(p, 13, 'n', '/ɪɡˈzɑːmpl/', '例子', '介词宾语', [(12, 'pr'), (12, 'ind', 'For example', 'ind')], 'for example 例如')
c(p, 14, 'subj', '/ðeɪ/', '它们（蜜蜂）', '主语', [(15, 'p'), (0, 'ref', 'Bees', 'ref')])
c(p, 15, 'vpres', '/wɜːk/', '干活；工作', '谓语', [(14, 's'), (16, 'ad'), (17, 'ad'), (18, 'pua', 'to make their homes', 'pua')], 'work hard 努力干活')
c(p, 16, 'adv', '/hɑːd/', '努力地', '状语', [(15, 'p')], 'work hard 努力干活')
c(p, 17, 'adv', '/təˈɡeðə/', '一起', '状语', [(15, 'p')])
c(p, 18, 'part', '/tə/', '（不定式符号，表目的）', '不定式', [(18, 'pua', 'to make their homes', 'pua')])
c(p, 19, 'vinf', '/meɪk/', '建造；做', '目的状语', [(18, 'inf'), (21, 'o', 'their homes', 'o')])
c(p, 20, 'poss', '/ðeə/', '它们的', '限定词', [(21, 'o')])
c(p, 21, 'np', '/həʊmz/', '家；住处（这里指蜂巢）', '宾语', [(19, 'pua'), (20, 'det')])
IOT = 'in order to do 为了做……（表示目的）'
c(p, 22, 'prep', '/ɪn/', '（in order to 合起来表示“为了”）', '介词', [(22, 'pua', 'In order to store honey', 'pua'), (28, 'p')], IOT)
c(p, 23, 'n', '/ˈɔːdə/', '（in order to 合起来表示“为了”）', '介词宾语', [(22, 'pua', 'In order to store honey', 'pua'), (28, 'p')], IOT)
c(p, 24, 'part', '/tə/', '（引出表示目的的 store honey）', '不定式', [(22, 'pua', 'In order to store honey', 'pua'), (28, 'p')], IOT)
c(p, 25, 'vinf', '/stɔː/', '储存', '目的状语', [(26, 'o'), (28, 'p')], IOT)
c(p, 26, 'nu', '/ˈhʌni/', '蜂蜜', '宾语', [(25, 'pua')])
c(p, 27, 'subj', '/ðeɪ/', '它们（蜜蜂）', '主语', [(28, 'p')])
c(p, 28, 'vpres', '/kriˈeɪt/', '造出；创造', '谓语', [(27, 's'), (29, 'o'), (22, 'pua', 'In order to store honey', 'pua')])
c(p, 29, 'np', '/ˈhʌnikəʊmz/', '蜂房（由六边形巢室组成的巢脾）', '宾语', [(28, 'p')], wb='honey（蜂蜜）+ comb（巢脾）→ honeycomb（复合名词）')
AIT = 'Another interesting thing about bees'
c(p, 30, 'dem', '/əˈnʌðə/', '另一个', '限定词', [(32, 's')])
c(p, 31, 'adj', '/ˈɪntrəstɪŋ/', '有趣的', '定语', [(32, 's')])
c(p, 32, 'n', '/θɪŋ/', '事情', '主语', [(30, 'det'), (31, 'at'), (34, 'at', 'about bees', 'at'), (35, 'lv'), (36, 'pcl', 'how they communicate', 'pcl')])
c(p, 33, 'prep', '/əˈbaʊt/', '关于', '介词', [(34, 'po'), (32, 's')])
c(p, 34, 'np', '/biːz/', '蜜蜂', '介词宾语', [(33, 'pr')])
c(p, 35, 'linkpres', '/ɪz/', '是', '系动词', [(32, 's', AIT, 's'), (36, 'pcl', 'how they communicate', 'pcl')])
c(p, 36, 'wh', '/haʊ/', '怎样（引出表语从句）', '引导词', [(35, 'lv'), (36, 'pcl', 'how they communicate', 'pcl')])
c(p, 37, 'subj', '/ðeɪ/', '它们（蜜蜂）', '主语', [(38, 'p')])
c(p, 38, 'vpres', '/kəˈmjuːnɪkeɪt/', '交流；沟通', '谓语', [(37, 's'), (36, 'pcl', 'how they communicate', 'pcl')], wb='communicate → communication（交流，名词）')
WHC = 'When a bee finds new food'
c(p, 39, 'sub', '/wen/', '当……的时候', '连词', [(39, 'avcl', WHC, 'avcl'), (46, 'p')])
c(p, 40, 'a', '/ə/', '一（只）', '冠词', [(41, 's')])
c(p, 41, 'n', '/biː/', '蜜蜂', '主语', [(40, 'art'), (42, 'p')])
c(p, 42, 'v3', '/faɪndz/', '找到', '谓语', [(41, 's'), (44, 'o', 'new food', 'o')])
c(p, 43, 'adj', '/njuː/', '新的', '定语', [(44, 'o')])
c(p, 44, 'nu', '/fuːd/', '食物', '宾语', [(42, 'p'), (43, 'at')])
c(p, 45, 'subj', '/ɪt/', '它（找到新食物的那只蜜蜂）', '主语', [(46, 'p'), (41, 'ref', 'a bee', 'ref')])
c(p, 46, 'v3', '/ˈjuːzɪz/', '用', '谓语', [(45, 's'), (48, 'o', 'a dance', 'o'), (49, 'pua', 'to tell the others', 'pua')], 'use … to do 用……来做……')
c(p, 47, 'a', '/ə/', '一（支）', '冠词', [(48, 'o')])
c(p, 48, 'n', '/dɑːns/', '舞蹈', '宾语', [(46, 'p'), (47, 'art')], 'use … to do 用……来做……')
WHF = 'where and how far away the food is'
c(p, 49, 'part', '/tə/', '（不定式符号，表目的）', '不定式', [(49, 'pua', 'to tell the others', 'pua')])
c(p, 50, 'vinf', '/tel/', '告诉', '目的状语', [(52, 'io', 'the others', 'io'), (56, 'do', WHF, 'do')], 'tell sb sth 告诉某人某事')
c(p, 51, 'the', '/ðə/', '（特指：其余那些蜜蜂）', '冠词', [(52, 'io')])
c(p, 52, 'indef', '/ˈʌðəz/', '其他的（蜜蜂）', '间接宾语', [(50, 'pua'), (51, 'art')], 'tell sb sth 告诉某人某事')
c(p, 53, 'wh', '/weə/', '在哪里（引出宾语从句）', '引导词', [(56, 'ocl', WHF, 'ocl'), (50, 'pua')])
c(p, 54, 'conj', '/ənd/', '和', '连词', [(53, 'iw'), (55, 'iw')])
c(p, 55, 'wh', '/haʊ/', '（how far away 问距离）多远', '引导词', [(56, 'pv'), (56, 'ocl', WHF, 'ocl')], 'how far (away) 多远')
c(p, 56, 'adv', '/fɑː/', '远', '表语', [(55, 'iw'), (60, 'lv')], 'how far (away) 多远')
c(p, 57, 'adv', '/əˈweɪ/', '在远处', '表语', [(56, 'pv'), (60, 'lv')], 'far away 很远')
c(p, 58, 'the', '/ðə/', '（特指：那份新食物）', '冠词', [(59, 's')])
c(p, 59, 'nu', '/fuːd/', '食物', '主语', [(58, 'art'), (60, 'lv')])
c(p, 60, 'linkpres', '/ɪz/', '在；是', '系动词', [(59, 's'), (55, 'pv', 'how far away', 'pv')])
# ── 第 4 段
p = 'p4'
PIP = 'play a part in … 在……中起作用（an important part：重要的作用）'
c(p, 0, 'np', '/biːz/', '蜜蜂', '主语', [(1, 'p')])
c(p, 1, 'vpres', '/pleɪ/', '起（作用）', '谓语', [(0, 's'), (4, 'o', 'an important part', 'o'), (7, 'ad', 'in the ecosystem', 'ad')], PIP)
c(p, 2, 'a', '/ən/', '一个', '冠词', [(4, 'o')], PIP)
c(p, 3, 'adj', '/ɪmˈpɔːtnt/', '重要的', '定语', [(4, 'o')], PIP)
c(p, 4, 'n', '/pɑːt/', '作用', '宾语', [(1, 'p'), (3, 'at')], PIP)
c(p, 5, 'prep', '/ɪn/', '在……中', '介词', [(7, 'po', 'the ecosystem', 'po'), (1, 'p')], PIP)
c(p, 6, 'the', '/ðə/', '（特指）', '冠词', [(7, 'po')])
c(p, 7, 'n', '/ˈiːkəʊsɪstəm/', '生态系统', '介词宾语', [(5, 'pr'), (10, 'at', 'of our planet', 'at')], wb='eco-（生态）+ system（系统）→ ecosystem')
c(p, 8, 'prep', '/əv/', '……的', '介词', [(10, 'po', 'our planet', 'po'), (7, 'po')])
c(p, 9, 'poss', '/ˈaʊə/', '我们的', '限定词', [(10, 'po')])
c(p, 10, 'n', '/ˈplænɪt/', '星球（这里指地球）', '介词宾语', [(8, 'pr'), (9, 'det')])
NOB = 'the number of bees'
c(p, 11, 'however', '/haʊˈevə/', '然而；可是（转到问题上）', '状语', [(16, 'p', 'is dropping', 'p')])
c(p, 12, 'the', '/ðə/', '（特指）', '冠词', [(13, 's')], 'the number of … ……的数量（作主语时谓语用单数）')
c(p, 13, 'n', '/ˈnʌmbə/', '数量', '主语', [(12, 'art'), (15, 'at', 'of bees', 'at'), (16, 'aux'), (17, 'p')], 'the number of … ……的数量（作主语时谓语用单数）')
c(p, 14, 'prep', '/əv/', '……的', '介词', [(15, 'po'), (13, 's')], 'the number of … ……的数量（作主语时谓语用单数）')
c(p, 15, 'np', '/biːz/', '蜜蜂', '介词宾语', [(14, 'pr')])
c(p, 16, 'auxprog', '/ɪz/', '（和 dropping 一起构成现在进行时）', '助动词', [(13, 's', NOB, 's'), (17, 'p')], 'is + 动词 -ing：现在进行时（正在……）')
c(p, 17, 'vprog', '/ˈdrɒpɪŋ/', '下降；减少', '谓语', [(16, 'aux'), (13, 's', NOB, 's')], 'is + 动词 -ing：现在进行时（正在……）', 'drop → dropping（双写 p 再加 -ing）')
c(p, 18, 'conj', '/ənd/', '而且', '连词', [(17, 'p'), (20, 'lv')])
c(p, 19, 'np', '/ˈsaɪəntɪsts/', '科学家', '主语', [(20, 'lv'), (21, 'pv')])
c(p, 20, 'linkpres', '/ɑː/', '是', '系动词', [(19, 's'), (21, 'pv')])
c(p, 21, 'adj', '/ˈwʌrid/', '担心的；发愁的', '表语', [(20, 'lv'), (19, 's')], wb='worry（担心）→ worried（人感到担心的）')
c(p, 22, 'np', '/biːz/', '蜜蜂', '主语', [(23, 'p')])
c(p, 23, 'vpres', '/niːd/', '需要', '谓语', [(22, 's'), (25, 'o', 'our help', 'o')])
c(p, 24, 'poss', '/ˈaʊə/', '我们的', '限定词', [(25, 'o')])
c(p, 25, 'nu', '/help/', '帮助', '宾语', [(23, 'p'), (24, 'det')])
c(p, 26, 'conj', '/ənd/', '而且', '连词', [(23, 'p'), (28, 'p')])
c(p, 27, 'there', '/ðeə/', '（引出“有……”的存在句，本身不译）', '引导词', [(28, 'p'), (30, 's', 'a lot', 's')], THEREBE)
c(p, 28, 'bethere', '/ɪz/', '有', '谓语', [(27, 'iw'), (30, 's', 'a lot', 's')], THEREBE)
c(p, 29, 'a', '/ə/', '（a lot 很多）', '冠词', [(30, 's')], 'a lot 很多（这里指很多事）')
c(p, 30, 'indef', '/lɒt/', '很多（事）', '主语', [(29, 'art'), (31, 'rcl', 'we can do', 'rcl')], 'a lot 很多（这里指很多事）')
c(p, 31, 'subj', '/wiː/', '我们', '主语', [(32, 'mv'), (33, 'p'), (31, 'rcl', 'we can do', 'rcl')])
c(p, 32, 'modal', '/kæn/', '能；可以', '情态动词', [(31, 's'), (33, 'p')])
c(p, 33, 'v', '/duː/', '做', '谓语', [(32, 'mv'), (30, 'ant', 'a lot', 'ant')], '定语从句 we can do 修饰 a lot，省略了关系词 that')
WYC = 'what you can do'
c(p, 34, 'vimp', '/θɪŋk/', '想；考虑', '谓语', [(35, 'pr'), (36, 'ocl', WYC, 'ocl')], 'think about … 考虑……')
c(p, 35, 'prep', '/əˈbaʊt/', '关于', '介词', [(34, 'p'), (36, 'ocl', WYC, 'ocl')], 'think about … 考虑……')
c(p, 36, 'whp', '/wɒt/', '什么（指你能做的事）', '宾语', [(39, 'p'), (35, 'pr')])
c(p, 37, 'subj', '/juː/', '你（读者）', '主语', [(38, 'mv'), (39, 'p')])
c(p, 38, 'modal', '/kæn/', '能；可以', '情态动词', [(37, 's'), (39, 'p')])
c(p, 39, 'v', '/duː/', '做', '谓语', [(38, 'mv'), (36, 'o'), (44, 'pua', 'to protect one of the most amazing animals on earth', 'pua')])
MAA = 'one of the most amazing animals'
c(p, 40, 'part', '/tə/', '（不定式符号，表目的）', '不定式', [(44, 'pua', 'to protect one of the most amazing animals on earth', 'pua')])
c(p, 41, 'vinf', '/prəˈtekt/', '保护', '目的状语', [(40, 'inf'), (42, 'o', MAA, 'o')], wb='protect → protection（保护，名词）')
c(p, 42, 'one', '/wʌn/', '……之一', '宾语', [(41, 'pua'), (47, 'po', 'the most amazing animals', 'po')], SUP1)
c(p, 43, 'prep', '/əv/', '……之中的', '介词', [(42, 'o'), (47, 'po', 'the most amazing animals', 'po')], SUP1)
c(p, 44, 'the', '/ðə/', '（最高级前面用 the）', '冠词', [(47, 'po')], SUP1)
c(p, 45, 'advsup', '/məʊst/', '最', '状语', [(46, 'at')], SUP1, 'amazing 是多音节词，最高级用 most amazing，不加 -est')
c(p, 46, 'adj', '/əˈmeɪzɪŋ/', '神奇的；令人惊叹的', '定语', [(47, 'po'), (45, 'ad')], SUP1, 'amazing → most amazing（在形容词前加 most）')
c(p, 47, 'np', '/ˈænɪmlz/', '动物', '介词宾语', [(43, 'pr'), (46, 'at', 'the most amazing', 'at'), (49, 'at', 'on earth', 'at')], SUP1)
c(p, 48, 'prep', '/ɒn/', '在……上', '介词', [(49, 'po'), (47, 'po')], 'on earth 在地球上（说出比较的范围）')
c(p, 49, 'nu', '/ɜːθ/', '地球', '介词宾语', [(48, 'pr')], 'on earth 在地球上（earth 前常不加 the）')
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
PM = {'n.': 'noun', 'v.': 'verb', 'adj.': 'adj', 'adv.': 'adv', 'prep.': 'prep', 'pron.': 'pron', 'conj.': 'conj', 'phr.': 'phr', 'det.': 'det', 'num.': 'num', 'aux.': 'verb', 'part.': 'part'}
CARDS = {pk: {k: {'pos': PM[v[2]], 'role': v[3], 'scene': '', 'links': []} for k, v in P[pk]['note'].items()} for pk in P}
json.dump(CARDS, open(os.path.join(D, 'cards.json'), 'w'), ensure_ascii=False, indent=1)
exec(open(os.path.join(D, 'mk_ent.py')).read())
