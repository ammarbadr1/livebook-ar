# entmap.json 和 exercise.json（由 mk_data.py 末尾 exec 进来，用它的 D、P、W、json、os）
# entmap：每个词 → 画面里的东西（ent，名字见 scenes.js 的 LESSON_ENTS）、停在哪个词读完以后（focus）、再演一遍从哪开始（play）、介词的参照物（ground）
E = {}
def e(pk, idx, ent, focus, **kw):
    for i in (idx if isinstance(idx, (list, range)) else [idx]):
        E.setdefault(pk, {'words': {}})['words'][str(i)] = {'ent': ent, 'focus': focus, 'scene': '', **kw}
R = lambda a, b: list(range(a, b + 1))
p = 'p1'
e(p, R(0, 3), '', 3, play=False); e(p, 4, '', 8, play=False); e(p, 5, 'mother', 8, play=False); e(p, R(6, 8), 'mother', 8)
e(p, 9, 'mother', 13); e(p, 10, 'six', 13, play=False); e(p, R(11, 13), 'six', 13)
e(p, 14, 'five', 17); e(p, 15, 'five', 17, ground='six'); e(p, [16, 17], 'six', 17)
e(p, 18, 'five', 21, play=False); e(p, R(19, 21), 'five', 21)
e(p, 22, 'ugFive', 25, play=False); e(p, R(23, 25), 'ugly', 25); e(p, 26, 'ugly', 29, play=False); e(p, R(27, 29), 'ugly', 29)
e(p, 30, 'ugly', 34); e(p, 31, '', 34, play=False); e(p, 32, 'ugly', 34, play=False); e(p, 33, 'ugly', 34, ground='five'); e(p, 34, 'five', 34)
e(p, 35, '', 38); e(p, R(36, 38), 'ugly', 38); e(p, R(39, 41), 'five', 41); e(p, 42, 'five', 42, play=35)
e(p, R(43, 45), '', 45); e(p, 46, 'mother', 48, play=43); e(p, [47, 48], 'mother', 48)
e(p, 49, 'ugly', 54); e(p, 50, '', 54); e(p, [51, 52], 'ugly', 54); e(p, 53, 'ugly', 54, ground='motherFive'); e(p, 54, 'motherFive', 54)
E[p]['pins'] = {'ugly': 'duckling', 'mother': 'Mother Duck', 'namedFive': 'ducklings', 'brood': 'ducklings'}
e(p, 13, 'brood', 13); e(p, 41, 'namedFive', 41)
E[p]['pick'] = ['ugly', 'mother', 'namedFive', 'brood']
p = 'p2'
e(p, 0, 'ugly', 2, ground='water'); e(p, [1, 2], 'water', 2); e(p, R(3, 5), 'ugly', 5); e(p, 6, 'ugly', 7); e(p, 7, 'ugly', 7)
e(p, 8, 'six', 13, play=False); e(p, 9, 'ugly', 13, ground='five'); e(p, R(10, 13), 'five', 13)
e(p, 14, 'ugFive', 17, play=False); e(p, R(15, 17), 'five', 17); e(p, 18, '', 19, play=False); e(p, 19, 'five', 19, play=19); e(p, 20, 'five', 20, ground='ugly'); e(p, 21, 'ugly', 21)
e(p, 22, '', 27, play=False); e(p, 23, 'five', 27, play=23); e(p, 24, 'ugly', 27); e(p, 25, 'ugly', 27, play=False); e(p, 26, 'ugly', 27, play=23); e(p, 27, 'ugly', 27)
e(p, 28, '', 34, play=False); e(p, 29, 'ugly', 32, play=28); e(p, R(30, 34), 'ugly', 32)
e(p, 35, 'ugly', 43, play=35); e(p, 36, 'ugly', 37); e(p, 37, 'ugly', 37, play=False); e(p, 38, 'ugly', 43, play=False); e(p, 39, 'ugly', 43, play=39); e(p, 40, 'ugly', 43, play=False); e(p, R(41, 43), '', 43)
e(p, 44, 'ugly', 45); e(p, 45, 'birds', 48, play=45); e(p, R(46, 48), 'birds', 48)
e(p, 49, 'birds', 53, play=False); e(p, [50, 52], 'birds', 53); e(p, 50, 'birds', 53, play=50); e(p, 51, 'birds', 53, play=False); e(p, 53, 'birds', 53, play=False); e(p, 54, '', 58, play=False)
e(p, 55, 'ugly', 58); e(p, 56, 'ugly', 58, play=False); e(p, [57, 58], 'ugly', 58)
e(p, 59, 'birds', 59); e(p, [60, 61], '', 62, play=False); e(p, 62, 'birds', 67, play=False); e(p, 63, 'ugly', 67); e(p, [64, 65], 'ugly', 67, play=False); e(p, 66, 'ugly', 67, ground='birds'); e(p, 67, 'birds', 67)
E[p]['pins'] = {'ugly': 'duckling', 'five': 'ducklings', 'birds': 'birds', 'water': 'river'}
E[p]['pick'] = ['ugly', 'five', 'birds', 'water']
p = 'p3'
e(p, [0, 1], '', 1, play=False); e(p, [2, 3], 'ugly', 3); e(p, 4, 'ugCatHen', 9, play=2); e(p, [5, 6], 'cat', 6); e(p, 7, 'two', 9); e(p, [8, 9], 'hen', 9)
e(p, 10, 'ugly', 14, play=False); e(p, 11, 'ugly', 14); e(p, 12, 'ugly', 14, play=False); e(p, 13, 'ugly', 14, ground='two'); e(p, 14, 'two', 14)
e(p, 15, 'ugly', 17); e(p, 16, 'ugly', 17, play=10); e(p, 17, 'ugly', 17)
e(p, 18, 'two', 23, play=False); e(p, R(19, 21), 'two', 23); e(p, 22, 'two', 23, play=18); e(p, 23, 'two', 23)
e(p, 24, 'two', 28); e(p, [25, 26], '', 28, play=False); e(p, 27, 'two', 28, play=False); e(p, 28, 'ugly', 28)
e(p, 29, 'ugCatHen', 36, play=False); e(p, 30, 'ugly', 36); e(p, [31, 32], '', 36, play=False); e(p, 33, 'cat', 33, play=33); e(p, 34, '', 36, play=False); e(p, 35, 'hen_egg', 36, play=35); e(p, 36, 'egg', 36)
E[p]['pins'] = {'ugly': 'duckling', 'cat': 'cat', 'hen': 'hen', 'egg': 'eggs'}
E[p]['pick'] = ['ugly', 'cat', 'hen', 'egg']
p = 'p4'
e(p, R(0, 2), '', 2, play=False); e(p, R(3, 5), 'ugly', 5); e(p, 6, 'ugly', 9, play=0); e(p, 7, 'ugly', 9, ground='water'); e(p, [8, 9], 'water', 9)
e(p, 10, 'water', 10); e(p, 11, 'ugly', 12); e(p, 12, 'swans', 15, play=12); e(p, R(13, 15), 'swans', 15)
e(p, 16, 'with4', 21); e(p, [17, 18], 'necks', 18); e(p, 19, 'with4', 21); e(p, [20, 21], 'feathers', 21)
e(p, 22, 'ugly', 27); e(p, 23, 'ugly', 27, play=False); e(p, 24, 'ugly', 27); e(p, 25, 'ugly', 27, play=False); e(p, 26, 'ugly', 27, ground='swans'); e(p, 27, 'swans', 27)
e(p, 28, 'ugly', 29); e(p, 29, 'ugly', 29, play=28)
e(p, [30, 31], 'ugly', 31); e(p, 32, 'ugly', 36); e(p, 33, '', 36, play=False); e(p, 34, 'ugly', 36, play=False); e(p, 35, 'ugly', 36, ground='swans'); e(p, 36, 'swans', 36)
e(p, 37, 'swan1', 40, play=37); e(p, 38, 'ugly', 40, ground='water'); e(p, [39, 40], 'water', 40)
e(p, 41, 'swan1', 45); e(p, 42, 'swan1', 45, ground='swans'); e(p, [43, 44], 'swans', 45); e(p, 45, 'swan1', 45, play=37)
e(p, [46, 47], 'ugly', 47); e(p, 48, 'ugly', 49, play=48); e(p, 49, 'ugly', 49); e(p, 50, '', 53, play=False); e(p, R(51, 53), 'ugly', 53)
e(p, 54, 'ugly', 55); e(p, 55, 'ugly', 63, play=54); e(p, 56, '', 63, play=False); e(p, 57, 'ugly', 63); e(p, 58, 'ugly', 63, play=False); e(p, [59, 60], 'ugly', 63); e(p, 61, 'ugFeathers', 63); e(p, 62, 'ugly', 63); e(p, 63, 'ugSwans', 63)
e(p, 5, 'duckling', 5); e(p, 47, 'duckling', 47)
e(p, 62, 'swan', 63)
e(p, 9, 'lake', 9); e(p, 40, 'lakeWater', 40)
E[p]['pins'] = {'duckling': 'duckling', 'swan': 'swan', 'swans': 'swans', 'lake': 'lake', 'lakeWater': 'water'}
E[p]['pick'] = ['duckling', 'swan', 'swans', 'lake', 'lakeWater']

# 没有具体画面所指的词保留语法和词义，不把它们挂给附近的角色。
for pk, rules in {
    'p1': [([0, 3], 'once upon a time 是故事开头的时间表达。'), ([44], 'not 否定 nice。'),
           ([45], 'nice 评价小鸭们说的话。'), ([50], 'still 表示鸭妈妈坚持原来的判断。')],
    'p2': [([18], 'still 表示尽管游得好，仍受到嘲笑。'), ([42, 43], '新家是寻找的目标，此时还没有找到。'),
           ([61], 'not 否定 want。')],
    'p3': [([0, 1], 'one day 引出相遇的时间。'), ([26, 32], 'not 否定喜好或能力。')],
    'p4': [([1, 2], 'some days later 交代两次相遇之间过了几天。')],
}.items():
    for indices, reason in rules:
        for i in indices:
            E[pk]['words'][str(i)]['card'] = reason

for pk in P: assert set(E[pk]['words']) == {str(i) for i in range(len(W[pk]['words']))}, (pk, {str(i) for i in range(len(W[pk]['words']))} - set(E[pk]['words']))
json.dump(E, open(os.path.join(D, 'entmap.json'), 'w'), ensure_ascii=False, indent=1)
# ── 读后练习：课本 1c 前三题（改成判断、选词填空），1d 原题（四个角色配四句话；答案对照第 63 页的图：1 D，2 B，3 C，4 A）；1c 第 4 题、2a 续写是开放题，不放
EX = {'ideas': [], 'notes': ['A mother duck and six ducklings', 'Leaving to find a new home', 'A cat and a hen', 'Three swans at the lake'],
      'tf': [['The ugly duckling was bigger than the other ducklings.', True, 'p1'],
             ['The ugly duckling was the same colour as the other ducklings.', False, 'p1', 'The ugly duckling was grey, but the other ducklings were yellow.'],
             ['The ugly duckling could swim as well as the other ducklings.', True, 'p2'],
             ['The swans were not friendly to the ugly duckling.', False, 'p4', 'The swans were friendly to him. One of them called him “my friend”.']],
      'more': [
        {'type': 'cloze', 'no': '1c', 'q': 'Read again and answer the questions.', 'zh': '再读一遍，用课文里的词把句子补完整。',
         'items': [['The ugly duckling decided to search for a new ___.', 'home', 'p2'], ['He left because the other ducklings laughed at him and told him to ___.', 'go away', 'p2'], ['The swans had long ___ and white feathers.', 'necks', 'p4']],
         'extra': ['lake', 'eggs']},
        {'type': 'match', 'no': '1d', 'q': 'Match the characters with their opinions.', 'zh': '这些话分别是谁说的？把每句话和说话的角色配对。',
         'pairs': [['We only like animals with special skills. You are welcome here only if you can purr or lay eggs.', 'D. The cat and the hen', 'p3'],
                   ['You’re big and grey, but we’re small and yellow. You’re very ugly because you don’t look like us.', 'B. The five ducklings', 'p1'],
                   ['We want you to go away. You cannot live with us because you’re too ugly!', 'C. The other birds', 'p2'],
                   ['I’m not happy here. Is there a right place for me out there?', 'A. The ugly duckling', 'p2']]}],
      'no': {'tf': '1c'}, 'ex': '课本 1c、1d · 读后练习'}
json.dump(EX, open(os.path.join(D, 'exercise.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', {pk: len(WC[pk]) for pk in WC}, {pk: len(E[pk]['words']) for pk in E})
