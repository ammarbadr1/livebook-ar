"""u2fire（八下 Unit 2 Section B 1b A Cooking Accident）的段落数据和词卡。改了重跑：python3 tools/reading/lessons/u2fire/mk_data.py
写出 paras_def.py（句子、意群、颜色槽、拆句、标记、飘出的短语、旧格式 note）、wordcards.json（逐词五行）、cards.json、entmap.json、exercise.json。
词卡逐词手写在下面（不是程序拼的）；脚本只负责装进 json、核对显示文字和原文一致。成分标签照 tools/reading/成分标签统一记录.md 的最终标签。
单元语法：反身代词两种用法（themselves 强调、himself 作宾语）；提建议的 should / could；另有 so … that、被动 was put out、宾语从句、省略 that 的定语从句、make + 宾语 + 形容词。"""
import json, os, pprint
D = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(os.path.join(D, 'words.json')))
R = lambda a, b: list(range(a, b + 1))

# ── 词性行
PL = {'n': ('noun', 'Noun · 可数名词'), 'np': ('noun', 'Noun (Plural) · 可数名词复数'), 'nu': ('noun', 'Noun (Uncountable) · 不可数名词'), 'nmod': ('noun', 'Noun as Modifier · 名词作定语'),
      'name': ('noun', 'Proper Noun (Name) · 专有名词（人名）'),
      'vpast': ('verb', 'Verb (Past Tense) · 动词过去式（一般过去时）'), 'vpres': ('verb', 'Verb (Present Tense) · 动词（一般现在时）'), 'v': ('verb', 'Verb · 动词原形'),
      'vimp': ('verb', 'Verb (Imperative) · 动词原形（祈使句）'), 'ger': ('verb', 'Gerund · 动名词（-ing 形式）'), 'ving': ('verb', 'Present Participle · 现在分词（-ing 形式）'),
      'pp': ('verb', 'Past Participle · 过去分词'), 'linkpast': ('verb', 'Linking Verb (Past Tense) · 系动词过去式（一般过去时）'), 'linkpres': ('verb', 'Linking Verb (Present Tense) · 系动词（一般现在时）'),
      'linkneg': ('verb', 'Linking Verb (Past, Negative) · was not 的缩写（一般过去时）'), 'bepast': ('verb', 'Verb (Past Tense) · be 的过去式（一般过去时）'),
      'auxpres': ('aux', 'Auxiliary Verb · 助动词（一般现在时）'), 'auxpast': ('aux', 'Auxiliary Verb · 助动词（一般过去时）'), 'auxneg': ('aux', 'Auxiliary Verb (Negative) · did not 的缩写（一般过去时）'),
      'should': ('aux', 'Modal Verb · 情态动词（提建议）'), 'couldok': ('aux', 'Modal Verb · 情态动词（委婉地表示可以）'), 'couldpast': ('aux', 'Modal Verb (Past) · 情态动词（can 的过去式，表示可能）'),
      'adj': ('adj', 'Adjective · 形容词'), 'comp': ('adj', 'Adjective (Comparative) · 形容词比较级'), 'adv': ('adv', 'Adverb · 副词'), 'prt': ('adv', 'Adverb Particle · 副词小品词（和动词连成短语动词）'),
      'prep': ('prep', 'Preposition · 介词'), 'complexprep': ('prep', 'Part of a Preposition · 复合介词的一部分'), 'subj': ('pron', 'Subject Pronoun · 主格代词'), 'obj': ('pron', 'Object Pronoun · 宾格代词'), 'refl': ('pron', 'Reflexive Pronoun · 反身代词'),
      'indef': ('pron', 'Indefinite Pronoun · 不定代词'), 'demo': ('pron', 'Demonstrative Pronoun · 指示代词'), 'qw': ('pron', 'Question Word · 疑问代词'), 'qadv': ('adv', 'Question Word · 疑问副词'),
      'itp': ('pron', 'Pronoun · 代词 it'), 'itf': ('pron', 'Pronoun · 代词 it（形式主语）'), 'allp': ('pron', 'Pronoun · 代词'),
      'the': ('det', 'Definite Article · 定冠词'), 'a': ('det', 'Indefinite Article · 不定冠词'), 'quant': ('det', 'Quantifier · 数量限定词'), 'poss': ('det', 'Possessive Determiner · 形容词性物主代词'),
      'nodet': ('det', 'Determiner · 限定词'), 'num': ('num', 'Numeral · 数词'),
      'conj': ('conj', 'Coordinating Conjunction · 并列连词'), 'but': ('conj', 'Coordinating Conjunction · 并列连词（表转折）'), 'sub': ('conj', 'Subordinating Conjunction · 从属连词'),
      'part': ('part', 'Infinitive Marker · 不定式符号'), 'interj': ('interj', 'Interjection · 感叹词')}
S = {'s': 'subject · 主语', 'p': 'predicate · 谓语', 'o': 'object · 宾语', 'pv': 'predicative · 表语', 'at': 'attribute · 定语', 'ad': 'adverbial · 状语', 'ta': 'time adverbial · 时间状语', 'pa': 'place adverbial · 地点状语',
     'ma': 'manner adverbial · 方式状语', 'ra': 'reason adverbial · 原因状语', 'pua': 'purpose adverbial · 目的状语', 'oc': 'object complement · 宾语补足语', 'lv': 'linking verb · 系动词', 'aux': 'auxiliary verb · 助动词', 'mv': 'modal verb · 情态动词',
     'pr': 'preposition · 介词', 'po': 'object of a preposition · 介词宾语', 'cj': 'conjunction · 连词', 'art': 'article · 冠词', 'det': 'determiner · 限定词', 'ref': 'referent · 指代对象', 'inf': 'infinitive · 不定式',
     'ocl': 'object clause · 宾语从句', 'rcl': 'relative clause · 定语从句', 'acl': 'adverbial clause · 状语从句', 'ant': 'antecedent · 先行词', 'ds': 'direct speech · 直接引语', 'ind': 'independent element · 独立成分', 'exl': 'exclamation · 感叹语',
     'ap': 'appositive · 同位语', 'prt': 'particle · 小品词', 'fs': 'formal subject · 形式主语', 'rs': 'real subject · 真正的主语', 'qw': 'question word · 疑问词'}
ZH = {k: v.split(' · ')[1] for k, v in S.items()}
WC = {}
def c(p, i, pos, ipa, mean, se, lk=(), ch=None, wb=None, **kw):
    pk, pl = PL[pos]; d = {'w': W[p]['words'][i]['w'], 'pos': pk, 'posL': pl, 'ipa': ipa, 'mean': mean, 'se': se, 'lk': []}
    for q in lk:
        r = [q[0], S[q[1]]]
        if len(q) > 2:
            r += [q[2]] + ([ZH.get(q[3], q[3])] if len(q) > 3 else [])
        d['lk'].append(r)
    if ch: d['ch'] = ch
    if wb: d['wb'] = wb
    d.update(kw); WC.setdefault(p, {})[str(i)] = d
SELF1 = '反身代词的强调用法：do things themselves 自己做事，强调没靠别人。去掉 themselves 句子照样完整（对比第 4 段 threw himself：himself 作宾语，不能去掉）'
SELF2 = '反身代词作宾语：throw oneself to the floor 扑倒在地。himself 指回主语 James，作 threw 的宾语；去掉就失去了“自己扑倒”的意思（对比第 1 段 do things themselves：只是强调）'
SHOULD = 'should + 动词原形：提建议（我们应该……）。James 用 should 提出“出去吃”，Allen 用 could 应下来'
COULD = 'could + 动词原形：委婉地说“可以这样做”，这里不表示过去。Allen 用它应下 James 用 should 提的建议'
PASTPROG = 'were / was + -ing：过去进行时，说那一刻正在发生的事'
# ── 第 1 段：James lived in the city with his friend Allen. It was their first time living away from their families, and they enjoyed learning how to do many things themselves.
p = 'p1'
c(p, 0, 'name', '/dʒeɪmz/', '詹姆斯', '主语', [(1, 'p')])
c(p, 1, 'vpast', '/lɪvd/', '居住；生活', '谓语', [(0, 's'), (4, 'pa', 'in the city', 'pa'), (8, 'ad', 'with his friend Allen', 'ad')], 'live with sb. 和某人住在一起', 'live → lived')
c(p, 2, 'prep', '/ɪn/', '在……里', '介词', [(4, 'po'), (1, 'p')], 'in the city 在城市里')
c(p, 3, 'the', '/ðə/', '这（座）', '冠词', [(4, 'po')])
c(p, 4, 'n', '/ˈsɪti/', '城市', '介词宾语', [(2, 'pr')], 'in the city 在城市里')
c(p, 5, 'prep', '/wɪð/', '和……一起', '介词', [(8, 'po', 'his friend Allen', 'po'), (1, 'p')], 'live with sb. 和某人住在一起')
c(p, 6, 'poss', '/hɪz/', '他的（詹姆斯的）', '限定词', [(7, 'po')])
c(p, 7, 'n', '/frend/', '朋友', '介词宾语', [(5, 'pr'), (6, 'det'), (8, 'ap')])
c(p, 8, 'name', '/ˈælən/', '艾伦', '同位语', [(7, 'po')], wb='his friend Allen：Allen 就是“他的朋友”，两者是同一个人')
c(p, 9, 'itp', '/ɪt/', '这（指当时的情况）', '主语', [(10, 'lv'), (13, 'pv', 'their first time', 'pv')])
c(p, 10, 'linkpast', '/wəz/', '是', '系动词', [(9, 's'), (13, 'pv', 'their first time', 'pv')], wb='is → was')
c(p, 11, 'poss', '/ðeə/', '他们的', '限定词', [(13, 'pv')])
c(p, 12, 'adj', '/fɜːst/', '第一（次）的', '定语', [(13, 'pv')], 'one’s first time doing sth. 某人第一次做某事')
c(p, 13, 'n', '/taɪm/', '次；回', '表语', [(10, 'lv'), (12, 'at'), (18, 'at', 'living away from their families', 'at')], 'one’s first time doing sth. 某人第一次做某事')
c(p, 14, 'ving', '/ˈlɪvɪŋ/', '生活；居住', '定语', [(13, 'pv'), (18, 'ad', 'away from their families', 'ad')], 'one’s first time doing sth. 某人第一次做某事', 'live → living（去 e 加 -ing）')
c(p, 15, 'adv', '/əˈweɪ/', '离开；不在一起', '状语', [(14, 'at'), (16, 'pr')], 'away from … 离开……；远离……')
c(p, 16, 'prep', '/frəm/', '从；离', '介词', [(18, 'po'), (15, 'ad')], 'away from … 离开……；远离……')
c(p, 17, 'poss', '/ðeə/', '他们的', '限定词', [(18, 'po')])
c(p, 18, 'np', '/ˈfæməliz/', '家人', '介词宾语', [(16, 'pr'), (17, 'det')], wb='family → families（y 变 i 加 -es）')
c(p, 19, 'conj', '/ənd/', '而且', '连词', [(10, 'lv'), (21, 'p')])
c(p, 20, 'subj', '/ðeɪ/', '他们（詹姆斯和艾伦）', '主语', [(21, 'p'), (28, 'ap')])
c(p, 21, 'vpast', '/ɪnˈdʒɔɪd/', '喜欢；乐于', '谓语', [(20, 's'), (27, 'o', 'learning how to do many things', 'o')], 'enjoy doing sth. 喜欢做某事', 'enjoy → enjoyed')
c(p, 22, 'ger', '/ˈlɜːnɪŋ/', '学习', '宾语', [(21, 'p'), (27, 'o', 'how to do many things', 'o')], 'learn how to do sth. 学习怎么做某事', 'learn → learning')
c(p, 23, 'qadv', '/haʊ/', '怎样；如何', '疑问词', [(25, 'inf'), (27, 'o', 'how to do many things', 'o')], 'how to do sth. 怎样做某事')
c(p, 24, 'part', '/tə/', '（不定式符号）', '不定式', [(25, 'inf', 'to do', 'inf')], 'how to do sth. 怎样做某事')
c(p, 25, 'v', '/duː/', '做', '不定式', [(23, 'qw'), (27, 'o')], 'how to do sth. 怎样做某事')
c(p, 26, 'quant', '/ˈmeni/', '许多', '限定词', [(27, 'o')])
c(p, 27, 'np', '/θɪŋz/', '事情', '宾语', [(25, 'inf'), (26, 'det')], wb='thing → things')
c(p, 28, 'refl', '/ðəmˈselvz/', '他们自己', '同位语', [(20, 'ref', 'they'), (25, 'inf')], SELF1, 'them + selves → themselves')
# ── 第 2 段：One Saturday, James decided to make fried chicken. First, he poured oil into a pan. Then he turned on the stove and left the oil to heat while he prepared the chicken. Just then, he heard the front door open, followed by the sound of Allen singing.
p = 'p2'
c(p, 0, 'nodet', '/wʌn/', '某一（个）', '限定词', [(1, 'ta')], 'one Saturday 某个星期六')
c(p, 1, 'n', '/ˈsætədeɪ/', '星期六', '时间状语', [(0, 'det'), (3, 'p')], 'one Saturday 某个星期六')
c(p, 2, 'name', '/dʒeɪmz/', '詹姆斯', '主语', [(3, 'p')])
c(p, 3, 'vpast', '/dɪˈsaɪdɪd/', '决定', '谓语', [(2, 's'), (7, 'o', 'to make fried chicken', 'o')], 'decide to do sth. 决定做某事', 'decide → decided')
c(p, 4, 'part', '/tə/', '（不定式符号）', '不定式', [(7, 'inf', 'to make fried chicken', 'o')], 'decide to do sth. 决定做某事')
c(p, 5, 'v', '/meɪk/', '做（饭菜）', '宾语', [(3, 'p'), (7, 'o')], 'make fried chicken 做炸鸡')
c(p, 6, 'adj', '/fraɪd/', '油炸的', '定语', [(7, 'o')], 'fried chicken 炸鸡', 'fry → fried（y 变 i 加 -ed）')
c(p, 7, 'nu', '/ˈtʃɪkɪn/', '鸡肉', '宾语', [(5, 'o'), (6, 'at')], 'fried chicken 炸鸡')
c(p, 8, 'adv', '/fɜːst/', '首先；先', '状语', [(10, 'p'), (15, 'ad')], 'First … Then … 先……然后……')
c(p, 9, 'subj', '/hiː/', '他（詹姆斯）', '主语', [(10, 'p')])
c(p, 10, 'vpast', '/pɔːd/', '倒', '谓语', [(9, 's'), (11, 'o'), (14, 'pa', 'into a pan', 'pa')], 'pour … into … 把……倒进……', 'pour → poured')
c(p, 11, 'nu', '/ɔɪl/', '油', '宾语', [(10, 'p')], 'pour … into … 把……倒进……')
c(p, 12, 'prep', '/ˈɪntə/', '进入……里', '介词', [(14, 'po'), (10, 'p')], 'pour … into … 把……倒进……')
c(p, 13, 'a', '/ə/', '一（口）', '冠词', [(14, 'po')])
c(p, 14, 'n', '/pæn/', '平底锅', '介词宾语', [(12, 'pr'), (13, 'art')])
c(p, 15, 'adv', '/ðen/', '然后', '状语', [(17, 'p'), (8, 'ad')], 'First … Then … 先……然后……')
c(p, 16, 'subj', '/hiː/', '他（詹姆斯）', '主语', [(17, 'p'), (22, 'p')])
c(p, 17, 'vpast', '/tɜːnd/', '打开（炉灶）', '谓语', [(16, 's'), (18, 'prt'), (20, 'o', 'the stove', 'o')], 'turn on 打开（炉灶、电器）', 'turn → turned')
c(p, 18, 'prt', '/ɒn/', '（turn on 打开）', '小品词', [(17, 'p')], 'turn on 打开（炉灶、电器）')
c(p, 19, 'the', '/ðə/', '那个', '冠词', [(20, 'o')])
c(p, 20, 'n', '/stəʊv/', '炉灶', '宾语', [(17, 'p')], 'turn on the stove 打开炉灶')
c(p, 21, 'conj', '/ənd/', '并且', '连词', [(17, 'p'), (22, 'p')], 'turned on … and left …：and 连着他做的两件事（两个并列谓语）')
c(p, 22, 'vpast', '/left/', '让（某物）保持；留下', '谓语', [(16, 's'), (24, 'o', 'the oil', 'o'), (26, 'oc', 'to heat', 'oc')], 'leave sth. to do 让某物自己去……（人不在旁边管着）', 'leave → left')
c(p, 23, 'the', '/ði/', '（特指刚倒入锅里的油）', '冠词', [(24, 'o')])
c(p, 24, 'nu', '/ɔɪl/', '油', '宾语', [(22, 'p'), (26, 'oc', 'to heat', 'oc')], 'leave sth. to do 让某物自己去……')
c(p, 25, 'part', '/tə/', '（不定式符号）', '不定式', [(26, 'inf', 'to heat', 'oc')], 'leave sth. to do 让某物自己去……')
c(p, 26, 'v', '/hiːt/', '变热', '宾语补足语', [(22, 'p'), (24, 'o')], 'leave sth. to do 让某物自己去……')
c(p, 27, 'sub', '/waɪl/', '在……的同时', '连词', [(22, 'p'), (31, 'acl', 'while he prepared the chicken', 'ta')], 'while + 句子：在……的同时（两件事一起进行）')
c(p, 28, 'subj', '/hiː/', '他（詹姆斯）', '主语', [(29, 'p')])
c(p, 29, 'vpast', '/prɪˈpeəd/', '准备；处理（食材）', '谓语', [(28, 's'), (31, 'o', 'the chicken', 'o')], wb='prepare → prepared')
c(p, 30, 'the', '/ðə/', '（特指他要处理的鸡肉）', '冠词', [(31, 'o')])
c(p, 31, 'nu', '/ˈtʃɪkɪn/', '鸡肉', '宾语', [(29, 'p')])
c(p, 32, 'adv', '/dʒʌst/', '正好', '状语', [(33, 'ta')], 'just then 就在那时')
c(p, 33, 'adv', '/ðen/', '那时', '时间状语', [(32, 'ad'), (35, 'p')], 'just then 就在那时')
c(p, 34, 'subj', '/hiː/', '他（詹姆斯）', '主语', [(35, 'p')])
c(p, 35, 'vpast', '/hɜːd/', '听到', '谓语', [(34, 's'), (38, 'o', 'the front door', 'o'), (39, 'oc')], 'hear sth. do 听到……（做了某个动作）', 'hear → heard')
c(p, 36, 'the', '/ðə/', '那扇', '冠词', [(38, 'o')])
c(p, 37, 'adj', '/frʌnt/', '前面的', '定语', [(38, 'o')], 'front door 前门（家里通往外面的门）')
c(p, 38, 'n', '/dɔː/', '门', '宾语', [(35, 'p'), (37, 'at'), (39, 'oc')], 'front door 前门（家里通往外面的门）')
c(p, 39, 'v', '/ˈəʊpən/', '打开', '宾语补足语', [(35, 'p'), (38, 'o')], 'hear sth. do 听到……（做了某个动作）')
c(p, 40, 'pp', '/ˈfɒləʊd/', '紧接着（后面跟着）', '状语', [(41, 'pr'), (43, 'po', 'the sound of Allen singing', 'po')], 'be followed by … 后面紧跟着……（门一开，歌声跟着传来）', 'follow → followed')
c(p, 41, 'prep', '/baɪ/', '被；由', '介词', [(43, 'po', 'the sound of Allen singing', 'po'), (40, 'ad')], 'be followed by … 后面紧跟着……')
c(p, 42, 'the', '/ðə/', '那个', '冠词', [(43, 'po')])
c(p, 43, 'n', '/saʊnd/', '声音', '介词宾语', [(41, 'pr'), (46, 'at', 'of Allen singing', 'at')])
c(p, 44, 'prep', '/əv/', '……的', '介词', [(46, 'po', 'Allen singing', 'po'), (43, 'po')], 'the sound of … ……的声音')
c(p, 45, 'name', '/ˈælən/', '艾伦', '主语', [(46, 'po', 'Allen singing', 'po')], wb='Allen singing：Allen 是 singing 的动作发出者')
c(p, 46, 'ger', '/ˈsɪŋɪŋ/', '唱歌', '介词宾语', [(44, 'pr'), (45, 's')], wb='sing → singing')
# ── 第 3 段：“Guess what,” Allen called out happily. “We won!” “No way!” James followed him into the living room. He wanted to hear all about the football game! Suddenly, Allen stopped talking and looked up.
p = 'p3'
c(p, 0, 'vimp', '/ɡes/', '猜', '谓语', [(1, 'o')], 'Guess what! 你猜怎么着！（要说好消息时用）')
c(p, 1, 'qw', '/wɒt/', '什么', '宾语', [(0, 'p')], 'Guess what! 你猜怎么着！（要说好消息时用）')
c(p, 2, 'name', '/ˈælən/', '艾伦', '主语', [(3, 'p')])
c(p, 3, 'vpast', '/kɔːld/', '喊', '谓语', [(2, 's'), (4, 'prt'), (5, 'ma'), (1, 'ds', 'Guess what', 'ds')], 'call out 大声喊', 'call → called')
c(p, 4, 'prt', '/aʊt/', '（call out 大声喊）', '小品词', [(3, 'p')], 'call out 大声喊')
c(p, 5, 'adv', '/ˈhæpɪli/', '高兴地', '方式状语', [(3, 'p')], wb='happy → happily（y 变 i 加 -ly）')
c(p, 6, 'subj', '/wiː/', '我们（艾伦这一方）', '主语', [(7, 'p')])
c(p, 7, 'vpast', '/wʌn/', '赢了', '谓语', [(6, 's')], wb='win → won')
c(p, 8, 'nodet', '/nəʊ/', '（No way! 不会吧！）', '感叹语', [(9, 'exl', 'No way', 'exl')], 'No way! 不会吧！（表示惊讶、不敢相信）')
c(p, 9, 'n', '/weɪ/', '（No way! 不会吧！）', '感叹语', [(8, 'exl')], 'No way! 不会吧！（表示惊讶、不敢相信）')
c(p, 10, 'name', '/dʒeɪmz/', '詹姆斯', '主语', [(11, 'p')])
c(p, 11, 'vpast', '/ˈfɒləʊd/', '跟着；跟随', '谓语', [(10, 's'), (12, 'o'), (16, 'pa', 'into the living room', 'pa')], 'follow sb. into … 跟着某人进入……（他在前，你在后）', 'follow → followed')
c(p, 12, 'obj', '/hɪm/', '他（艾伦）', '宾语', [(11, 'p'), (2, 'ref', 'Allen')])
c(p, 13, 'prep', '/ˈɪntə/', '进入', '介词', [(16, 'po', 'the living room', 'po'), (11, 'p')])
c(p, 14, 'the', '/ðə/', '那个', '冠词', [(16, 'po')])
c(p, 15, 'nmod', '/ˈlɪvɪŋ/', '起居', '定语', [(16, 'po')], 'living room 客厅')
c(p, 16, 'n', '/ruːm/', '房间', '介词宾语', [(13, 'pr'), (15, 'at')], 'living room 客厅')
c(p, 17, 'subj', '/hiː/', '他（詹姆斯）', '主语', [(18, 'p')])
c(p, 18, 'vpast', '/ˈwɒntɪd/', '想要', '谓语', [(17, 's'), (20, 'o', 'to hear all about the football game', 'o')], 'want to do sth. 想要做某事', 'want → wanted')
c(p, 19, 'part', '/tə/', '（不定式符号）', '不定式', [(20, 'inf', 'to hear all about the football game', 'o')], 'want to do sth. 想要做某事')
c(p, 20, 'v', '/hɪə/', '听（说）', '宾语', [(18, 'p'), (21, 'o')], 'hear about … 听说……的事')
c(p, 21, 'allp', '/ɔːl/', '全部（情况）', '宾语', [(20, 'o'), (25, 'at', 'about the football game', 'at')], 'hear all about … 听……的全部经过')
c(p, 22, 'prep', '/əˈbaʊt/', '关于', '介词', [(25, 'po', 'the football game', 'po'), (21, 'o')], 'hear about … 听说……的事')
c(p, 23, 'the', '/ðə/', '那场', '冠词', [(25, 'po')])
c(p, 24, 'nmod', '/ˈfʊtbɔːl/', '足球', '定语', [(25, 'po')], 'football game 足球比赛')
c(p, 25, 'n', '/ɡeɪm/', '比赛', '介词宾语', [(22, 'pr'), (24, 'at')], 'football game 足球比赛')
c(p, 26, 'adv', '/ˈsʌdənli/', '突然', '状语', [(28, 'p'), (31, 'p')], wb='sudden + -ly → suddenly')
c(p, 27, 'name', '/ˈælən/', '艾伦', '主语', [(28, 'p'), (31, 'p')])
c(p, 28, 'vpast', '/stɒpt/', '停止', '谓语', [(27, 's'), (29, 'o')], 'stop doing sth. 停下正在做的事', 'stop → stopped（双写 p 加 -ed）')
c(p, 29, 'ger', '/ˈtɔːkɪŋ/', '说话', '宾语', [(28, 'p')], 'stop doing sth. 停下正在做的事', 'talk → talking')
c(p, 30, 'conj', '/ənd/', '并且', '连词', [(28, 'p'), (31, 'p')])
c(p, 31, 'vpast', '/lʊkt/', '看', '谓语', [(27, 's'), (32, 'ad')], 'look up 抬头看', 'look → looked')
c(p, 32, 'adv', '/ʌp/', '向上', '状语', [(31, 'p')], 'look up 抬头看')
# ── 第 4 段
p = 'p4'
c(p, 0, 'interj', '/heɪ/', '嘿', '感叹语', [], 'Hey 嘿（叫对方注意）')
c(p, 1, 'auxpres', '/duː/', '（一般现在时问句的助动词，本身不译）', '助动词', [(2, 's'), (3, 'p')], 'Do you …? 你……吗？')
c(p, 2, 'subj', '/juː/', '你（詹姆斯）', '主语', [(1, 'aux'), (3, 'p')])
c(p, 3, 'v', '/smel/', '闻到', '谓语', [(2, 's'), (4, 'o'), (5, 'oc')], 'smell sth. doing 闻到……正在……', 'smell 在问句里用原形，跟在 do 后面')
c(p, 4, 'indef', '/ˈsʌmθɪŋ/', '某个东西', '宾语', [(3, 'p'), (5, 'oc')], 'smell something burning 闻到有东西烧糊了')
c(p, 5, 'ving', '/ˈbɜːnɪŋ/', '正在烧（糊）', '宾语补足语', [(3, 'p'), (4, 'o')], 'smell something burning 闻到有东西烧糊了', 'burn → burning')
c(p, 6, 'interj', '/əʊ/', '哦', '感叹语', [(7, 'exl', 'Oh no', 'exl')], 'Oh no! 哎呀，糟了！')
c(p, 7, 'interj', '/nəʊ/', '不（Oh no! 糟了）', '感叹语', [(6, 'exl')], 'Oh no! 哎呀，糟了！')
c(p, 8, 'subj', '/ðeɪ/', '他们（两个人）', '主语', [(9, 'ap'), (10, 'p')])
c(p, 9, 'allp', '/bəʊθ/', '两个都', '同位语', [(8, 's')], 'they both 他们俩都')
c(p, 10, 'vpast', '/rʌʃt/', '冲；赶紧去', '谓语', [(8, 's'), (11, 'ad'), (14, 'pa', 'into the kitchen', 'pa')], 'rush back into … 冲回……', 'rush → rushed')
c(p, 11, 'adv', '/bæk/', '回', '状语', [(10, 'p')], 'rush back into … 冲回……')
c(p, 12, 'prep', '/ˈɪntə/', '进入', '介词', [(14, 'po'), (10, 'p')])
c(p, 13, 'the', '/ðə/', '那个', '冠词', [(14, 'po')])
c(p, 14, 'n', '/ˈkɪtʃɪn/', '厨房', '介词宾语', [(12, 'pr')])
c(p, 15, 'the', '/ðə/', '那口', '冠词', [(16, 's')])
c(p, 16, 'n', '/pæn/', '平底锅', '主语', [(17, 'lv'), (19, 'pv', 'on fire', 'pv')])
c(p, 17, 'linkpast', '/wɒz/', '处于（着火状态）', '系动词', [(16, 's'), (19, 'pv', 'on fire', 'pv')], wb='is → was')
c(p, 18, 'prep', '/ɒn/', '（on fire 着火）', '介词', [(19, 'po'), (17, 'lv')], 'on fire 着火（正在燃烧）')
c(p, 19, 'nu', '/ˈfaɪə/', '火', '介词宾语', [(18, 'pr')], 'on fire 着火（正在燃烧）')
c(p, 20, 'adj', '/lɑːdʒ/', '大的', '定语', [(21, 's')])
c(p, 21, 'np', '/fleɪmz/', '火苗；火焰', '主语', [(20, 'at'), (23, 'p', 'were jumping', 'p')], wb='flame → flames')
c(p, 22, 'auxpast', '/wə/', '（过去进行时的助动词，本身不译）', '助动词', [(21, 's'), (23, 'p')], PASTPROG)
c(p, 23, 'ving', '/ˈdʒʌmpɪŋ/', '跳；往上蹿', '谓语', [(22, 'aux'), (21, 's'), (26, 'pa', 'into the air', 'pa')], PASTPROG, 'jump → jumping')
c(p, 24, 'prep', '/ˈɪntə/', '进入', '介词', [(26, 'po'), (23, 'p')], 'jump into the air 往空中蹿')
c(p, 25, 'the', '/ði/', '（特指）', '冠词', [(26, 'po')])
c(p, 26, 'nu', '/eə/', '空中', '介词宾语', [(24, 'pr')], 'jump into the air 往空中蹿')
c(p, 27, 'prep', '/ɪn/', '处在（某种状态中）', '介词', [(29, 'po'), (31, 'p')], 'in a panic 惊慌之中')
c(p, 28, 'a', '/ə/', '一（阵）', '冠词', [(29, 'po')], 'in a panic 惊慌之中')
c(p, 29, 'n', '/ˈpænɪk/', '惊慌', '介词宾语', [(27, 'pr')], 'in a panic 惊慌之中')
c(p, 30, 'name', '/dʒeɪmz/', '詹姆斯', '主语', [(31, 'p')])
c(p, 31, 'vpast', '/tɜːnd/', '关掉（炉灶）', '谓语', [(30, 's'), (32, 'prt'), (34, 'o', 'the stove', 'o'), (36, 'ta', 'at once', 'ta')], 'turn off 关掉（炉灶、电器）', 'turn → turned')
c(p, 32, 'prt', '/ɒf/', '（turn off 关掉）', '小品词', [(31, 'p')], 'turn off 关掉（炉灶、电器）')
c(p, 33, 'the', '/ðə/', '那个', '冠词', [(34, 'o')])
c(p, 34, 'n', '/stəʊv/', '炉灶', '宾语', [(31, 'p')], 'turn off the stove 关掉炉灶')
c(p, 35, 'prep', '/ət/', '（at once 立刻）', '介词', [(36, 'po'), (31, 'p')], 'at once 立刻；马上')
c(p, 36, 'n', '/wʌns/', '（at once 立刻）', '介词宾语', [(35, 'pr')], 'at once 立刻；马上')
c(p, 37, 'but', '/bʌt/', '但是', '连词', [(31, 'p'), (39, 'lv')])
c(p, 38, 'subj', '/hiː/', '他（詹姆斯）', '主语', [(39, 'lv')])
c(p, 39, 'linkpast', '/wɒz/', '是', '系动词', [(38, 's'), (41, 'pv', 'so close', 'pv')], wb='is → was')
c(p, 40, 'adv', '/səʊ/', '那么；如此', '状语', [(41, 'pv'), (45, 'cj')], 'so … that … 如此……以至于……（that 后面说结果）')
c(p, 41, 'adj', '/kləʊs/', '近的', '表语', [(39, 'lv'), (40, 'ad'), (44, 'ad', 'to the pan', 'ad')], 'be close to … 离……很近')
c(p, 42, 'prep', '/tə/', '离；到', '介词', [(44, 'po'), (41, 'pv')], 'be close to … 离……很近')
c(p, 43, 'the', '/ðə/', '那口', '冠词', [(44, 'po')])
c(p, 44, 'n', '/pæn/', '平底锅', '介词宾语', [(42, 'pr')])
c(p, 45, 'sub', '/ðət/', '（引出结果，本身不译）', '连词', [(40, 'ad'), (48, 'acl', 'that a flame jumped onto his shirt', 'acl')], 'so … that … 如此……以至于……（that 后面说结果）')
c(p, 46, 'a', '/ə/', '一（朵）', '冠词', [(47, 's')])
c(p, 47, 'n', '/fleɪm/', '火苗', '主语', [(46, 'art'), (48, 'p')])
c(p, 48, 'vpast', '/dʒʌmpt/', '跳', '谓语', [(47, 's'), (51, 'pa', 'onto his shirt', 'pa')], 'jump onto … 跳到……上', 'jump → jumped')
c(p, 49, 'prep', '/ˈɒntə/', '到……上', '介词', [(51, 'po'), (48, 'p')], 'jump onto … 跳到……上')
c(p, 50, 'poss', '/hɪz/', '他的（詹姆斯的）', '限定词', [(51, 'po')])
c(p, 51, 'n', '/ʃɜːt/', '衬衫', '介词宾语', [(49, 'pr'), (50, 'det')])
c(p, 52, 'name', '/dʒeɪmz/', '詹姆斯', '主语', [(53, 'p'), (56, 'p')])
c(p, 53, 'vpast', '/kraɪd/', '大叫', '谓语', [(52, 's'), (54, 'prt')], 'cry out 大叫一声', 'cry → cried（y 变 i 加 -ed）')
c(p, 54, 'prt', '/aʊt/', '（cry out 大叫）', '小品词', [(53, 'p')], 'cry out 大叫一声')
c(p, 55, 'conj', '/ənd/', '然后', '连词', [(53, 'p'), (56, 'p')])
c(p, 56, 'vpast', '/θruː/', '猛地扑（threw himself to the floor 扑倒在地）', '谓语', [(52, 's'), (57, 'o'), (60, 'pa', 'to the floor', 'pa')], 'throw oneself to the floor 扑倒在地', 'throw → threw')
c(p, 57, 'refl', '/hɪmˈself/', '他自己', '宾语', [(56, 'p'), (52, 'ref', 'James')], SELF2, 'him + self → himself')
c(p, 58, 'prep', '/tə/', '到', '介词', [(60, 'po'), (56, 'p')], 'throw oneself to the floor 扑倒在地')
c(p, 59, 'the', '/ðə/', '（特指）', '冠词', [(60, 'po')])
c(p, 60, 'n', '/flɔː/', '地板', '介词宾语', [(58, 'pr')], 'throw oneself to the floor 扑倒在地')
c(p, 61, 'subj', '/hiː/', '他（詹姆斯）', '主语', [(62, 'p')])
c(p, 62, 'vpast', '/pʊt/', '扑灭', '谓语', [(61, 's'), (63, 'prt'), (65, 'o', 'the fire', 'o'), (70, 'ma', 'by rolling on the ground', 'ma')], 'put out 扑灭（火）', 'put → put（过去式和原形一样）')
c(p, 63, 'prt', '/aʊt/', '（put out 扑灭）', '小品词', [(62, 'p')], 'put out 扑灭（火）')
c(p, 64, 'the', '/ðə/', '那（团）', '冠词', [(65, 'o')])
c(p, 65, 'nu', '/ˈfaɪə/', '火（衬衫上的火）', '宾语', [(62, 'p')], 'put out the fire 把火扑灭')
c(p, 66, 'prep', '/baɪ/', '通过；靠', '介词', [(70, 'po', 'rolling on the ground', 'po'), (62, 'p')], 'by doing sth. 靠做某事（说明用什么办法）')
c(p, 67, 'ger', '/ˈrəʊlɪŋ/', '打滚', '介词宾语', [(66, 'pr'), (70, 'pa', 'on the ground', 'pa')], 'by doing sth. 靠做某事；roll on the ground 在地上打滚', 'roll → rolling')
c(p, 68, 'prep', '/ɒn/', '在……上', '介词', [(70, 'po'), (67, 'po')], 'roll on the ground 在地上打滚')
c(p, 69, 'the', '/ðə/', '（特指）', '冠词', [(70, 'po')])
c(p, 70, 'n', '/ɡraʊnd/', '地面', '介词宾语', [(68, 'pr')], 'roll on the ground 在地上打滚')
c(p, 71, 'but', '/bʌt/', '但是', '连词', [(62, 'p'), (74, 'aux')])
c(p, 72, 'the', '/ðə/', '那口', '冠词', [(73, 's')])
c(p, 73, 'n', '/pæn/', '平底锅', '主语', [(76, 'p', 'was still burning', 'p')])
c(p, 74, 'auxpast', '/wəz/', '（过去进行时的助动词，本身不译）', '助动词', [(73, 's'), (76, 'p')], PASTPROG)
c(p, 75, 'adv', '/stɪl/', '仍然；还', '状语', [(76, 'p')])
c(p, 76, 'ving', '/ˈbɜːnɪŋ/', '燃烧', '谓语', [(74, 'aux'), (73, 's'), (75, 'ad')], 'was still burning 还在烧（过去进行时）', 'burn → burning')
# ── 第 5 段
p = 'p5'
c(p, 0, 'vimp', '/ɡet/', '去拿；取', '谓语', [(1, 'o'), (2, 'ad')], 'get water 去取水')
c(p, 1, 'nu', '/ˈwɔːtə/', '水', '宾语', [(0, 'p')], 'get water 去取水')
c(p, 2, 'adv', '/kwɪk/', '快', '状语', [(0, 'p')], wb='口语里 quick 可以当副词用，意思和 quickly 一样')
c(p, 3, 'subj', '/hiː/', '他（詹姆斯）', '主语', [(4, 'p')])
c(p, 4, 'vpast', '/ˈʃaʊtɪd/', '喊', '谓语', [(3, 's'), (2, 'ds', 'Get water quick', 'ds')], wb='shout → shouted')
c(p, 5, 'name', '/ˈælən/', '艾伦', '主语', [(9, 'p', 'was about to do', 'p')])
c(p, 6, 'linkpast', '/wəz/', '（be about to 正要）', '系动词', [(5, 's'), (9, 'p', 'was about to do', 'p')], 'be about to do sth. 正要做某事（整个短语作谓语）', 'is → was')
c(p, 7, 'adj', '/əˈbaʊt/', '即将（be about to 正要）', '表语', [(9, 'p', 'was about to do', 'p')], 'be about to do sth. 正要做某事（整个短语作谓语）')
c(p, 8, 'part', '/tə/', '（不定式符号）', '不定式', [(9, 'p', 'was about to do', 'p')], 'be about to do sth. 正要做某事（整个短语作谓语）')
c(p, 9, 'v', '/duː/', '做（指去取水）', '不定式', [(5, 's'), (10, 'ma')], 'be about to do sth. 正要做某事；do so 这样做')
c(p, 10, 'adv', '/səʊ/', '这样（指去取水）', '方式状语', [(9, 'p'), (1, 'ref', 'Get water')], 'do so 这样做（代替前面说过的事）')
c(p, 11, 'sub', '/wen/', '这时（突然）', '连词', [(9, 'p', 'was about to do', 'p'), (14, 'acl', 'when he stopped short', 'acl')], 'be about to do … when … 正要……这时（突然）……')
c(p, 12, 'subj', '/hiː/', '他（艾伦）', '主语', [(13, 'p')])
c(p, 13, 'vpast', '/stɒpt/', '停住', '谓语', [(12, 's'), (14, 'ad')], 'stop short 猛地停住', 'stop → stopped（双写 p 加 -ed）')
c(p, 14, 'adv', '/ʃɔːt/', '突然地（stop short 猛地停住）', '状语', [(13, 'p')], 'stop short 猛地停住')
c(p, 15, 'complexprep', '/θæŋks/', '多亏（thanks to）', '介词', [(16, 'pr'), (18, 'ra', 'Thanks to the first aid and safety classes', 'ra')], 'thanks to … 多亏了……；由于……')
c(p, 16, 'complexprep', '/tə/', '（thanks to 多亏）', '介词', [(15, 'pr'), (22, 'po', 'the first aid and safety classes', 'po')], 'thanks to … 多亏了……；由于……')
c(p, 17, 'the', '/ðə/', '那些', '冠词', [(22, 'po')])
c(p, 18, 'adj', '/fɜːst/', '（first aid 急救）', '定语', [(22, 'po')], 'first aid 急救')
c(p, 19, 'nu', '/eɪd/', '救助（first aid 急救）', '定语', [(22, 'po')], 'first aid 急救')
c(p, 20, 'conj', '/ənd/', '和', '连词', [(19, 'at', 'first aid', 'at'), (21, 'at')])
c(p, 21, 'nmod', '/ˈseɪfti/', '安全', '定语', [(22, 'po')], 'safety class 安全课', 'safe + -ty → safety')
c(p, 22, 'np', '/ˈklɑːsɪz/', '课', '介词宾语', [(16, 'pr'), (19, 'at', 'first aid', 'at'), (21, 'at'), (26, 'rcl', 'he took at school', 'rcl')], 'take a class 上课', 'class → classes')
c(p, 23, 'subj', '/hiː/', '他（艾伦）', '主语', [(24, 'p')])
c(p, 24, 'vpast', '/tʊk/', '上（课）', '谓语', [(23, 's'), (22, 'ant', 'classes'), (26, 'pa', 'at school', 'pa')], 'take a class 上课；he took at school 前面省略了 that，修饰 classes', 'take → took')
c(p, 25, 'prep', '/ət/', '在', '介词', [(26, 'po'), (24, 'p')], 'at school 在学校')
c(p, 26, 'n', '/skuːl/', '学校', '介词宾语', [(25, 'pr')], 'at school 在学校')
c(p, 27, 'subj', '/hiː/', '他（艾伦）', '主语', [(28, 'p')])
c(p, 28, 'vpast', '/njuː/', '知道', '谓语', [(27, 's'), (32, 'ocl', 'that water could make oil fires much worse', 'ocl')], wb='know → knew')
c(p, 29, 'sub', '/ðət/', '（引出宾语从句，本身不译）', '连词', [(28, 'p'), (32, 'ocl', 'that water could make oil fires much worse', 'ocl')])
c(p, 30, 'nu', '/ˈwɔːtə/', '水', '主语', [(31, 'mv'), (32, 'p')])
c(p, 31, 'couldpast', '/kʊd/', '会；可能', '情态动词', [(30, 's'), (32, 'p')], '主句 knew 是过去时，宾语从句里 can 也变成 could')
c(p, 32, 'v', '/meɪk/', '使', '谓语', [(30, 's'), (34, 'o', 'oil fires', 'o'), (36, 'oc', 'much worse', 'oc')], 'make + 宾语 + 形容词：使……变得……')
c(p, 33, 'nmod', '/ɔɪl/', '油', '定语', [(34, 'o')], 'oil fire 油火（油烧起来的火）')
c(p, 34, 'np', '/ˈfaɪəz/', '火；火灾', '宾语', [(32, 'p'), (33, 'at'), (36, 'oc', 'much worse', 'oc')], 'oil fire 油火（油烧起来的火）', 'fire → fires')
c(p, 35, 'adv', '/mʌtʃ/', '……得多', '状语', [(36, 'oc')], 'much + 比较级：……得多')
c(p, 36, 'comp', '/wɜːs/', '更糟的', '宾语补足语', [(32, 'p'), (34, 'o'), (35, 'ad')], 'make + 宾语 + 形容词：使……变得……', 'bad → worse → worst')
c(p, 37, 'adv', '/ɪnˈsted/', '改为（去拿灭火器）', '状语', [(39, 'p')], 'instead 代替；改为——不去接水，改去拿灭火器')
c(p, 38, 'subj', '/hiː/', '他（艾伦）', '主语', [(39, 'p')])
c(p, 39, 'vpast', '/rʌʃt/', '冲；赶紧去', '谓语', [(38, 's'), (44, 'pua', 'to get the fire extinguisher', 'pua')], 'rush to do sth. 赶紧去做某事', 'rush → rushed')
c(p, 40, 'part', '/tə/', '（不定式符号）', '不定式', [(44, 'inf', 'to get the fire extinguisher', 'pua')], 'rush to do sth. 赶紧去做某事')
c(p, 41, 'v', '/ɡet/', '拿；取', '目的状语', [(39, 'p'), (44, 'o', 'the fire extinguisher', 'o')], 'get the fire extinguisher 去拿灭火器')
c(p, 42, 'the', '/ðə/', '那个', '冠词', [(44, 'o')])
c(p, 43, 'nmod', '/ˈfaɪə/', '火', '定语', [(44, 'o')], 'fire extinguisher 灭火器')
c(p, 44, 'n', '/ɪkˈstɪŋɡwɪʃə/', '灭火器', '宾语', [(41, 'pua'), (43, 'at')], 'fire extinguisher 灭火器', 'extinguish（熄灭）+ -er → extinguisher')
c(p, 45, 'prep', '/ɪn/', '在……之内', '介词', [(46, 'po'), (54, 'p')], 'in seconds 几秒钟之内')
c(p, 46, 'np', '/ˈsekəndz/', '秒', '介词宾语', [(45, 'pr')], 'in seconds 几秒钟之内', 'second → seconds')
c(p, 47, 'the', '/ðə/', '那（团）', '冠词', [(48, 's')])
c(p, 48, 'nu', '/ˈfaɪə/', '火', '主语', [(52, 'at', 'in the burning pan', 'at'), (55, 'p', 'was put out', 'p')])
c(p, 49, 'prep', '/ɪn/', '在……里', '介词', [(52, 'po'), (48, 's')])
c(p, 50, 'the', '/ðə/', '那口', '冠词', [(52, 'po')])
c(p, 51, 'ving', '/ˈbɜːnɪŋ/', '正在燃烧的', '定语', [(52, 'po')], wb='burn → burning（-ing 形式作定语）')
c(p, 52, 'n', '/pæn/', '平底锅', '介词宾语', [(49, 'pr'), (51, 'at')])
c(p, 53, 'auxpast', '/wəz/', '（被动语态的助动词，本身不译）', '助动词', [(48, 's'), (54, 'p')], 'was + 过去分词：一般过去时的被动（火“被”扑灭）')
c(p, 54, 'pp', '/pʊt/', '扑灭（put out 的过去分词）', '谓语', [(53, 'aux'), (55, 'prt'), (48, 's')], 'be put out 被扑灭', 'put → put → put')
c(p, 55, 'prt', '/aʊt/', '（put out 扑灭）', '小品词', [(54, 'p')], 'be put out 被扑灭')
# ── 第 6 段
p = 'p6'
c(p, 0, 'linkpres', '/ɑː/', '是', '系动词', [(1, 's'), (2, 'pv')], 'Are you OK? 你没事吧？')
c(p, 1, 'subj', '/juː/', '你（詹姆斯）', '主语', [(0, 'lv'), (2, 'pv')])
c(p, 2, 'adj', '/ˌəʊˈkeɪ/', '没事的；好的', '表语', [(0, 'lv')], 'Are you OK? 你没事吧？')
c(p, 3, 'name', '/ˈælən/', '艾伦', '主语', [(4, 'p')])
c(p, 4, 'vpast', '/ɑːskt/', '问', '谓语', [(3, 's'), (6, 'o', 'his friend', 'o'), (2, 'ds', 'Are you OK', 'ds')], wb='ask → asked')
c(p, 5, 'poss', '/hɪz/', '他的（艾伦的）', '限定词', [(6, 'o')])
c(p, 6, 'n', '/frend/', '朋友（詹姆斯）', '宾语', [(4, 'p'), (5, 'det')])
c(p, 7, 'subj', '/aɪ/', '我（詹姆斯）', '主语', [(8, 'p')])
c(p, 8, 'vpres', '/θɪŋk/', '认为；觉得', '谓语', [(7, 's'), (9, 'o')], 'I think so. 我想是吧（我觉得没事）')
c(p, 9, 'adv', '/səʊ/', '这样（指“没事”）', '宾语', [(8, 'p')], 'I think so. 我想是吧（我觉得没事）')
c(p, 10, 'name', '/dʒeɪmz/', '詹姆斯', '主语', [(11, 'p')])
c(p, 11, 'vpast', '/sed/', '说', '谓语', [(10, 's'), (9, 'ds', 'I think so', 'ds')], wb='say → said')
c(p, 12, 'itf', '/ɪt/', '（形式主语，本身不译）', '形式主语', [(13, 'lv'), (20, 'rs', 'that his shirt wasn’t too thin', 'rs')], 'It was lucky that … ……真是幸运')
c(p, 13, 'linkpast', '/wəz/', '是', '系动词', [(12, 'fs'), (14, 'pv')], 'It was lucky that … ……真是幸运')
c(p, 14, 'adj', '/ˈlʌki/', '幸运的', '表语', [(13, 'lv')], 'It was lucky that … ……真是幸运', 'luck + -y → lucky')
c(p, 15, 'sub', '/ðət/', '（引出真正的主语，本身不译）', '连词', [(12, 'fs'), (20, 'rs', 'that his shirt wasn’t too thin', 'rs')], 'It was lucky that … ……真是幸运')
c(p, 16, 'poss', '/hɪz/', '他的（詹姆斯的）', '限定词', [(17, 's')])
c(p, 17, 'n', '/ʃɜːt/', '衬衫', '主语', [(18, 'lv'), (20, 'pv', 'too thin', 'pv')])
c(p, 18, 'linkneg', '/ˈwɒznt/', '不是', '系动词', [(17, 's'), (20, 'pv', 'too thin', 'pv')], 'not too … 不太……', 'was not → wasn’t')
c(p, 19, 'adv', '/tuː/', '太', '状语', [(20, 'pv')], 'not too … 不太……')
c(p, 20, 'adj', '/θɪn/', '薄的', '表语', [(18, 'lv'), (19, 'ad')], 'not too … 不太……')
c(p, 21, 'poss', '/hɪz/', '他的（詹姆斯的）', '限定词', [(22, 's')])
c(p, 22, 'n', '/ɑːm/', '手臂', '主语', [(23, 'lv'), (24, 'pv')])
c(p, 23, 'linkpast', '/wəz/', '是', '系动词', [(22, 's'), (24, 'pv')])
c(p, 24, 'adj', '/red/', '红的', '表语', [(23, 'lv')])
c(p, 25, 'but', '/bʌt/', '但是', '连词', [(23, 'lv'), (28, 'p')])
c(p, 26, 'itp', '/ɪt/', '它（手臂）', '主语', [(28, 'p', 'didn’t hurt', 'p'), (22, 'ref', 'His arm')])
c(p, 27, 'auxneg', '/ˈdɪdnt/', '（一般过去时的否定，本身不译）', '助动词', [(26, 's'), (28, 'p')], 'didn’t + 动词原形：一般过去时的否定', 'did not → didn’t')
c(p, 28, 'v', '/hɜːt/', '疼', '谓语', [(26, 's'), (27, 'aux'), (30, 'ad', 'very much', 'ad')], 'not … very much 不太……')
c(p, 29, 'adv', '/ˈveri/', '非常', '状语', [(30, 'ad')], 'not … very much 不太……')
c(p, 30, 'adv', '/mʌtʃ/', '很；非常', '状语', [(28, 'p'), (29, 'ad')], 'not … very much 不太……')
c(p, 31, 'adv', '/ˈmeɪbi/', '也许', '状语', [(33, 'mv')], 'Maybe we should … 也许我们该……（提建议）')
c(p, 32, 'subj', '/wiː/', '我们（詹姆斯和艾伦）', '主语', [(33, 'mv'), (34, 'p')])
c(p, 33, 'should', '/ʃʊd/', '应该（提建议）', '情态动词', [(32, 's'), (34, 'p')], SHOULD)
c(p, 34, 'v', '/iːt/', '吃', '谓语', [(33, 'mv'), (35, 'prt'), (36, 'ta')], 'eat out 出去吃饭（在外面吃）')
c(p, 35, 'prt', '/aʊt/', '（eat out 出去吃饭）', '小品词', [(34, 'p')], 'eat out 出去吃饭（在外面吃）')
c(p, 36, 'adv', '/təˈnaɪt/', '今晚', '时间状语', [(34, 'p')], wb='to + night → tonight')
c(p, 37, 'name', '/dʒeɪmz/', '詹姆斯', '主语', [(38, 'p')])
c(p, 38, 'vpast', '/sed/', '说', '谓语', [(37, 's'), (36, 'ds', 'Maybe we should eat out tonight', 'ds'), (41, 'acl', 'as he ran cool water over his arm', 'ta')], wb='say → said')
c(p, 39, 'sub', '/æz/', '一边……（同时）', '连词', [(38, 'p'), (41, 'acl', 'as he ran cool water over his arm', 'ta')], 'as + 句子：一边……一边……（两件事同时）')
c(p, 40, 'subj', '/hiː/', '他（詹姆斯）', '主语', [(41, 'p')])
c(p, 41, 'vpast', '/ræn/', '让（水）流', '谓语', [(40, 's'), (43, 'o', 'cool water', 'o'), (46, 'pa', 'over his arm', 'pa')], 'run water over … 用水冲……', 'run → ran')
c(p, 42, 'adj', '/kuːl/', '凉的', '定语', [(43, 'o')], 'cool water 凉水')
c(p, 43, 'nu', '/ˈwɔːtə/', '水', '宾语', [(41, 'p'), (42, 'at')], 'cool water 凉水')
c(p, 44, 'prep', '/ˈəʊvə/', '在……上（流过）', '介词', [(46, 'po', 'his arm', 'po'), (41, 'p')], 'run water over … 用水冲……')
c(p, 45, 'poss', '/hɪz/', '他的（詹姆斯的）', '限定词', [(46, 'po')])
c(p, 46, 'n', '/ɑːm/', '手臂', '介词宾语', [(44, 'pr'), (45, 'det')])
c(p, 47, 'adv', '/ʃɔː/', '当然；好啊', '独立成分', [], 'Sure. 好啊（答应对方）')
c(p, 48, 'subj', '/wiː/', '我们（詹姆斯和艾伦）', '主语', [(49, 'mv'), (50, 'p')])
c(p, 49, 'couldok', '/kʊd/', '可以（委婉）', '情态动词', [(48, 's'), (50, 'p')], COULD)
c(p, 50, 'v', '/duː/', '做', '谓语', [(49, 'mv'), (51, 'o')])
c(p, 51, 'demo', '/ðæt/', '那（指出去吃饭）', '宾语', [(50, 'p'), (35, 'ref', 'eat out')])
c(p, 52, 'qw', '/wɒt/', '什么', '宾语', [(55, 'p')], 'What do you want? 你想吃什么？')
c(p, 53, 'auxpres', '/duː/', '（一般现在时问句的助动词，本身不译）', '助动词', [(54, 's'), (55, 'p')])
c(p, 54, 'subj', '/juː/', '你（詹姆斯）', '主语', [(53, 'aux'), (55, 'p')])
c(p, 55, 'vpres', '/wɒnt/', '想要', '谓语', [(54, 's'), (52, 'o')], 'What do you want? 你想吃什么？')
c(p, 56, 'indef', '/ˈeniθɪŋ/', '什么吃的都行', '宾语', [(59, 'po', 'fried chicken', 'po')], 'Anything but fried chicken. 我想吃什么都行，唯独不想吃炸鸡。')
c(p, 57, 'prep', '/bət/', '除了', '介词', [(59, 'po', 'fried chicken', 'po'), (56, 'o')], 'anything but … 除了……什么都行')
c(p, 58, 'adj', '/fraɪd/', '油炸的', '定语', [(59, 'po')], 'fried chicken 炸鸡')
c(p, 59, 'nu', '/ˈtʃɪkɪn/', '鸡肉', '介词宾语', [(57, 'pr'), (58, 'at')], 'fried chicken 炸鸡')
c(p, 60, 'subj', '/hiː/', '他（詹姆斯）', '主语', [(61, 'p')])
c(p, 61, 'vpast', '/sed/', '说', '谓语', [(60, 's'), (62, 'ma'), (59, 'ds', 'Anything but fried chicken', 'ds')], wb='say → said')
c(p, 62, 'adv', '/ˈsædli/', '难过地', '方式状语', [(61, 'p')], wb='sad + -ly → sadly')

# ── 检查：每个词都有卡，显示文字和原文对得上
cl = lambda s: ''.join(ch for ch in s if ch not in '.,!?;:“”"')
for pk in W:
    ws = [x['w'] for x in W[pk]['words']]
    assert set(WC[pk]) == {str(i) for i in range(len(ws))}, (pk, set(map(str, range(len(ws)))) - set(WC[pk]))
    for i, d in WC[pk].items():
        for r in d['lk']:
            assert 0 <= r[0] < len(ws), (pk, i, r)
            if len(r) > 2:
                txt = r[2].split(); j = r[0]; ok = any(' '.join(cl(w) for w in ws[a:a + len(txt)]) == r[2] for a in range(max(0, j - len(txt) + 1), j + 1))
                assert ok, (pk, i, r)
json.dump(WC, open(os.path.join(D, 'wordcards.json'), 'w'), ensure_ascii=False, indent=1)

# ── 段落数据（paras_def.py）：颜色槽 bal（蓝）= James；chopin（金）= Allen；folk（红）= 锅里的油和火
# 标记：方框 = 连起关系的词（while、followed、so … that、Instead、by、Thanks to）；下划线 = 单元语法（反身代词、should / could）和关键短语
NOTE_POS = {'noun': 'n.', 'verb': 'v.', 'adj': 'adj.', 'adv': 'adv.', 'prep': 'prep.', 'pron': 'pron.', 'conj': 'conj.', 'det': 'det.', 'num': 'num.', 'aux': 'aux.', 'part': 'part.', 'interj': 'interj.'}
P = {}
def para(pk, no, sent, chunks, refs, anat, marks, actors, routes):
    note, noteOf = {}, {}
    for i, d in WC[pk].items():
        key = f'w{i}'; note[key] = [cl(d['w']).replace('’', '’'), d['ipa'], NOTE_POS[d['pos']], d['mean']]; noteOf[int(i)] = key
    P[pk] = dict(no=no, sent=sent, chunks=chunks, refs=refs, note=note, noteOf=noteOf, anat=anat, marks=marks, actors=actors, routes=routes)
rt = lambda a, b, t: {i: t for i in range(a, b + 1)}
para('p1', 1, [[0, 8], [9, 28]],
     [R(0, 1), R(2, 4), R(5, 8), R(9, 13), R(14, 18), R(19, 21), R(22, 25), R(26, 28)],
     {'bal': [[0], [6]], 'chopin': [[7, 8]]}, {},
     [[], [['under', [28]]]],
     {'bal': ['w0', [0], 'James'], 'chopin': ['w8', [8], 'Allen']},
     {'bal': {**rt(1, 4, 'lived in the city'), **rt(22, 28, 'do many things themselves')}, 'chopin': rt(14, 18, 'living away from their families')})
para('p2', 2, [[0, 7], [8, 14], [15, 31], [32, 46]],
     [R(0, 2), R(3, 7), R(8, 10), R(11, 14), R(15, 20), R(21, 26), R(27, 31), R(32, 35), R(36, 39), R(40, 46)],
     {'bal': [[2], [9], [16], [28], [34]], 'folk': [[11], R(13, 14), R(23, 24)], 'chopin': [[45]]},
     {2: [
       {'id': 'then', 'parts': [['Then', 'ink']], 'kind': 'trunk', 'g': '然后', 'gl': '状语', 'ps': [15]},
       {'id': 'he', 'parts': [['he', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '他（詹姆斯）', 'gl': '主语', 'ps': [16]},
       {'id': 'on', 'parts': [['turned on', 'ink'], [' the stove', 'folk']], 'kind': 'trunk', 'ref': 'folk', 'g': '打开了炉灶', 'gl': '谓语一 + 宾语（turn on 打开）', 'ps': R(17, 20)},
       {'id': 'left', 'parts': [['and left', 'ink']], 'kind': 'trunk', 'g': '并且让……', 'gl': '谓语二（and 连着两个并列谓语）', 'ps': [21, 22]},
       {'id': 'oil', 'parts': [['the oil', 'folk']], 'kind': 'trunk', 'ref': 'folk', 'g': '油', 'gl': '宾语', 'ps': [23, 24]},
       {'id': 'heat', 'parts': [['to heat', 'folk']], 'kind': 'mod', 'head': 'oil', 'ref': 'folk', 'q': 'Left the oil to do what? 让油怎样？', 'g': '让锅里的油自己变热', 'gl': '宾语补足语（leave + 宾语 + to do）', 'ps': [25, 26]},
       {'id': 'while', 'parts': [['while ', 'ink'], ['he', 'bal'], [' prepared the chicken.', 'ink']], 'kind': 'next', 'ref': 'bal', 'q': 'What was he doing at the same time? 同时他在做什么？', 'g': '同时他在处理鸡肉', 'gl': '时间状语从句（while 引出同时发生的事）', 'ps': R(27, 31)}]},
     [[], [], [['box', [27]], ['under', R(22, 26)]], [['box', [40, 41]]]],
     {'bal': ['w2', [2], 'James'], 'folk': ['w11', [11], 'oil'], 'chopin': ['w45', [45], 'Allen']},
     {'bal': rt(5, 7, 'make fried chicken'), 'folk': {**rt(10, 14, 'poured oil into a pan'), **rt(22, 26, 'left the oil to heat')}, 'chopin': rt(43, 46, 'the sound of Allen singing')})
para('p3', 3, [[0, 5], [6, 7], [8, 9], [10, 16], [17, 25], [26, 32]],
     [R(0, 1), R(2, 5), R(6, 7), R(8, 9), R(10, 12), R(13, 16), R(17, 20), R(21, 25), R(26, 29), R(30, 32)],
     {'chopin': [[2], [6], [12], [27]], 'bal': [[10], [17]]}, {},
     [[], [], [], [['box', [11]]], [], [['under', [28, 29]], ['under', [31, 32]]]],
     {'chopin': ['w2', [2], 'Allen'], 'bal': ['w10', [10], 'James']},
     {'chopin': {**rt(3, 5, 'called out happily'), **rt(28, 32, 'stopped talking and looked up')}, 'bal': rt(11, 16, 'followed him into the living room')})
para('p4', 4, [[0, 5], [6, 7], [8, 14], [15, 19], [20, 26], [27, 36], [37, 51], [52, 60], [61, 76]],
     [R(0, 0), R(1, 5), R(6, 7), R(8, 11), R(12, 14), R(15, 19), R(20, 23), R(24, 26), R(27, 29), R(30, 34), R(35, 36), R(37, 41), R(42, 44), R(45, 48), R(49, 51), R(52, 54), R(55, 57), R(58, 60), R(61, 65), R(66, 70), R(71, 76)],
     {'bal': [[2], [30], [38], [50], [52], [57], [61]], 'folk': [R(15, 16), [21], [44], [47], [65], R(72, 73)], 'chopin': [[8, 9]]},
     {6: [
       {'id': 'but', 'parts': [['But', 'ink']], 'kind': 'trunk', 'g': '但是', 'gl': '连词', 'ps': [37]},
       {'id': 'he', 'parts': [['he', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '他（詹姆斯）', 'gl': '主语', 'ps': [38]},
       {'id': 'was', 'parts': [['was', 'ink']], 'kind': 'trunk', 'g': '是', 'gl': '系动词', 'ps': [39]},
       {'id': 'close', 'parts': [['so close', 'bal']], 'kind': 'trunk', 'ref': 'bal', 'g': '那么近', 'gl': '表语（so 修饰 close）', 'ps': [40, 41]},
       {'id': 'pan', 'parts': [['to the pan', 'folk']], 'kind': 'mod', 'head': 'close', 'ref': 'folk', 'q': 'Close to what? 离什么近？', 'g': '离那口锅', 'gl': '状语（介词短语，说明离哪儿近）', 'ps': R(42, 44)},
       {'id': 'that', 'parts': [['that ', 'ink'], ['a flame', 'folk'], [' jumped onto ', 'ink'], ['his shirt.', 'bal']], 'kind': 'next', 'ref': 'folk', 'q': 'So close that what happened? 近到发生了什么？', 'g': '一朵火苗跳到了他的衬衫上', 'gl': '结果状语从句（so … that：如此……以至于）', 'ps': R(45, 51)}]},
     [[], [], [], [], [], [], [['box', [40]], ['box', [45]]], [['under', [57]]], [['box', [66]]]],
     {'bal': ['w30', [30], 'James'], 'folk': ['w16', [15, 16], 'The pan'], 'chopin': ['w8', [8, 9], 'They both']},
     {'folk': {**rt(3, 5, 'smell something burning'), **rt(18, 19, 'on fire'), **rt(20, 26, 'jumping into the air'), **rt(75, 76, 'still burning')}, 'bal': {**rt(40, 44, 'so close to the pan'), **rt(56, 60, 'threw himself to the floor'), **rt(66, 70, 'by rolling on the ground')}})
para('p5', 5, [[0, 4], [5, 14], [15, 36], [37, 44], [45, 55]],
     [R(0, 2), R(3, 4), R(5, 10), R(11, 14), R(15, 22), R(23, 26), R(27, 29), R(30, 36), R(37, 39), R(40, 44), R(45, 46), R(47, 52), R(53, 55)],
     {'bal': [[3]], 'chopin': [[5], [12], [23], [27], [38]], 'folk': [R(33, 34), R(47, 48), R(50, 52)]},
     {2: [
       {'id': 'thanks', 'parts': [['Thanks to the first aid and safety classes', 'chopin']], 'kind': 'next', 'ref': 'chopin', 'q': 'Thanks to what? 多亏了什么？', 'g': '多亏了急救和安全课', 'gl': '原因状语（thanks to 引出原因）', 'ps': R(15, 22)},
       {'id': 'took', 'parts': [['he', 'chopin'], [' took at school,', 'ink']], 'kind': 'mod', 'head': 'thanks', 'ref': 'chopin', 'q': 'Which classes? 哪些课？', 'g': '他在学校上过的', 'gl': '定语从句（省略了 that，修饰 classes）', 'ps': R(23, 26)},
       {'id': 'he', 'parts': [['he', 'chopin']], 'kind': 'trunk', 'ref': 'chopin', 'g': '他（艾伦）', 'gl': '主语', 'ps': [27]},
       {'id': 'knew', 'parts': [['knew', 'ink']], 'kind': 'trunk', 'g': '知道', 'gl': '谓语', 'ps': [28]},
       {'id': 'that', 'parts': [['that ', 'ink'], ['water', 'ink'], [' could make ', 'ink'], ['oil fires', 'folk'], [' much worse!', 'ink']], 'kind': 'mod', 'head': 'knew', 'ref': 'folk', 'q': 'Knew what? 知道什么？', 'g': '水会让油火烧得更厉害', 'gl': '宾语从句（that 引导）；从句里 make + 宾语 + 形容词，much 修饰比较级 worse', 'ps': R(29, 36)}]},
     [[['under', [0, 1]]], [['under', [13, 14]]], [['box', [15, 16]]], [['box', [37]]], [['under', [53, 54, 55]]]],
     {'chopin': ['w5', [5], 'Allen'], 'bal': ['w3', [3], 'he'], 'folk': ['w48', [47, 48], 'the fire']},
     {'chopin': {**rt(13, 14, 'stopped short'), **rt(30, 36, 'water could make oil fires much worse'), **rt(41, 44, 'get the fire extinguisher')}, 'folk': rt(53, 55, 'was put out')})
para('p6', 6, [[0, 6], [7, 11], [12, 20], [21, 30], [31, 46], [47, 51], [52, 55], [56, 62]],
     [R(0, 2), R(3, 6), R(7, 9), R(10, 11), R(12, 15), R(16, 20), R(21, 24), R(25, 30), R(31, 36), R(37, 38), R(39, 46), R(47, 51), R(52, 55), R(56, 59), R(60, 62)],
     {'chopin': [[3]], 'bal': [[1], R(5, 6), [7], [10], [16], [21], [37], [40], [45], [60]]},
     {},
     [[], [], [], [], [['under', [33]]], [['under', [49]]], [], []],
     {'chopin': ['w3', [3], 'Allen'], 'bal': ['w10', [10], 'James']},
     {'chopin': {**rt(0, 2, 'Are you OK?'), **rt(49, 51, 'we could do that')}, 'bal': {**rt(18, 20, 'wasn’t too thin'), **rt(33, 35, 'we should eat out'), **rt(41, 46, 'ran cool water over his arm'), **rt(56, 59, 'Anything but fried chicken')}})
for pk in P:          # 意群、句子都要盖住每个词
    n = len(W[pk]['words']); assert sorted(i for ch in P[pk]['chunks'] for i in ch) == list(range(n)), pk
    assert P[pk]['sent'][0][0] == 0 and P[pk]['sent'][-1][1] == n - 1, pk
    for si, nodes in P[pk]['anat'].items():
        a, b = P[pk]['sent'][si]; assert sorted(i for nd in nodes for i in nd['ps']) == list(range(a, b + 1)), (pk, si)
    assert len(P[pk]['marks']) == len(P[pk]['sent']), pk
with open(os.path.join(D, 'paras_def.py'), 'w') as f:
    f.write('"""Per-paragraph data, 八下 Unit 2 Section B 1b (A Cooking Accident). 由 mk_data.py 生成，别手改。\n颜色槽：bal（蓝）= James；chopin（金）= Allen；folk（红）= 锅里的油和火。"""\n')
    f.write('P = ' + pprint.pformat(P, width=200, sort_dicts=False) + '\n')
# ── 旧格式词卡（按 note key）
CARDS = {pk: {k: {'pos': {'aux': 'verb', 'interj': 'phr'}.get(WC[pk][k[1:]]['pos'], WC[pk][k[1:]]['pos']), 'role': v[3], 'scene': '', 'links': []} for k, v in P[pk]['note'].items()} for pk in P}
json.dump(CARDS, open(os.path.join(D, 'cards.json'), 'w'), ensure_ascii=False, indent=1)
exec(open(os.path.join(D, 'mk_ent.py')).read())
