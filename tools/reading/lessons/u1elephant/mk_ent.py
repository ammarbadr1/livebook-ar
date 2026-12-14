# entmap.json 和 exercise.json（由 mk_data.py 末尾 exec 进来，用它的 D、P、W、json、os）
# entmap：每个词 → 画面里的东西（ent，名字见 scenes.js 的 LESSON_ENTS）、停在哪个词读完以后（focus）、再演一遍从哪开始（play）、介词和比较的参照物（ground）
E = {}
def e(pk, idx, ent, focus, **kw):
    for i in (idx if isinstance(idx, (list, range)) else [idx]):
        E.setdefault(pk, {'words': {}})['words'][str(i)] = {'ent': ent, 'focus': focus, 'scene': '', **kw}
R = lambda a, b: list(range(a, b + 1))
# ── 开头一句和第 1 段
p = 'p1'
e(p, 0, 'malee', 0); e(p, [1, 2], 'malee', 2); e(p, 3, '', 7, play=False); e(p, 4, 'malee', 7); e(p, 5, 'malee', 7, play=False, ground='land'); e(p, 6, 'malee', 7, ground='land'); e(p, 7, 'land', 7)
e(p, [8, 9], 'mom', 13); e(p, 10, '', 13, play=False); e(p, 11, 'mom', 13); e(p, 12, 'herd', 13); e(p, 13, 'mom', 13)
e(p, 14, 'malee', 16); e(p, 15, 'malee', 16, play=False, ground='calf'); e(p, 16, 'herd', 16)
e(p, 17, 'reason', 22); e(p, 18, 'herd', 18); e(p, 19, '', 22, play=False); e(p, 20, 'strong', 20); e(p, 21, '', 22, play=False); e(p, 22, 'clever', 22)
e(p, 23, 'herd', 23); e(p, [24, 25], '', 31, play=False); e(p, [26, 27, 28, 29, 30], '', 31, play=False); e(p, 31, 'land', 31)
e(p, [32, 33], 'mom', 37); e(p, 34, '', 37, play=False); e(p, 35, 'mom', 37); e(p, 36, '', 37, play=False); e(p, 37, 'mom', 37)
e(p, [38, 39, 40], '', 40, play=False); e(p, 41, 'malee', 45); e(p, 42, 'ted', 45); e(p, [43, 44, 45], 'ted', 45)
E[p]['pins'] = {'malee': 'Malee', 'herd': 'elephants'}
E[p]['pick'] = ['malee', 'herd']
# ── 第 2 段
p = 'p2'
e(p, 0, 'herd', 6); e(p, 1, '', 6, play=False); e(p, 2, '', 6, play=False); e(p, [3, 4], 'herd', 6, ground='others'); e(p, [5, 6], 'others', 6)
e(p, 7, 'herd', 9); e(p, 8, '', 9, play=False); e(p, 9, 'mom', 9, ground='malee')
e(p, 10, 'herd', 16); e(p, 11, 'herd', 16, play=False); e(p, [12, 13], 'ears', 13); e(p, 14, '', 16, play=False); e(p, [15, 16], 'trunks', 16)
e(p, 17, 'mom', 20); e(p, 18, '', 22, play=False); e(p, [19, 20], 'momLog', 20, play=17); e(p, 21, '', 22, play=False); e(p, 22, 'momLog', 27, play=22)
e(p, [23, 24], 'log', 24); e(p, 25, 'momTrunk', 27, ground='log'); e(p, 26, 'momTrunk', 27); e(p, 27, 'trunks', 27)
E[p]['pins'] = {'herd': 'Elephants', 'others': 'animals', 'log': 'things'}
E[p]['pick'] = ['others', 'log', 'herd']
# ── 第 3 段
p = 'p3'
e(p, 0, 'herd', 6); e(p, 1, '', 6, play=False); e(p, 2, 'likeUs', 6); e(p, 3, 'malee', 3); e(p, [4, 5, 6], '', 6, play=False)
e(p, 7, 'herd', 10); e(p, [8, 9], '', 10, play=False); e(p, 10, 'calf', 10); e(p, 11, '', 17, play=False); e(p, 12, 'herd', 17, play=False); e(p, 13, '', 17, play=False); e(p, 14, 'playW', 17, play=12); e(p, 15, 'calf', 17, ground='water'); e(p, [16, 17], 'water', 17)
e(p, 18, 'swimmer', 21); e(p, 19, '', 21, play=False); e(p, 20, 'swimmer', 21); e(p, 21, 'swimmer', 21, play=18)
e(p, 22, 'herd', 25); e(p, [23, 24], '', 25, play=False); e(p, 25, '', 25, play=False)
e(p, [26, 27], '', 27, play=False); e(p, 28, 'pair', 32); e(p, 29, '', 32, play=False); e(p, 30, 'pair', 32, play=26); e(p, [31, 32], 'pair', 32)
e(p, 33, '', 34, play=False); e(p, 34, 'places', 34); e(p, 35, 'places', 38); e(p, 36, 'food', 36); e(p, 37, '', 38, play=False); e(p, 38, 'water', 38)
e(p, [39, 40, 41], '', 41, play=False)
e(p, 42, 'herd', 45); e(p, [43, 44], '', 45, play=False); e(p, 45, 'kindPair', 45); e(p, 46, '', 46, play=False)
e(p, 47, 'carers', 49); e(p, [48, 49], 'care', 51, play=47); e(p, [50, 51], 'friend', 51); e(p, 52, 'friend', 56, ground='carers'); e(p, 53, 'friend', 56); e(p, 54, '', 56, play=False); e(p, 55, 'friend', 56, play=False); e(p, 56, 'friend', 56)
e(p, [57, 58, 59], 'adults', 59); e(p, 60, '', 61, play=False); e(p, 61, 'helpBaby', 64, play=57); e(p, [62, 63, 64], 'calf', 64)
E[p]['pins'] = {'herd': 'Elephants', 'malee': 'us', 'food': 'food', 'calf': 'baby'}
E[p]['pick'] = ['malee', 'calf', 'food', 'herd']
# ── 第 4 段
p = 'p4'
e(p, 0, 'herd', 9); e(p, 1, '', 9, play=False); e(p, [2, 3, 4, 5, 6], '', 9, play=False); e(p, 7, 'life', 7); e(p, 8, '', 9, play=False); e(p, 9, '', 9, play=False)
e(p, 10, '', 14, play=False); e(p, 11, 'herd', 14); e(p, 12, '', 14, play=False); e(p, [13, 14], 'herd', 14)
e(p, 15, 'herd', 18); e(p, 16, 'herd', 18, play=False, ground='forests'); e(p, 17, 'herd', 18, ground='forests'); e(p, 18, 'forests', 18)
e(p, 19, '', 25, play=False); e(p, 20, '', 25, play=False); e(p, [21, 22], 'trees', 25, play=21); e(p, [23, 24, 25], 'trees', 25)
e(p, 26, '', 32, play=False); e(p, 27, '', 32, play=False); e(p, 28, 'bull', 28, play=False); e(p, 29, 'bull', 29); e(p, 30, 'ivory', 32, ground='bull'); e(p, [31, 32], 'ivory', 32)
e(p, 33, 'malee', 33, play=False); e(p, 34, 'forests', 36, play=34); e(p, [35, 36], 'forests', 36); e(p, 37, '', 43, play=False); e(p, 38, '', 43, play=False); e(p, 39, 'ivoryThings', 40, play=False)
e(p, [40, 41, 42, 43], 'ivoryThings', 40, play=False)
e(p, [44, 45], 'herd', 46); e(p, 46, 'herd', 46, play=False)
E[p]['pins'] = {'herd': 'Elephants', 'ivoryThings': 'ivory', 'trees': 'trees', 'bull': 'elephants'}
E[p]['pick'] = ['bull', 'ivoryThings', 'trees', 'herd']

# 没有具体画面所指的词保留语法和词义，不把它们挂给附近的东西
for pk, rules in {
    'p1': [([3], '连接两件事：她叫马莉，住在泰国。'), ([19, 24, 34], '系动词，连接主语和表语。'), ([21], '把 strong 和 clever 两个理由连在一起。'), ([10], '系动词，连接主语和表语。'),
           ([25], 'also 表示“也”：除了前面说的，还有这一点。'), ([26, 27, 28, 29, 30], '“好运的象征”是抽象的意思，画面不另加符号。'), ([36], 'national 是“国家的”，画面不另加国旗。'), ([38, 39, 40], '日期只给词卡：泰国大象日是每年 3 月 13 日。')],
    'p2': [([1], 'look 在这里是系动词“看起来”，没有可见的动作。'), ([2], 'very 加强 different 的程度。'), ([8], '系动词，连接主语和表语。'), ([14], '连接 large ears 和 long trunks。'), ([18], 'can 表示“能”，后面跟动词原形。'), ([21], '先 pick up，再 carry：两个动作连在一起。')],
    'p3': [([1, 8, 19, 23, 43], '系动词，连接主语和表语。'), ([4, 5, 6], 'in some ways 是“在某些方面”，下面几句一件件说是哪些方面。'), ([9, 44], 'very 加强后面形容词的程度。'), ([11, 33, 37], '连词，把前后两部分连起来。'),
           ([12], 'love 是状态，没有可演的过程。'), ([13], '不定式符号，和 play 一起作 love 的宾语。'), ([24], 'also 表示“也”。'), ([25], 'clever 这里是总说，下一句举例说明。'), ([26, 27], 'for example 引出例子。'), ([29], 'can 表示“能”。'),
           ([39, 40, 41], 'after many years 说明过了多久还记得；画面只演重逢那一下，不另加时间标记。'), ([46], 'too 放在句末，表示“也”。'), ([54], 'don’t = do not，和 feel well 一起表示“身体不舒服”。'), ([60], 'also 表示“还；也”。')],
    'p4': [([1, 12], '系动词，连接主语和表语。'), ([2, 3, 4, 5, 6, 9], '“泰国生活和文化的重要部分”：画面里是马莉和大象一起走；第 1 段寺院门口的石象、大象节也是。'), ([8, 37], '连词。'), ([10], 'however 把话题转到危险上：画面里的光冷下来。'),
           ([19], 'but 引出转折：大象住在森林里，可是树被砍了。'), ([20, 26], '课文没有说是谁，画面不画人，只演结果。'), ([27], 'also 表示“还”。'), ([38], 'not 否定 buy：不买。')],
}.items():
    for indices, reason in rules:
        for i in indices:
            E[pk]['words'][str(i)]['card'] = reason

for pk in P: assert set(E[pk]['words']) == {str(i) for i in range(len(W[pk]['words']))}, (pk, {str(i) for i in range(len(W[pk]['words']))} - set(E[pk]['words']))
json.dump(E, open(os.path.join(D, 'entmap.json'), 'w'), ensure_ascii=False, indent=1)
# ── 读后练习：课本 1c（五个问答：问句原样，配上照课文的答案，做成任意两列配对）、1d（思维导图：做成选词填空，答案照课文）；2a、2b 是另一篇短文和写作，不放
EX = {'ideas': [], 'tf': [], 'notes': ['What elephants are', 'What they look like and what they can do', 'What they are like', 'How to save them'],
      'more': [
        {'type': 'match', 'no': '1c', 'q': 'Read the post again and answer the questions.', 'zh': '再读一遍帖子：给每个问题配上课文里的答案。',
         'pairs': [['When do Thai people celebrate Thai Elephant Day?', 'On 13 March.', 'p1'],
                   ['What do elephants use to carry things?', 'Their trunks.', 'p2'],
                   ['Are elephants clever? Give your reasons.', 'Yes. They can remember one another and places with food and water after many years.', 'p3'],
                   ['Why are elephants in danger now?', 'People cut down too many trees and kill elephants for their ivory.', 'p4'],
                   ['How can we help save elephants?', 'We can save the forests and not buy things made of ivory.', 'p4']]},
        {'type': 'cloze', 'no': '1d', 'q': 'Complete the mind map with the information from the post.', 'zh': '用帖子里的信息把思维导图补完整。',
         'items': [['What they are — Thailand’s ___ animal', 'national', 'p1'], ['What they are — a symbol of ___', 'good luck', 'p1'],
                   ['What they look like — huge; ___ ears', 'large', 'p2'], ['What they look like — ___ trunks', 'long', 'p2'],
                   ['What they can do — pick up and carry ___ things', 'heavy', 'p2'], ['What they can do — play and ___ in the water', 'swim', 'p3'],
                   ['What they can do — ___ places and other elephants well', 'remember', 'p3'], ['What they are like — playful; ___; kind', 'clever', 'p3'],
                   ['How to save them — don’t ___ too many trees', 'cut down', 'p4'], ['How to save them — don’t ___ things made of ivory', 'buy', 'p4']],
         'extra': ['water']}],
      'no': {}, 'ex': '课本 1c、1d · 读后练习'}
json.dump(EX, open(os.path.join(D, 'exercise.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', {pk: len(WC[pk]) for pk in WC}, {pk: len(E[pk]['words']) for pk in E})
