"""u5world 的词卡（wordcards.json，逐词五行）、旧格式词卡（cards.json）、entmap.json、exercise.json。改了重跑：python3 mk_data.py
词卡逐词手写在下面（不是程序拼的）；脚本只负责装进 json。成分标签照 tools/reading/成分标签统一记录.md 的最终标签。"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
ns = {}; exec(open(os.path.join(D, 'paras_def.py')).read(), ns); P = ns['P']
PL = {'n': ('noun', 'Noun · 可数名词'), 'np': ('noun', 'Noun (Plural) · 可数名词复数'), 'nu': ('noun', 'Noun (Uncountable) · 不可数名词'), 'ncol': ('noun', 'Noun (Plural) · 集合名词（复数意义）'),
      'nmod': ('noun', 'Noun as Modifier · 名词作定语'), 'place': ('noun', 'Proper Noun (Place) · 专有名词（地名）'), 'country': ('noun', 'Proper Noun (Place) · 专有名词（国名）'), 'pnmod': ('noun', 'Proper Noun as Modifier · 专有名词作定语'),
      'cmpn': ('noun', 'Compound Noun · 复合名词'), 'v': ('verb', 'Verb · 动词'), 'vpres': ('verb', 'Verb · 动词（一般现在时）'), 'ving': ('verb', 'Verb (-ing) · 现在分词（进行时）'), 'link': ('verb', 'Linking Verb · 系动词（be）'),
      'aux': ('aux', 'Auxiliary Verb · 助动词（现在进行时）'), 'adj': ('adj', 'Adjective · 形容词'), 'adv': ('adv', 'Adverb · 副词'), 'advp': ('adv', 'Adverbial Particle · 副词小品词'), 'prep': ('prep', 'Preposition · 介词'),
      'subj': ('pron', 'Subject Pronoun · 主格代词'), 'qpron': ('pron', 'Interrogative Pronoun · 疑问代词'), 'indef': ('pron', 'Indefinite Pronoun · 不定代词'), 'its': ('pron', 'Pronoun + be · It is 的缩写'),
      'the': ('det', 'Definite Article · 定冠词'), 'a': ('det', 'Indefinite Article · 不定冠词'), 'quant': ('det', 'Quantifier · 数量限定词'), 'poss': ('det', 'Possessive Determiner · 形容词性物主代词'), 'dem': ('det', 'Determiner · 指示代词'),
      'conj': ('conj', 'Coordinating Conjunction · 并列连词'), 'but': ('conj', 'Coordinating Conjunction · 并列连词（表转折）'), 'part': ('part', 'Infinitive Marker · 不定式符号'), 'punct': ('punct', 'Punctuation · 标点符号')}
S = {'s': 'subject · 主语', 'p': 'predicate · 谓语', 'o': 'object · 宾语', 'pv': 'predicative · 表语', 'at': 'attribute · 定语', 'ad': 'adverbial · 状语', 'ta': 'time adverbial · 时间状语', 'pa': 'place adverbial · 地点状语',
     'ma': 'manner adverbial · 方式状语', 'pu': 'purpose adverbial · 目的状语', 'lv': 'linking verb · 系动词', 'aux': 'auxiliary verb · 助动词', 'pr': 'preposition · 介词', 'po': 'object of a preposition · 介词宾语',
     'cj': 'conjunction · 连词', 'art': 'article · 冠词', 'det': 'determiner · 限定词', 'pt': 'particle · 小品词', 'ap': 'appositive · 同位语', 'ref': 'referent · 指代对象', 'inf': 'infinitive · 不定式'}
ZH = {k: v.split(' · ')[1] for k, v in S.items()}
WC = {}
def c(p, i, w, pos, ipa, mean, se, lk=(), ch=None, wb=None, **kw):
    pk, pl = PL[pos]; d = {'w': w, 'pos': pk, 'posL': pl, 'ipa': ipa, 'mean': mean, 'se': se, 'lk': []}
    for q in lk:
        r = [q[0], S[q[1]]]
        if len(q) > 2: r += [q[2], ZH[q[3]] if q[3] in ZH else q[3]]
        d['lk'].append(r)
    if ch: d['ch'] = ch
    if wb: d['wb'] = wb
    d.update(kw); WC.setdefault(p, {})[str(i)] = d
PROG = 'be + doing：现在进行时（此刻正在做、还没做完）'
# ── 第 1 段
p = 'p1'
c(p, 0, 'What', 'qpron', '/wɒt/', '什么', '主语', [(2, 'p')], 'What is happening? 正在发生什么？')
c(p, 1, 'is', 'aux', '/ɪz/', '（正在，构成进行时）', '助动词', [(2, 'p'), (0, 's')], PROG)
c(p, 2, 'happening', 'ving', '/ˈhæpənɪŋ/', '发生', '谓语', [(0, 's'), (1, 'aux'), (11, 'ta', 'right now', 'ta')], 'What is happening? 正在发生什么？', 'happen + -ing')
c(p, 3, 'in', 'prep', '/ɪn/', '在……里', '介词', [(6, 'po', 'different time zones', 'po')])
c(p, 4, 'different', 'adj', '/ˈdɪfrənt/', '不同的', '定语', [(6, 'po')])
c(p, 5, 'time', 'nmod', '/taɪm/', '时间', '定语', [(6, 'po')], 'time zone 时区')
c(p, 6, 'zones', 'np', '/zəʊnz/', '区域（time zones：时区）', '介词宾语', [(3, 'pr'), (4, 'at'), (5, 'at')], 'time zone 时区', 'zone 的复数')
c(p, 7, 'around', 'prep', '/əˈraʊnd/', '遍及，在……各处', '介词', [(9, 'po', 'the world', 'po')], 'around the world 在世界各地')
c(p, 8, 'the', 'the', '/ðə/', '（特指）这个', '冠词', [(9, 'po')])
c(p, 9, 'world', 'n', '/wɜːld/', '世界', '介词宾语', [(7, 'pr')], 'around the world 在世界各地')
c(p, 10, 'right', 'adv', '/raɪt/', '正好，就（加强语气）', '时间状语', [(11, 'ta'), (2, 'p')], 'right now 此刻，就在现在')
c(p, 11, 'now?', 'adv', '/naʊ/', '现在', '时间状语', [(10, 'ta'), (2, 'p')], 'right now 此刻，就在现在')
c(p, 12, 'What', 'qpron', '/wɒt/', '什么', '宾语', [(15, 'p'), (14, 's')], 'What are … doing? ……正在做什么？')
c(p, 13, 'are', 'aux', '/ɑː/', '（正在，构成进行时；问句里提到主语前面）', '助动词', [(15, 'p'), (14, 's')], PROG)
c(p, 14, 'people', 'ncol', '/ˈpiːpl/', '人们', '主语', [(13, 'aux'), (15, 'p')])
c(p, 15, 'doing', 'ving', '/ˈduːɪŋ/', '做', '谓语', [(14, 's'), (12, 'o'), (17, 'pa', 'in different places', 'pa')], 'What are … doing? ……正在做什么？', 'do + -ing')
c(p, 16, 'in', 'prep', '/ɪn/', '在……里', '介词', [(18, 'po', 'different places', 'po')])
c(p, 17, 'different', 'adj', '/ˈdɪfrənt/', '不同的', '定语', [(18, 'po')])
c(p, 18, 'places?', 'np', '/ˈpleɪsɪz/', '地方', '介词宾语', [(16, 'pr')], wb='place 的复数')
c(p, 19, 'It’s ____', 'its', '/ɪts/', '现在是（后面空着的是钟点：晚上 8 点）', '主语＋系动词', [(21, 'pa', 'in Chongqing China', 'pa')], 'It’s + 钟点 现在是……点（it 指时间）', 'it is → it’s', head='It’s')
c(p, 20, 'in', 'prep', '/ɪn/', '在（城市里）', '介词', [(21, 'po', 'Chongqing China', 'po')])
c(p, 21, 'Chongqing,', 'place', '/ˌtʃʊŋˈtʃɪŋ/', '重庆', '介词宾语', [(20, 'pr'), (22, 'ap')], 'Chongqing, China 中国重庆（小地方在前，大地方在后）')
c(p, 22, 'China.', 'country', '/ˈtʃaɪnə/', '中国（重庆所在的国家）', '同位语', [(21, 'po')], 'Chongqing, China 中国重庆（小地方在前，大地方在后）')
c(p, 23, 'Some', 'quant', '/sʌm/', '一些', '限定词', [(24, 's')], 'Some … But others … 有的……另一些……')
c(p, 24, 'people', 'ncol', '/ˈpiːpl/', '人', '主语', [(25, 'aux'), (26, 'p')], 'Some … But others … 有的……另一些……')
c(p, 25, 'are', 'aux', '/ɑː/', '（正在，构成进行时）', '助动词', [(26, 'p'), (24, 's')], PROG)
c(p, 26, 'rushing', 'ving', '/ˈrʌʃɪŋ/', '急急忙忙地赶', '谓语', [(24, 's'), (28, 'pu', 'to get home', 'pu'), (31, 'ad', 'from work', 'ad')], 'rush to do sth. 急着去做某事', 'rush + -ing')
c(p, 27, 'to', 'part', '/tə/', '引出表示目的的不定式 to get home', '不定式符号', [(28, 'inf', 'to get home', 'pu'), (26, 'p')])
c(p, 28, 'get', 'v', '/ɡet/', '到达（get home：到家）', '目的状语', [(26, 'p'), (29, 'ad')], 'get home 到家')
c(p, 29, 'home', 'adv', '/həʊm/', '到家，回家', '状语', [(28, 'pu')], 'get home 到家（home 前不加 to）')
c(p, 30, 'from', 'prep', '/frəm/', '从', '介词', [(31, 'po')], 'get home from work 下班回家')
c(p, 31, 'work.', 'nu', '/wɜːk/', '工作（的地方）', '介词宾语', [(30, 'pr')], 'get home from work 下班回家')
c(p, 32, 'But', 'but', '/bʌt/', '但是', '连词', [(33, 's')], 'Some … But others … 有的……另一些……')
c(p, 33, 'others', 'indef', '/ˈʌðəz/', '另一些人', '主语', [(34, 'lv'), (37, 'pv', 'in a hurry', 'pv'), (24, 's', 'Some people', 's')], 'Some … But others … 有的……另一些……', 'others = other people，泛指另外一些人')
c(p, 34, 'are', 'link', '/ɑː/', '是（处在……状态）', '系动词', [(33, 's'), (37, 'pv', 'in a hurry', 'pv')])
c(p, 35, 'not', 'adv', '/nɒt/', '不', '状语', [(34, 'lv')])
c(p, 36, 'in', 'prep', '/ɪn/', '处在（某种状态）', '介词', [(38, 'po', 'a hurry', 'po')], 'be in a hurry 赶时间；not in a hurry 不着急')
c(p, 37, 'a', 'a', '/ə/', '（不译）', '冠词', [(38, 'po')])
c(p, 38, 'hurry!', 'n', '/ˈhʌri/', '匆忙', '介词宾语', [(36, 'pr')], 'be in a hurry 赶时间；not in a hurry 不着急')
c(p, 39, 'They', 'subj', '/ðeɪ/', '他们（不着急的那些人）', '主语', [(33, 'ref'), (41, 'p')])
c(p, 40, 'are', 'aux', '/ɑː/', '（正在，构成进行时）', '助动词', [(41, 'p'), (39, 's')], PROG)
c(p, 41, 'enjoying', 'ving', '/ɪnˈdʒɔɪɪŋ/', '欣赏，享受', '谓语', [(39, 's'), (43, 'o', 'the city', 'o'), (45, 'ta', 'at night', 'ta')], 'enjoy sth. 欣赏、享受某物', 'enjoy + -ing')
c(p, 42, 'the', 'the', '/ðə/', '（特指）这座', '冠词', [(43, 'o')])
c(p, 43, 'city', 'n', '/ˈsɪti/', '城市', '宾语', [(41, 'p')])
c(p, 44, 'at', 'prep', '/æt/', '在（某个时候）', '介词', [(45, 'po')], 'at night 在夜里')
c(p, 45, 'night.', 'nu', '/naɪt/', '夜里', '介词宾语', [(44, 'pr')], 'at night 在夜里')
c(p, 46, 'Lights', 'np', '/laɪts/', '灯，灯光', '主语', [(47, 'aux'), (48, 'p')], wb='light 的复数')
c(p, 47, 'are', 'aux', '/ɑː/', '（正在，构成进行时）', '助动词', [(48, 'p'), (46, 's')], PROG)
c(p, 48, 'shining', 'ving', '/ˈʃaɪnɪŋ/', '照耀，发光', '谓语', [(46, 's'), (49, 'ma'), (52, 'pa', 'across the city', 'pa')], wb='shine 去 e 加 -ing')
c(p, 49, 'brightly', 'adv', '/ˈbraɪtli/', '明亮地', '方式状语', [(48, 'p')], wb='bright + -ly → 副词')
c(p, 50, 'across', 'prep', '/əˈkrɒs/', '遍布（从这头到那头）', '介词', [(52, 'po', 'the city', 'po'), (48, 'p')], 'across the city 遍布全城')
c(p, 51, 'the', 'the', '/ðə/', '（特指）这座', '冠词', [(52, 'po')])
c(p, 52, 'city,', 'n', '/ˈsɪti/', '城市', '介词宾语', [(50, 'pr')], 'across the city 遍布全城')
c(p, 53, 'and', 'conj', '/ænd/', '并且（同一时刻还有另一件事）', '连词', [(48, 'p'), (57, 'p')])
c(p, 54, 'colourful', 'adj', '/ˈkʌləfl/', '五颜六色的', '定语', [(55, 's')], wb='colour + -ful；美式拼写 colorful')
c(p, 55, 'boats', 'np', '/bəʊts/', '船', '主语', [(56, 'aux'), (57, 'p')], wb='boat 的复数')
c(p, 56, 'are', 'aux', '/ɑː/', '（正在，构成进行时）', '助动词', [(57, 'p'), (55, 's')], PROG)
c(p, 57, 'moving', 'ving', '/ˈmuːvɪŋ/', '移动，行驶', '谓语', [(55, 's'), (58, 'ma'), (61, 'pa', 'down the river', 'pa')], wb='move 去 e 加 -ing')
c(p, 58, 'slowly', 'adv', '/ˈsləʊli/', '慢慢地', '方式状语', [(57, 'p')], wb='slow + -ly → 副词')
c(p, 59, 'down', 'prep', '/daʊn/', '沿着（顺流而下）', '介词', [(61, 'po', 'the river', 'po'), (57, 'p')], 'down the river 顺江而下')
c(p, 60, 'the', 'the', '/ðə/', '（特指）这条', '冠词', [(61, 'po')])
c(p, 61, 'river.', 'n', '/ˈrɪvə/', '江，河', '介词宾语', [(59, 'pr')], 'down the river 顺江而下')
c(p, 62, 'People', 'ncol', '/ˈpiːpl/', '人们', '主语', [(63, 'aux'), (64, 'p')])
c(p, 63, 'are', 'aux', '/ɑː/', '（正在，构成进行时）', '助动词', [(64, 'p'), (62, 's')], PROG)
c(p, 64, 'eating', 'ving', '/ˈiːtɪŋ/', '吃', '谓语', [(62, 's'), (66, 'o', 'delicious food', 'o')], wb='eat + -ing')
c(p, 65, 'delicious', 'adj', '/dɪˈlɪʃəs/', '美味的', '定语', [(66, 'o')])
c(p, 66, 'food,', 'nu', '/fuːd/', '食物', '宾语', [(64, 'p'), (69, 'at', 'such as Chongqing hot pot and noodles', 'at')])
c(p, 67, 'such', 'prep', '/sʌtʃ/', '与 as 合用，表示“比如”', '介词', [(68, 'pr'), (70, 'po', 'Chongqing hot pot', 'po'), (73, 'po')], 'such as 比如（举例）')
c(p, 68, 'as', 'prep', '/æz/', '与 such 合用，表示“比如”', '介词', [(67, 'pr'), (70, 'po', 'Chongqing hot pot', 'po'), (73, 'po')], 'such as 比如（举例）')
c(p, 69, 'Chongqing', 'pnmod', '/ˌtʃʊŋˈtʃɪŋ/', '重庆（的）', '定语', [(70, 'po', 'hot pot', 'po')], 'Chongqing hot pot 重庆火锅')
c(p, 70, 'hot', 'cmpn', '/ˈhɒt pɒt/', '火锅', '介词宾语', [(67, 'pr', 'such as', 'pr'), (69, 'at')], 'Chongqing hot pot 重庆火锅', 'hot（热的）+ pot（锅）', grp=[70, 71], head='hot pot')
c(p, 71, 'pot', 'cmpn', '/ˈhɒt pɒt/', '火锅', '介词宾语', [(67, 'pr', 'such as', 'pr'), (69, 'at')], 'Chongqing hot pot 重庆火锅', 'hot（热的）+ pot（锅）', grp=[70, 71], head='hot pot')
c(p, 72, 'and', 'conj', '/ænd/', '和', '连词', [(70, 'po', 'Chongqing hot pot', 'po'), (73, 'po')])
c(p, 73, 'noodles.', 'np', '/ˈnuːdlz/', '面条', '介词宾语', [(67, 'pr', 'such as', 'pr'), (72, 'cj')], wb='noodle 的复数（面条一般用复数）')
# ── 第 2 段
p = 'p2'
c(p, 0, 'In', 'prep', '/ɪn/', '在（城市里）', '介词', [(1, 'po', 'Nairobi Kenya', 'po')])
c(p, 1, 'Nairobi,', 'place', '/naɪˈrəʊbi/', '内罗毕（肯尼亚首都）', '介词宾语', [(0, 'pr'), (2, 'ap')], 'Nairobi, Kenya 肯尼亚内罗毕（小地方在前，大地方在后）')
c(p, 2, 'Kenya,', 'country', '/ˈkenjə/', '肯尼亚（非洲东部的国家）', '同位语', [(1, 'po')], 'Nairobi, Kenya 肯尼亚内罗毕（小地方在前，大地方在后）')
c(p, 3, 'it’s ____', 'its', '/ɪts/', '现在是（后面空着的是钟点：下午 3 点）', '主语＋系动词', [(0, 'pa', 'In Nairobi Kenya', 'pa')], 'it’s + 钟点 现在是……点（it 指时间）', 'it is → it’s', head='it’s')
c(p, 4, '.', 'punct', '', '句号。朗读到这里停顿。', '', head='full stop')
c(p, 5, 'Many', 'quant', '/ˈmeni/', '许多', '限定词', [(6, 's')], 'many + 可数名词复数 许多……')
c(p, 6, 'people', 'ncol', '/ˈpiːpl/', '人', '主语', [(7, 'aux'), (8, 'p')])
c(p, 7, 'are', 'aux', '/ɑː/', '（正在，构成进行时）', '助动词', [(8, 'p'), (6, 's')], PROG)
c(p, 8, 'working', 'ving', '/ˈwɜːkɪŋ/', '工作', '谓语', [(6, 's'), (9, 'ma'), (12, 'pa', 'in their offices', 'pa')], 'work hard 努力工作', 'work + -ing')
c(p, 9, 'hard', 'adv', '/hɑːd/', '努力地', '方式状语', [(8, 'p')], 'work hard 努力工作', 'hard 作副词时不加 -ly')
c(p, 10, 'in', 'prep', '/ɪn/', '在……里', '介词', [(12, 'po', 'their offices', 'po')])
c(p, 11, 'their', 'poss', '/ðeə/', '他们的', '限定词', [(12, 'po'), (6, 's')])
c(p, 12, 'offices.', 'np', '/ˈɒfɪsɪz/', '办公室', '介词宾语', [(10, 'pr')], wb='office 的复数')
c(p, 13, 'Some', 'quant', '/sʌm/', '一些', '限定词', [(14, 's')])
c(p, 14, 'people', 'ncol', '/ˈpiːpl/', '人', '主语', [(15, 'aux'), (16, 'p')])
c(p, 15, 'are', 'aux', '/ɑː/', '（正在，构成进行时）', '助动词', [(16, 'p'), (14, 's')], PROG)
c(p, 16, 'shopping', 'ving', '/ˈʃɒpɪŋ/', '购物，买东西', '谓语', [(14, 's'), (18, 'pu', 'for gifts', 'pu'), (26, 'pa', 'in the markets', 'pa')], 'shop for sth. 为买某物而购物', 'shop 双写 p 加 -ing')
c(p, 17, 'for', 'prep', '/fɔː/', '为了（买）', '介词', [(18, 'po'), (16, 'p')], 'shop for sth. 为买某物而购物')
c(p, 18, 'gifts,', 'np', '/ɡɪfts/', '礼物', '介词宾语', [(17, 'pr'), (21, 'at', 'such as paintings and bags', 'at')], 'shop for gifts 买礼物', 'gift 的复数')
c(p, 19, 'such', 'prep', '/sʌtʃ/', '与 as 合用，表示“比如”', '介词', [(20, 'pr'), (21, 'po'), (23, 'po')], 'such as 比如（举例）')
c(p, 20, 'as', 'prep', '/æz/', '与 such 合用，表示“比如”', '介词', [(19, 'pr'), (21, 'po'), (23, 'po')], 'such as 比如（举例）')
c(p, 21, 'paintings', 'np', '/ˈpeɪntɪŋz/', '画', '介词宾语', [(19, 'pr', 'such as', 'pr'), (22, 'cj')], wb='paint（画）+ -ing → 画作；复数')
c(p, 22, 'and', 'conj', '/ænd/', '和', '连词', [(21, 'po'), (23, 'po')])
c(p, 23, 'bags,', 'np', '/bæɡz/', '包', '介词宾语', [(19, 'pr', 'such as', 'pr'), (22, 'cj')], wb='bag 的复数')
c(p, 24, 'in', 'prep', '/ɪn/', '在……里', '介词', [(26, 'po', 'the markets', 'po'), (16, 'p')])
c(p, 25, 'the', 'the', '/ðə/', '（特指）这里的', '冠词', [(26, 'po')])
c(p, 26, 'markets.', 'np', '/ˈmɑːkɪts/', '集市，市场', '介词宾语', [(24, 'pr')], wb='market 的复数')
c(p, 27, 'Many', 'quant', '/ˈmeni/', '许多', '限定词', [(28, 's')], 'many others 另外许多人')
c(p, 28, 'others', 'indef', '/ˈʌðəz/', '另外的人', '主语', [(29, 'aux'), (30, 'p'), (35, 'p')], 'many others 另外许多人', 'others = other people，泛指另外一些人')
c(p, 29, 'are', 'aux', '/ɑː/', '（正在，构成进行时；也管着后面的 looking）', '助动词', [(30, 'p'), (35, 'p'), (28, 's')], PROG)
c(p, 30, 'walking', 'ving', '/ˈwɔːkɪŋ/', '散步，走', '谓语', [(28, 's'), (33, 'pa', 'in the parks', 'pa'), (34, 'cj')], wb='walk 里的 l 不发音')
c(p, 31, 'in', 'prep', '/ɪn/', '在……里', '介词', [(33, 'po', 'the parks', 'po'), (30, 'p')])
c(p, 32, 'the', 'the', '/ðə/', '（特指）这里的', '冠词', [(33, 'po')])
c(p, 33, 'parks', 'np', '/pɑːks/', '公园', '介词宾语', [(31, 'pr')], wb='park 的复数')
c(p, 34, 'and', 'conj', '/ænd/', '并且（连接两个正在做的事）', '连词', [(30, 'p'), (35, 'p')])
c(p, 35, 'looking', 'ving', '/ˈlʊkɪŋ/', '看（和 at 连用）', '谓语', [(28, 's'), (29, 'aux'), (36, 'pr'), (39, 'po', 'elephants and giraffes', 'po')], 'look at sth. 看某物', 'walking 和 looking 共用 are')
c(p, 36, 'at', 'prep', '/æt/', '（look at 里的 at）', '介词', [(35, 'p'), (37, 'po'), (39, 'po')], 'look at sth. 看某物')
c(p, 37, 'elephants', 'np', '/ˈelɪfənts/', '大象', '介词宾语', [(36, 'pr'), (38, 'cj')], wb='elephant 的复数')
c(p, 38, 'and', 'conj', '/ænd/', '和', '连词', [(37, 'po'), (39, 'po')])
c(p, 39, 'giraffes.', 'np', '/dʒəˈrɑːfs/', '长颈鹿', '介词宾语', [(36, 'pr'), (38, 'cj')], wb='giraffe 的复数')
c(p, 40, 'In', 'prep', '/ɪn/', '在（城市里）', '介词', [(42, 'po', 'this city', 'po')])
c(p, 41, 'this', 'dem', '/ðɪs/', '这（座）', '限定词', [(42, 'po')])
c(p, 42, 'city,', 'n', '/ˈsɪti/', '城市（指内罗毕）', '介词宾语', [(40, 'pr')])
c(p, 43, 'people', 'ncol', '/ˈpiːpl/', '人们', '主语', [(44, 'p')])
c(p, 44, 'live', 'vpres', '/lɪv/', '生活，居住', '谓语', [(43, 's'), (45, 'ma', 'side by side', 'ma'), (49, 'ad', 'with many wonderful animals', 'ad'), (40, 'pa', 'In this city', 'pa')], 'live side by side with … 和……共同生活', '一般现在时：一直是这样，不是此刻正在做的动作')
c(p, 45, 'side', 'n', '/saɪd/', '边，旁边（side by side：并肩，共处）', '方式状语', [(44, 'p'), (46, 'pr')], 'side by side 并肩，挨在一起')
c(p, 46, 'by', 'prep', '/baɪ/', '挨着（side by side 里的 by）', '介词', [(45, 'ma'), (47, 'ma')], 'side by side 并肩，挨在一起')
c(p, 47, 'side', 'n', '/saɪd/', '边，旁边（side by side：并肩，共处）', '方式状语', [(44, 'p'), (46, 'pr')], 'side by side 并肩，挨在一起')
c(p, 48, 'with', 'prep', '/wɪð/', '和……一起', '介词', [(51, 'po', 'many wonderful animals', 'po'), (44, 'p')], 'live with … 和……一起生活')
c(p, 49, 'many', 'quant', '/ˈmeni/', '许多', '限定词', [(51, 'po')])
c(p, 50, 'wonderful', 'adj', '/ˈwʌndəfl/', '奇妙的，极好的', '定语', [(51, 'po')], wb='wonder（奇迹）+ -ful')
c(p, 51, 'animals!', 'np', '/ˈænɪmlz/', '动物', '介词宾语', [(48, 'pr')], wb='animal 的复数')
# ── 第 3 段
p = 'p3'
c(p, 0, 'It’s ____', 'its', '/ɪts/', '现在是（后面空着的是钟点：早上 8 点）', '主语＋系动词', [(3, 'pa', 'in New York USA', 'pa')], 'It’s + 钟点 现在是……点（it 指时间）', 'it is → it’s', head='It’s')
c(p, 1, 'in', 'prep', '/ɪn/', '在（城市里）', '介词', [(3, 'po', 'New York USA', 'po')])
c(p, 2, 'New', 'place', '/njuː ˈjɔːk/', '纽约（美国最大的城市）', '介词宾语', [(1, 'pr'), (4, 'ap')], 'New York, USA 美国纽约（小地方在前，大地方在后）', grp=[2, 3], head='New York')
c(p, 3, 'York,', 'place', '/njuː ˈjɔːk/', '纽约（美国最大的城市）', '介词宾语', [(1, 'pr'), (4, 'ap')], 'New York, USA 美国纽约（小地方在前，大地方在后）', grp=[2, 3], head='New York')
c(p, 4, 'USA.', 'country', '/ˌjuː es ˈeɪ/', '美国（the United States of America 的缩写）', '同位语', [(3, 'po', 'New York', 'po')], 'New York, USA 美国纽约（小地方在前，大地方在后）')
c(p, 5, 'It’s', 'its', '/ɪts/', '现在是', '主语＋系动词', [(7, 'pv', 'rush hour', 'pv')], 'It’s rush hour. 现在是高峰时间。', 'it is → it’s')
c(p, 6, 'rush', 'nmod', '/rʌʃ/', '匆忙，繁忙（rush hour：高峰时间）', '定语', [(7, 'pv')], 'rush hour （上下班的）高峰时间')
c(p, 7, 'hour,', 'n', '/ˈaʊə/', '时段，小时（rush hour：高峰时间）', '表语', [(5, 's'), (6, 'at')], 'rush hour （上下班的）高峰时间', 'h 不发音')
c(p, 8, 'and', 'conj', '/ænd/', '而且', '连词', [(5, 's'), (11, 'lv')])
c(p, 9, 'the', 'the', '/ðə/', '（特指）这座', '冠词', [(10, 's')])
c(p, 10, 'city', 'n', '/ˈsɪti/', '城市（指纽约）', '主语', [(11, 'lv'), (12, 'pv')])
c(p, 11, 'is', 'link', '/ɪz/', '是', '系动词', [(10, 's'), (12, 'pv')])
c(p, 12, 'busy!', 'adj', '/ˈbɪzi/', '繁忙的，热闹的', '表语', [(10, 's'), (11, 'lv')], wb='u 读 /ɪ/')
c(p, 13, 'Many', 'quant', '/ˈmeni/', '许多', '限定词', [(14, 's')])
c(p, 14, 'people', 'ncol', '/ˈpiːpl/', '人', '主语', [(15, 'aux'), (16, 'p')])
c(p, 15, 'are', 'aux', '/ɑː/', '（正在，构成进行时）', '助动词', [(16, 'p'), (14, 's')], PROG)
c(p, 16, 'rushing', 'ving', '/ˈrʌʃɪŋ/', '急急忙忙地赶', '谓语', [(14, 's'), (19, 'pa', 'to the subway', 'pa')], 'rush to … 急忙赶往……', 'rush + -ing')
c(p, 17, 'to', 'prep', '/tə/', '到，往', '介词', [(19, 'po', 'the subway', 'po'), (16, 'p')], 'rush to … 急忙赶往……')
c(p, 18, 'the', 'the', '/ðə/', '（特指）这里的', '冠词', [(19, 'po')])
c(p, 19, 'subway.', 'n', '/ˈsʌbweɪ/', '地铁', '介词宾语', [(17, 'pr')], wb='sub（下面）+ way（路）；英式英语叫 underground')
c(p, 20, 'They', 'subj', '/ðeɪ/', '他们（赶地铁的人）', '主语', [(14, 'ref'), (22, 'p')])
c(p, 21, 'are', 'aux', '/ɑː/', '（正在，构成进行时）', '助动词', [(22, 'p'), (20, 's')], PROG)
c(p, 22, 'going', 'ving', '/ˈɡəʊɪŋ/', '去', '谓语', [(20, 's'), (24, 'pa', 'to work', 'pa')], 'go to work 去上班', 'go + -ing')
c(p, 23, 'to', 'prep', '/tə/', '去，往', '介词', [(24, 'po'), (22, 'p')], 'go to work 去上班')
c(p, 24, 'work.', 'nu', '/wɜːk/', '工作（的地方）', '介词宾语', [(23, 'pr')], 'go to work 去上班')
c(p, 25, 'Bright', 'adj', '/braɪt/', '鲜亮的（bright yellow 合起来指亮黄色）', '定语', [(26, 'at'), (27, 's')], 'bright yellow 亮黄色')
c(p, 26, 'yellow', 'adj', '/ˈjeləʊ/', '黄色的', '定语', [(25, 'at'), (27, 's')], 'bright yellow 亮黄色')
c(p, 27, 'taxis', 'np', '/ˈtæksiz/', '出租车', '主语', [(28, 'aux'), (29, 'p'), (32, 'p')], wb='taxi 的复数')
c(p, 28, 'are', 'aux', '/ɑː/', '（正在，构成进行时；也管着后面的 dropping）', '助动词', [(29, 'p'), (32, 'p'), (27, 's')], PROG)
c(p, 29, 'picking', 'ving', '/ˈpɪkɪŋ/', '和 up 连用：接（人上车）', '谓语', [(27, 's'), (30, 'pt'), (34, 'o')], 'pick up sb. 接某人', 'pick + -ing')
c(p, 30, 'up', 'advp', '/ʌp/', '（pick up 里的 up）', '小品词', [(29, 'p')], 'pick up sb. 接某人')
c(p, 31, 'and', 'conj', '/ænd/', '和（连接两个正在做的事）', '连词', [(29, 'p'), (32, 'p')])
c(p, 32, 'dropping', 'ving', '/ˈdrɒpɪŋ/', '和 off 连用：让（人）下车', '谓语', [(27, 's'), (28, 'aux'), (33, 'pt'), (34, 'o')], 'drop off sb. 让某人下车', 'picking 和 dropping 共用 are；drop 双写 p 加 -ing')
c(p, 33, 'off', 'advp', '/ɒf/', '（drop off 里的 off）', '小品词', [(32, 'p')], 'drop off sb. 让某人下车')
c(p, 34, 'passengers.', 'np', '/ˈpæsɪndʒəz/', '乘客', '宾语', [(29, 'p'), (32, 'p')], 'pick up and drop off passengers 接送乘客', 'passenger 的复数')
c(p, 35, 'Some', 'quant', '/sʌm/', '一些', '限定词', [(36, 's')], 'Some … Others … 有的……另一些……')
c(p, 36, 'people', 'ncol', '/ˈpiːpl/', '人', '主语', [(37, 'aux'), (38, 'p')], 'Some … Others … 有的……另一些……')
c(p, 37, 'are', 'aux', '/ɑː/', '（正在，构成进行时；管着后面三个 -ing）', '助动词', [(38, 'p'), (39, 'p'), (41, 'p'), (36, 's')], PROG)
c(p, 38, 'jogging,', 'ving', '/ˈdʒɒɡɪŋ/', '慢跑', '谓语', [(36, 's'), (37, 'aux'), (45, 'pa', 'in Central Park', 'pa')], wb='jog 双写 g 加 -ing')
c(p, 39, 'walking,', 'ving', '/ˈwɔːkɪŋ/', '散步', '谓语', [(36, 's'), (37, 'aux')], wb='walk 里的 l 不发音')
c(p, 40, 'and', 'conj', '/ænd/', '和', '连词', [(39, 'p'), (41, 'p')])
c(p, 41, 'riding', 'ving', '/ˈraɪdɪŋ/', '骑', '谓语', [(36, 's'), (37, 'aux'), (42, 'o')], 'ride a bike 骑自行车', 'ride 去 e 加 -ing')
c(p, 42, 'bikes', 'np', '/baɪks/', '自行车', '宾语', [(41, 'p')], 'ride a bike 骑自行车', 'bike 的复数')
c(p, 43, 'in', 'prep', '/ɪn/', '在……里', '介词', [(45, 'po', 'Central Park', 'po')])
c(p, 44, 'Central', 'place', '/ˈsentrəl pɑːk/', '中央公园（纽约市中心的大公园）', '介词宾语', [(43, 'pr')], grp=[44, 45], head='Central Park')
c(p, 45, 'Park.', 'place', '/ˈsentrəl pɑːk/', '中央公园（纽约市中心的大公园）', '介词宾语', [(43, 'pr')], grp=[44, 45], head='Central Park')
c(p, 46, 'Others', 'indef', '/ˈʌðəz/', '另一些人', '主语', [(47, 'aux'), (48, 'p'), (36, 's', 'Some people', 's')], 'Some … Others … 有的……另一些……', 'others = other people，泛指另外一些人')
c(p, 47, 'are', 'aux', '/ɑː/', '（与 drinking、eating 一起构成现在进行时）', '助动词', [(48, 'p'), (51, 'p'), (46, 's')], PROG)
c(p, 48, 'drinking', 'ving', '/ˈdrɪŋkɪŋ/', '喝', '谓语', [(46, 's'), (49, 'o'), (54, 'pa', 'in coffee shops', 'pa')], wb='drink + -ing')
c(p, 49, 'coffee', 'nu', '/ˈkɒfi/', '咖啡', '宾语', [(48, 'p')])
c(p, 50, 'and', 'conj', '/ænd/', '和（连接两个正在做的事）', '连词', [(48, 'p'), (51, 'p')])
c(p, 51, 'eating', 'ving', '/ˈiːtɪŋ/', '吃', '谓语', [(46, 's'), (47, 'aux'), (52, 'o')], 'eat breakfast 吃早饭', 'drinking 和 eating 共用 are')
c(p, 52, 'breakfast', 'nu', '/ˈbrekfəst/', '早饭', '宾语', [(51, 'p')], 'eat breakfast 吃早饭（三餐前不加 a / the）')
c(p, 53, 'in', 'prep', '/ɪn/', '在……里', '介词', [(55, 'po', 'coffee shops', 'po')])
c(p, 54, 'coffee', 'nmod', '/ˈkɒfi/', '咖啡（coffee shop：咖啡店）', '定语', [(55, 'po')], 'coffee shop 咖啡店')
c(p, 55, 'shops.', 'np', '/ʃɒps/', '店（coffee shops：咖啡店）', '介词宾语', [(53, 'pr'), (54, 'at')], 'coffee shop 咖啡店', 'shop 的复数')
# 检查：每个词都有卡，显示文字和原文对得上
W = json.load(open(os.path.join(D, 'words.json')))
cl = lambda s: ''.join(ch for ch in s if ch not in '.,!?;:“”"').replace('’', '’')
for pk in P:
    ws = [x['w'] for x in W[pk]['words']]
    assert set(WC[pk]) == {str(i) for i in range(len(ws))}, (pk, set(map(str, range(len(ws)))) - set(WC[pk]))
    for i, d in WC[pk].items():
        assert d['w'] == ws[int(i)], (pk, i, d['w'], ws[int(i)])
        for r in d['lk']:
            if len(r) > 2:
                txt = r[2].split(); j = r[0]; ok = any(' '.join(cl(w) for w in ws[a:a + len(txt)]) == r[2] for a in range(max(0, j - len(txt) + 1), j + 1))
                assert ok, (pk, i, r)
json.dump(WC, open(os.path.join(D, 'wordcards.json'), 'w'), ensure_ascii=False, indent=1)
# ── 旧格式词卡（按 note key）
PM = {'n.': 'noun', 'v.': 'verb', 'adj.': 'adj', 'adv.': 'adv', 'prep.': 'prep', 'pron.': 'pron', 'conj.': 'conj', 'phr.': 'phr', 'det.': 'det', 'punct.': 'punct'}
CARDS = {pk: {k: {'pos': PM[v[2]], 'role': v[3], 'scene': '', 'links': []} for k, v in P[pk]['note'].items()} for pk in P}
json.dump(CARDS, open(os.path.join(D, 'cards.json'), 'w'), ensure_ascii=False, indent=1)
# ── entmap：每个词 → 画面里的东西、停在哪个词读完以后、再演一遍从哪开始、介词的参照物
E = {}
def e(pk, idx, ent, focus, **kw):
    for i in (idx if isinstance(idx, (list, range)) else [idx]):
        E.setdefault(pk, {'words': {}})['words'][str(i)] = {'ent': ent, 'focus': focus, 'scene': '', **kw}
R = lambda a, b: list(range(a, b + 1))
p = 'p1'
e(p, 0, '', 2, play=False); e(p, 1, '', 2); e(p, 2, '', 2, play=False); e(p, 3, 'clocks', 6, play=False, ground='places'); e(p, R(4, 6), 'zones', 6); e(p, 7, 'zones', 9, play=False, ground='world'); e(p, [8, 9], 'world', 9); e(p, [10, 11], 'clocks', 11)
e(p, 12, '', 15); e(p, 13, '', 15); e(p, 14, '', 15); e(p, 15, '', 15, play=False); e(p, 16, '', 18, play=False); e(p, [17, 18], 'places', 18)
e(p, 19, 'clkCQ', 22, play=False); e(p, 20, 'clkCQ', 22, play=False, ground='cq'); e(p, 21, 'cq', 22); e(p, 22, '', 22)
e(p, [23, 24], 'rush', 26); e(p, 25, '', 26); e(p, 26, 'rush', 26, play=25); e(p, [27, 28], 'rush', 31, play=False); e(p, [29, 30, 31], '', 31, play=False)
e(p, 32, '', 38); e(p, 33, 'pair', 38); e(p, [34, 35], '', 38); e(p, 36, 'pair', 38, play=False); e(p, [37, 38], 'pair', 38)
e(p, 39, 'pair', 45); e(p, 40, '', 45); e(p, 41, 'pair', 45, play=41); e(p, [42, 43], 'hongya', 45); e(p, 44, 'pair', 45, play=False, ground='moon'); e(p, 45, 'moon', 45)
e(p, 46, 'lights', 52); e(p, 47, '', 52); e(p, 48, 'lights', 52, play=46); e(p, 49, 'lights', 52, play=46); e(p, 50, 'lights', 52, play=46, ground='cq'); e(p, [51, 52], 'cq', 52)
e(p, 53, '', 61); e(p, [54, 55], 'boats', 61); e(p, 56, '', 61); e(p, 57, 'boats', 61, play=57); e(p, 58, 'boats', 61, play=57); e(p, 59, 'boats', 61, play=57, ground='river'); e(p, [60, 61], 'river', 61)
e(p, 62, 'diners', 66); e(p, 63, '', 66); e(p, 64, 'diners', 66, play=64); e(p, [65, 66], 'food', 66); e(p, [67, 68], '', 73, play=False); e(p, 69, 'cq', 71); e(p, [70, 71], 'hotpot', 71); e(p, 72, '', 73); e(p, 73, 'noodles', 73)
E[p]['pins'] = {'rush': 'people', 'pair': 'others', 'boats': 'boats', 'lights': 'Lights', 'river': 'river', 'hotpot': 'hot pot', 'noodles': 'noodles', 'diners': 'People'}
E[p]['pick'] = ['rush', 'pair', 'hotpot', 'noodles', 'diners', 'boats', 'river']
p = 'p2'
e(p, 0, 'clkNB', 4, play=False, ground='nb'); e(p, 1, 'nb', 4); e(p, 2, '', 4); e(p, 3, 'clkNB', 4, play=False); e(p, 4, '', 4, play=False)
e(p, [5, 6], 'workers', 12); e(p, 7, '', 12); e(p, 8, 'workers', 12, play=8); e(p, 9, 'workers', 12, play=8); e(p, 10, 'workers', 12, play=False, ground='offices'); e(p, 11, 'offices', 12); e(p, 12, 'offices', 12)
e(p, [13, 14], 'shoppers', 26); e(p, 15, '', 26); e(p, 16, 'shoppers', 26, play=16); e(p, 17, 'gifts', 18, play=False); e(p, 18, 'gifts', 18); e(p, [19, 20], '', 23, play=False); e(p, 21, 'paintings', 23); e(p, 22, '', 23); e(p, 23, 'bags', 23)
e(p, 24, 'shoppers', 26, play=False, ground='market'); e(p, [25, 26], 'market', 26)
e(p, [27, 28], 'visitors', 39); e(p, 29, '', 39); e(p, 30, 'visitors', 33, play=30); e(p, 31, 'visitors', 33, play=False, ground='parks'); e(p, [32, 33], 'parks', 33); e(p, 34, '', 39)
e(p, 35, 'visitors', 39, play=35); e(p, 36, 'visitors', 39, play=False, ground='animals'); e(p, 37, 'elephants', 39); e(p, 38, '', 39); e(p, 39, 'giraffes', 39)
e(p, 40, 'nbPeople', 47, play=False, ground='nbCity'); e(p, [41, 42], 'nbCity', 42); e(p, 43, 'nbPeople', 47); e(p, 44, 'sbs', 47, play=False); e(p, R(45, 47), 'sbs', 47, play=False); e(p, 48, 'nbPeople', 51, play=False, ground='animals'); e(p, R(49, 51), 'animals', 51)
E[p]['pins'] = {'workers': 'people', 'visitors': 'others', 'elephants': 'elephants', 'giraffes': 'giraffes', 'shoppers': 'people', 'offices': 'offices', 'paintings': 'paintings', 'bags': 'bags', 'market': 'markets', 'parks': 'parks', 'nbCity': 'city'}
E[p]['pick'] = ['workers', 'offices', 'shoppers', 'paintings', 'bags', 'market', 'visitors', 'elephants', 'giraffes', 'parks', 'nbCity']
p = 'p3'
e(p, 0, 'clkNY', 4, play=False); e(p, 1, 'clkNY', 4, play=False, ground='ny'); e(p, [2, 3], 'ny', 4); e(p, 4, '', 4)
e(p, 5, '', 7); e(p, [6, 7], 'rushhour', 7); e(p, 8, '', 12); e(p, [9, 10], 'nyCity', 12); e(p, 11, '', 12); e(p, 12, 'rushhour', 12)
e(p, [13, 14], 'commuters', 19); e(p, 15, '', 19); e(p, 16, 'commuters', 19, play=16); e(p, 17, 'commuters', 19, play=16, ground='subway'); e(p, [18, 19], 'subway', 19)
e(p, 20, 'commuters', 24); e(p, 21, '', 24); e(p, 22, 'commuters', 24, play=22); e(p, 23, 'commuters', 24, play=False); e(p, 24, '', 24, play=False)
e(p, R(25, 27), 'taxis', 34); e(p, 28, '', 34); e(p, [29, 30], 'pickup', 30, play=29); e(p, 31, '', 34); e(p, 32, 'dropoff', 34, play=32); e(p, 33, 'dropoff', 34, play=32); e(p, 34, 'passengers', 34)
e(p, [35, 36], 'parkPeople', 45); e(p, 37, '', 45); e(p, 38, 'jogger', 38, play=38); e(p, 39, 'walker', 39, play=39); e(p, 40, '', 45); e(p, 41, 'cyclist', 42, play=41); e(p, 42, 'bikes', 45); e(p, 43, 'parkPeople', 45, play=False, ground='park'); e(p, [44, 45], 'park', 45)
e(p, 46, 'cafers', 55); e(p, 47, '', 55); e(p, 48, 'cafers', 49, play=48); e(p, 49, 'coffee', 49); e(p, 50, '', 55); e(p, 51, 'eater', 52, play=51); e(p, 52, 'breakfast', 52); e(p, 53, 'cafers', 55, play=False, ground='cafe'); e(p, [54, 55], 'cafe', 55)
E[p]['pins'] = {'commuters': 'people', 'cafers': 'Others', 'taxis': 'taxis', 'nyCity': 'city', 'parkPeople': 'people', 'subway': 'subway', 'passengers': 'passengers', 'bikes': 'bikes', 'park': 'Park', 'coffee': 'coffee', 'breakfast': 'breakfast', 'cafe': 'shops'}
E[p]['pick'] = ['commuters', 'subway', 'taxis', 'passengers', 'parkPeople', 'bikes', 'park', 'cafers', 'cafe', 'nyCity']
for pk in P: assert set(E[pk]['words']) == {str(i) for i in range(len(W[pk]['words']))}, pk
json.dump(E, open(os.path.join(D, 'entmap.json'), 'w'), ensure_ascii=False, indent=1)
# ── 读后练习：课本 1b、1c（前三题）、1d
EX = {'ideas': [], 'tf': [], 'notes': ['Night in Chongqing', 'Afternoon in Nairobi', 'Morning in New York'],
      'more': [
        {'type': 'cloze', 'no': '1b', 'q': 'Read the video script and add the times from 1a into the text.', 'zh': '读视频脚本，把 1a 里三只钟的时间填进课文。',
         'items': [['It’s ___ in Chongqing, China.', '8 p.m.', 'p1'], ['In Nairobi, Kenya, it’s ___', '3 p.m.', 'p2'], ['It’s ___ in New York, USA.', '8 a.m.', 'p3']]},
        {'type': 'cloze', 'no': '1c', 'q': 'Read the script again and answer the questions.', 'zh': '再读一遍，用课文里的词把答句补完整。',
         'items': [['What special dishes can people eat in Chongqing? — Chongqing ___.', 'hot pot and noodles', 'p1'], ['Where can people in Nairobi see big animals like elephants and giraffes? — ___.', 'In the parks', 'p2'], ['What are people doing in Central Park? — They are ___.', 'jogging, walking, and riding bikes', 'p3']]},
        {'type': 'cloze', 'no': '1d', 'q': 'People from the places in 1a are saying the sentences below. Write the names of the places.', 'zh': '下面的话是 1a 里哪个地方的人说的？选出城市名，填到对应话语后面（城市可以重复使用）。',
         'items': [['“Look at that giraffe! It’s drinking water.”  ___', 'Nairobi', 'p2'], ['“Our family are taking part in a boat tour right now. We can see the city well from here!”  ___', 'Chongqing', 'p1'],
                   ['“I’m jogging with my dog. The air is clean, and the morning sunshine is great.”  ___', 'New York', 'p3'], ['“We’re shopping because I want to buy some gifts for my friends.”  ___', 'Nairobi', 'p2'],
                   ['“I’m driving to work today, but it’s taking a long time because it’s rush hour.”  ___', 'New York', 'p3']]}],
      'no': {}, 'ex': '课本 1b、1c、1d'}
json.dump(EX, open(os.path.join(D, 'exercise.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', {pk: len(WC[pk]) for pk in WC})
