# entmap.json 和 exercise.json（由 mk_data.py 末尾 exec 进来，用它的 D、P、W、json、os）
# entmap：每个词 → 画面里的东西（ent，名字见 scenes.js 的 LESSON_ENTS）、停在哪个词读完以后（focus）、再演一遍从哪开始（play）、介词的参照物（ground）、墙上瓶子的效果（viz）
E = {}
def e(pk, idx, ent, focus, **kw):
    for i in (idx if isinstance(idx, (list, range)) else [idx]):
        E.setdefault(pk, {'words': {}})['words'][str(i)] = {'ent': ent, 'focus': focus, 'scene': '', **kw}
R = lambda a, b: list(range(a, b + 1))
NP = dict(play=False)
# ── 第 1 段：报纸、整面墙、他一生的脚印、粮食、空地上的花
p = 'p1'
e(p, R(0, 3), '', 3, **NP)
e(p, [4, 5, 6], '', 8); e(p, 7, '', 8, **NP); e(p, 8, 'bank', 8, play=8)
e(p, 9, 'paper', 11); e(p, [10, 11], 'paper', 11); e(p, 12, '', 12, **NP)
e(p, R(13, 16), 'photo', 16); e(p, 17, '', 18, **NP); e(p, 18, '', 18, **NP); e(p, R(19, 22), '', 22, **NP)
e(p, R(23, 25), 'photo', 25); e(p, 26, '', 30, **NP); e(p, 27, 'zyMem', 30, **NP); e(p, R(28, 30), 'zyMem', 30)
e(p, 31, 'zyMem', 32, **NP); e(p, 32, 'wild', 32); e(p, 33, '', 34, **NP); e(p, 34, 'bank', 34, viz='lit')
e(p, R(35, 37), '', 37, **NP); e(p, 38, 'photo', 38); e(p, 39, 'bank', 42, play=38, viz='team'); e(p, R(40, 42), 'bank', 42, viz='team')
e(p, 43, 'bank', 46); e(p, R(44, 46), 'bank', 46)
e(p, R(47, 49), 'bank', 49, viz='lit'); e(p, 50, 'bank', 55, viz='lit', **NP); e(p, R(51, 55), 'bank', 55, viz='lit')
e(p, 56, 'crops', 62, ground='bank', viz='food'); e(p, [57, 58], 'crops', 62, viz='food'); e(p, 59, '', 62, **NP); e(p, 60, 'crops', 62, viz='food', **NP); e(p, 61, '', 62, **NP); e(p, 62, 'crops', 62, viz='food')
e(p, 63, '', 64, **NP); e(p, 64, 'bank', 64, viz='lit'); e(p, [65, 66], '', 66, **NP); e(p, 67, '', 67, **NP)
e(p, [68, 69], 'wild', 69); e(p, [70, 71], '', 71, **NP); e(p, 72, 'wild', 76, play=72); e(p, [73, 74, 75], '', 75, **NP); e(p, 76, 'wild', 76)
E[p]['pins'] = {'photo': 'Zhong Yang', 'bank': 'banks', 'crops': 'food', 'wild': 'plants', 'paper': 'news'}
E[p]['pick'] = ['photo', 'paper', 'bank', 'crops', 'wild']
# ── 第 2 段：孩子、1964 的石碑、书、大学的门、收音机、桌角的植物、复旦、手心的种子
p = 'p2'
e(p, [0, 1], 'boy', 5); e(p, 2, '', 5, **NP); e(p, 3, 'boy', 5, **NP); e(p, 4, 'boy', 5, ground='s64'); e(p, 5, 's64', 5)
e(p, 6, 'boy', 9); e(p, 7, 'boy', 9); e(p, 8, '', 9, **NP); e(p, 9, 'boy', 9)
e(p, 10, 'boy', 18); e(p, 11, 'boy', 18, **NP); e(p, 12, '', 14, **NP); e(p, [13, 14], 'boy', 14); e(p, 15, '', 18, **NP); e(p, [16, 17], '', 18, **NP); e(p, 18, 'boy', 18)
e(p, 19, 'book', 21, ground='boy'); e(p, [20, 21], 'book', 21); e(p, 22, 'boy', 23); e(p, 23, 'book', 23, **NP)
e(p, 24, 'boy', 28); e(p, [25, 26], '', 28, **NP); e(p, [27, 28], 'boy', 28)
e(p, 29, 'boy', 30, play=29); e(p, 30, 'uni', 30); e(p, 31, 'boy', 36); e(p, 32, '', 36, **NP); e(p, R(33, 36), 'boy', 36)
e(p, 37, 'uni', 37); e(p, 38, 'boy', 41); e(p, 39, 'radio', 41, **NP); e(p, [40, 41], 'radio', 41)
e(p, 42, '', 47, **NP); e(p, 43, 'pot', 47, viz=None); e(p, 44, 'boy', 47, **NP); e(p, 45, 'boy', 47); e(p, 46, 'pot', 47, ground='boy'); e(p, 47, 'pot', 47)
e(p, 48, '', 53, **NP); e(p, [49, 50, 51], '', 53, **NP); e(p, 52, '', 53, **NP); e(p, 53, 'pot', 53)
e(p, 54, 'palm', 56); e(p, [55, 56], 'palm', 56)
e(p, 57, 'zy', 62, **NP); e(p, 58, '', 59, **NP); e(p, 59, 'palm', 59); e(p, 60, '', 62, **NP); e(p, 61, 'zy', 62); e(p, 62, 'zy', 62)
e(p, 63, 'palm', 70); e(p, 64, 'zy', 67); e(p, 65, 'zy', 67, **NP); e(p, 66, '', 67, **NP); e(p, 67, 'zy', 67); e(p, 68, 'zy', 70, ground='fudan'); e(p, [69, 70], 'fudan', 70)
E[p]['pins'] = {'boy': 'Zhong Yang', 'zy': 'professor', 'uni': 'university', 'radio': 'radio', 'fudan': 'Fudan University', 'pot': 'plants', 's64': '1964', 'palm': 'seeds'}
E[p]['pick'] = ['boy', 'zy', 'uni', 'radio', 'pot', 'fudan', 's64', 'palm']
# ── 第 3 段：墙（原有的六排、空着的西藏那一排）、钟扬、2001 的石碑、路、雪山
p = 'p3'
e(p, 0, '', 12, **NP); e(p, 1, '', 12, **NP); e(p, 2, '', 12); e(p, [3, 4, 5], '', 5)
e(p, 6, '', 12, **NP); e(p, 7, 'kinds', 12, **NP); e(p, R(8, 12), 'kinds', 12)
e(p, 13, 'zy', 16); e(p, [14, 15], 'zy', 16); e(p, 16, 'zy', 22, play=16); e(p, 17, '', 22, **NP); e(p, [18, 19], '', 22, **NP)
e(p, [20, 21, 22], 'row', 22); e(p, 23, 'row', 25); e(p, [24, 25], 'row', 27); e(p, 26, 'row', 27, ground='xizang'); e(p, 27, 'xizang', 27)
e(p, 28, 'zy', 34); e(p, 29, 'zy', 34, play=28); e(p, 30, 'xizang', 30); e(p, 31, '', 34, **NP); e(p, 32, 'zy', 34, **NP); e(p, 33, '', 34, **NP); e(p, 34, 'zy', 34)
e(p, 35, 'zy', 36, ground='s01'); e(p, 36, 's01', 36); e(p, 37, 'zy', 42); e(p, 38, 'zy', 42, play=38); e(p, 39, 'zy', 42); e(p, 40, 'zy', 42, play=38); e(p, 41, 'zy', 42, ground='xizang', play=38); e(p, 42, 'xizang', 42)
e(p, 43, '', 56, **NP); e(p, 44, '', 56, **NP); e(p, [45, 46], 'zy', 56); e(p, 47, 'zy', 48); e(p, 48, 'zy', 48); e(p, 49, '', 56, **NP); e(p, 50, 'zy', 56, play=43)
e(p, 51, 'snow', 53); e(p, [52, 53], 'snow', 53); e(p, 54, '', 56, **NP); e(p, [55, 56], 'xizang', 56)
e(p, 57, 'zy', 60); e(p, 58, '', 60, **NP); e(p, 59, 'zy', 59, play=59); e(p, 60, 'zy', 60); e(p, 61, 'zy', 63); e(p, 62, 'zy', 64); e(p, 63, 'zy', 64); e(p, 64, 'zy', 67, play=61); e(p, 65, '', 67, **NP); e(p, [66, 67], 'zy', 67)
E[p]['pins'] = {'zy': 'Zhong Yang', 'row': 'seeds', 'xizang': 'Xizang', 's01': '2001', 'kinds': 'seeds'}
E[p]['pick'] = ['zy', 'row', 'xizang', 's01', 'kinds']
# ── 第 4 段：钟扬和四个当地学生、墙亮满、记录本
p = 'p4'
e(p, [0, 1], 'zy', 1); e(p, 2, 'zy', 2, **NP); e(p, 3, '', 9, **NP); e(p, 4, '', 9, **NP); e(p, 5, 'zyTeam', 9); e(p, 6, '', 9, **NP); e(p, 7, 'zyTeam', 9, play=6); e(p, [8, 9], 'team', 9)
e(p, 10, '', 13, **NP); e(p, 11, 'zy', 13, **NP); e(p, [12, 13], '', 13, **NP)
e(p, 14, 'zy', 17); e(p, 15, 'zy', 17, **NP); e(p, [16, 17], '', 17, **NP); e(p, 18, '', 23, **NP); e(p, 19, 'team', 19, play=19); e(p, 20, '', 23, **NP); e(p, 21, 'zy', 23, play=21)
e(p, [22, 23], 'team', 23); e(p, 24, 'team', 26); e(p, [25, 26], 'team', 26); e(p, 27, '', 29, **NP); e(p, 28, 'team', 29, play=28); e(p, 29, 'team', 29)
e(p, 30, 'zyTeam', 30); e(p, 31, 'zy', 34); e(p, 32, '', 34, **NP); e(p, 33, 'zy', 34); e(p, 34, 'team', 34)
e(p, 35, 'bank', 46, play=35, viz='team'); e(p, [36, 37], 'bank', 46, viz='team'); e(p, R(38, 40), 'bank', 46, viz='team'); e(p, 41, 'bank', 46, viz='team'); e(p, R(42, 46), 'bank', 46, viz='team')
e(p, 47, 'team', 49); e(p, [48, 49], 'team', 49); e(p, 50, 'notes', 57, **NP); e(p, [51, 52], '', 57, **NP); e(p, 53, '', 57, **NP); e(p, [54, 55, 56], 'notes', 57); e(p, 57, 'notes', 57)
e(p, 58, '', 60, **NP); e(p, 59, '', 60); e(p, 60, '', 60); e(p, [61, 62], '', 62, **NP)
E[p]['pins'] = {'zy': 'Zhong Yang', 'team': 'students', 'bank': 'seeds'}
E[p]['pick'] = ['zy', 'team', 'bank']
# ── 第 5 段：他淡去；墙（一大批种子）；学生们在路上；一粒种子长成树
p = 'p5'
e(p, [0, 1], 'zy', 1); e(p, 2, 'bank', 3, play=2, viz='lit'); e(p, 3, 'bank', 3, viz='lit')
e(p, [4, 5], '', 6, **NP); e(p, 6, '', 11, **NP); e(p, 7, 'bank', 11, viz='lit'); e(p, R(8, 11), 'bank', 11, viz='lit')
e(p, 12, '', 13, **NP); e(p, 13, '', 13, **NP); e(p, [14, 15], '', 18, **NP); e(p, [16, 17, 18], '', 18, **NP)
e(p, 19, 'team', 23, play=19); e(p, 20, 'team', 23); e(p, 21, 'team', 23); e(p, [22, 23], 'team', 23)
e(p, [24, 25], '', 26, **NP); e(p, 26, '', 26, **NP); e(p, 27, '', 28, **NP); e(p, 28, 'team', 28); e(p, 29, '', 30, **NP); e(p, 30, 'team', 33, play=30)
e(p, 31, 'team', 33, ground='road'); e(p, [32, 33], 'road', 33); e(p, 34, 'road', 36); e(p, [35, 36], 'road', 36)
e(p, 37, '', 39, **NP); e(p, [38, 39], 'case', 39); e(p, 40, '', 42, **NP); e(p, 41, '', 42, **NP); e(p, 42, 'case', 42, **NP)
e(p, 43, '', 44, **NP); e(p, 44, 'tree', 49, play=44); e(p, R(45, 49), 'tree', 49)
E[p]['pins'] = {'team': 'students', 'bank': 'collection', 'zy': 'Zhong Yang', 'road': 'road', 'case': 'seeds'}
E[p]['pick'] = ['team', 'bank', 'zy', 'road', 'case']

# 标签与实物拾取要回到原文中的名字。其他词仍可用同一实物演动作或关系。
for pk, names in {'p1': ('photo', 'bank', 'crops'), 'p2': ('zy',),
                  'p3': ('row',), 'p4': ('team',)}.items():
    for ent in names:
        label = E[pk]['pins'][ent].lower()
        for i, data in E[pk]['words'].items():
            card = WC[pk][i]
            if data['ent'] == ent and cl(card.get('head', card['w'])).lower() != label:
                data['ent'] = ent + 'Context'

# 没有具体画面所指的词：只给词卡，说明为什么画面不另演
for pk, rules in {
    'p1': [([4, 5, 6], '科学界指人们；种子库的灯光表现震惊的气氛。'), ([65, 66], 'make sure 引出种子库保护植物要达到的结果。'), (R(0, 3), '日期：报纸上那一天的消息。'), ([17, 18], '课文只说消息里讲他去世了；画面只演消息传来，不演事故。'), (R(19, 22), '车祸只用消息交代，画面不演。'), (R(35, 37), 'over the years 说的是很多年里一直在做。'),
           ([59], 'we 泛指人们，画面不另画人。'), ([70, 71, 72], 'do not disappear … forever：库中保存的种子可让植物再次长出。'), ([73, 74, 75], 'from the world：从这个世界上。')],
    'p2': [([12, 15, 16, 17], 'a deep love for and a curiosity about：for 和 about 后面共用 the things he studied。'), ([42], 'and 连接两件先后发生的事。'), (R(48, 52), '“对植物的研究”是抽象的说法，画面交给手心里的种子。'), ([58, 60, 66], '')],
    'p3': [([2, 3, 4, 5], '这里说种子库保存多种种子的重要性；高原上展示的是野外采集箱。'), ([1, 6], '形式主语句：It is important for … to …'), ([17, 18, 19], 'that 引出他发现的事；there was 是存在句。'), ([31, 33], 'to collect seeds 说他去西藏的目的。'), ([44, 49], '形式主语句：It was very difficult for him to …'), ([58], 'sometimes 有时。')],
    'p4': [([59, 60], '这里泛指中国的植物，记录本呈现调查所得的信息。'), ([4, 6], '形式主语句：it was better to …'), ([10, 11, 12, 13], 'when doing important work 做重要的工作时。'), ([16, 17, 18], 'a programme：一个培养当地学生的项目，抽象的说法。'), ([51, 52, 53], 'the world 指世界上的人，画面不另画。'), ([61, 62], 'in China 在中国。')],
    'p5': [([4, 5], 'more than 表示他还留下了种子以外的影响。'), ([13], '热爱在下一处 lives on 通过学生的行动表现。'), ([6], 'just 仅仅。'), ([12, 14, 15, 16, 17, 18], 'his love for his job and research：抽象的说法，画面交给学生。'), ([24, 25, 26], '他已经不在了，这句是他曾经说过的话。'), ([27, 29], ''), ([40, 41], 'we have collected：我们（他和团队）收集的。'), ([43], 'may 可能。')],
}.items():
    for indices, reason in rules:
        for i in indices:
            if reason: E[pk]['words'][str(i)]['card'] = reason
for pk in E:
    for i, d in E[pk]['words'].items():
        if 'viz' in d and d['viz'] is None: del d['viz']
for pk in P: assert set(E[pk]['words']) == {str(i) for i in range(len(W[pk]['words']))}, (pk, {str(i) for i in range(len(W[pk]['words']))} - set(E[pk]['words']))
json.dump(E, open(os.path.join(D, 'entmap.json'), 'w'), ensure_ascii=False, indent=1)
# ── 读后练习：课本 1c（五段配段意，原题）、1d（时间线：六件事填空改成选词，再排进时间线）；1e、1f 开放题不放
IDEAS = [['p1', 'Introduction to Zhong Yang and seed banks'], ['p2', 'Becoming interested in seeds'], ['p3', 'Starting to work and collect seeds in Xizang'], ['p4', 'Training local students to do important work'], ['p5', 'What he left behind']]
EX = {'ideas': [[k, letter + '. ' + topic] for (k, topic), letter in zip(IDEAS, 'BDEAC')], 'tf': [], 'notes': [t for _, t in IDEAS],
      'more': [
        {'type': 'cloze', 'no': '1d', 'q': 'Fill in the blanks with the information from the text.', 'zh': '用课文里的信息把时间线上的事件补完整。',
         'items': [['B. He ___ at the age of 15.', 'entered university', 'p2'], ['C. He began ___ to train local students.', 'a programme', 'p4'], ['D. He died in ___.', 'a car accident', 'p1'],
                   ['E. He studied ___', 'radio engineering', 'p2'], ['E. … and later ___.', 'became interested in plants', 'p2'],
                   ['F. He travelled around Xizang to ___.', 'collect seeds', 'p3']], 'extra': []},
        {'type': 'match', 'no': '1d', 'q': 'Put the events into the timeline.', 'zh': '把六件事按先后排进时间线（1964 → 2017）。',
         'pairs': [['1st (1964)', 'A. Zhong Yang was born.', 'p2'], ['2nd', 'B. He entered university at the age of 15.', 'p2'], ['3rd', 'E. He studied radio engineering and later became interested in plants.', 'p2'],
                   ['4th (from 2001)', 'F. He travelled around Xizang to collect seeds.', 'p3'], ['5th', 'C. He began a programme to train local students.', 'p4'], ['6th (2017)', 'D. He died in a car accident.', 'p1']]}],
      'no': {'ideas': '1c'}, 'ex': '课本 1c、1d · 读后练习'}
json.dump(EX, open(os.path.join(D, 'exercise.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', {pk: len(WC[pk]) for pk in WC}, {pk: len(E[pk]['words']) for pk in E})
