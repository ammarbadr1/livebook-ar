# entmap.json 和 exercise.json（由 mk_data.py 末尾 exec 进来，用它的 D、P、W、json、os）
# entmap：每个词 → 画面里的东西（ent，名字见 scenes.js 的 LESSON_ENTS）、停在哪个词读完以后（focus）、再演一遍从哪开始（play）、介词的参照物（ground）
E = {}
def e(pk, idx, ent, focus, **kw):
    for i in (idx if isinstance(idx, (list, range)) else [idx]):
        E.setdefault(pk, {'words': {}})['words'][str(i)] = {'ent': ent, 'focus': focus, 'scene': '', **kw}
R = lambda a, b: list(range(a, b + 1))
# ── 第 1 段
p = 'p1'
e(p, 0, '', 8, play=False); e(p, 1, 'shopper', 8); e(p, 2, 'shopper', 5, play=1); e(p, 3, 'shop', 8, ground='shopper'); e(p, [4, 5], 'shop', 8)
e(p, 6, '', 8, play=False); e(p, [7, 8], '', 8, play=False)
e(p, 9, 'goods', 20, play=False); e(p, 10, '', 20, play=False); e(p, 11, 'goods', 20, play=False); e(p, [12, 13], 'goods', 20)
e(p, 14, 'fruits', 14); e(p, 15, 'vegetables', 15); e(p, 16, 'honey', 16); e(p, 17, 'milk', 17); e(p, 18, 'eggs', 18); e(p, 19, '', 20, play=False); e(p, 20, 'chocolate', 20)
e(p, 21, 'shopper', 24, play=False); e(p, 22, '', 24, play=False); e(p, 23, '', 24); e(p, 24, 'shopper', 24, play=False)
e(p, 25, 'shopper', 25); e(p, 26, 'shopper', 26); e(p, 27, 'shopper', 27)
e(p, [28, 29, 30], '', 30, play=False); e(p, 31, 'shopper', 32); e(p, 32, 'shopper', 32, play=False)
e(p, 33, 'people', 33); e(p, 34, 'plants', 34); e(p, 35, '', 36, play=False); e(p, 36, 'animals', 36)
e(p, 37, 'chain', 39, play=False); e(p, 38, 'chain', 39); e(p, 39, 'chain', 39, play=37)
e(p, 40, 'chain', 41); e(p, 41, 'chain', 45, play=False); e(p, [42, 43], 'chain', 45); e(p, 44, '', 45, play=False); e(p, 45, 'chain', 45, play=False)
e(p, 46, '', 48, play=False); e(p, 47, 'bees', 47); e(p, 48, '', 53, play=False)
e(p, 49, 'bees', 53); e(p, 50, 'bees', 53, ground='examples'); e(p, 51, 'bees', 53, play=False); e(p, 52, 'bees', 53); e(p, 53, 'examples', 53)
e(p, 54, 'examples', 56, ground='chain'); e(p, 55, '', 56, play=False); e(p, 56, 'chain', 56)
E[p]['pins'] = {'shopper': 'you', 'shop': 'supermarket', 'honey': 'honey', 'fruits': 'fruits', 'bees': 'bees', 'plants': 'plants', 'vegetables': 'vegetables', 'milk': 'milk', 'eggs': 'eggs', 'chocolate': 'chocolate', 'animals': 'animals'}          # 前 4 个会浮名字：放一直看得见的（蜜蜂、花在墙外，卷帘卷上去以前看不见）
E[p]['pick'] = ['shopper', 'shop', 'bees', 'plants', 'fruits', 'vegetables', 'honey', 'milk', 'eggs', 'chocolate', 'animals']
# ── 第 2 段
p = 'p2'
e(p, 0, 'bees', 4); e(p, 1, '', 4, play=False); e(p, [2, 3, 4], 'bees', 4)
e(p, 5, '', 10, play=False); e(p, 6, 'hero', 10); e(p, [7, 8], 'pollination', 10); e(p, 9, '', 10, play=False); e(p, 10, 'pollination', 10)
e(p, 11, '', 13, play=False); e(p, 12, 'hero', 20); e(p, 13, 'hero', 20, play=13); e(p, 14, 'hero', 16); e(p, 15, '', 20, play=False); e(p, 16, 'hero', 20, play=13)
e(p, [17, 18, 19, 20], 'meadow', 20)
e(p, 21, '', 33, play=False); e(p, 22, 'hero', 23); e(p, 23, 'hero', 28, play=24); e(p, 24, 'flowerA', 24, ground='flowerB'); e(p, [25, 26], 'flowerA', 26); e(p, 27, 'flowerB', 28, ground='flowerA'); e(p, 28, 'flowerB', 28)
e(p, 29, 'hero', 31); e(p, 30, 'pollentrip', 33, play=24); e(p, 31, 'pollen', 33); e(p, 32, 'pollen', 33, ground='hero'); e(p, 33, 'hero', 33)
e(p, 34, '', 35, play=False); e(p, 35, 'hero', 35); e(p, 36, 'fruitB', 38, play=35); e(p, 37, 'plants10', 38); e(p, 38, 'fruitsRow', 38, play=35)
e(p, [39, 40], '', 40, play=False); e(p, 41, 'plants8', 55, ground='hive'); e(p, [42, 43], '', 43, play=False)
e(p, [44, 45, 46, 47], 'plants8', 50); e(p, 48, 'plants8', 50, ground='plants10'); e(p, [49, 50], 'plants10', 50); e(p, 51, '', 53); e(p, 52, '', 53, play=False); e(p, 53, '', 53)
e(p, 54, '', 55, play=False); e(p, 55, 'plants8', 55, play=44)
e(p, [56, 57, 58], '', 58, play=False); e(p, [59, 60], 'scientists', 60); e(p, 61, 'scientists', 61, play=False); e(p, 62, '', 71, play=False)
e(p, 63, 'bees', 63); e(p, 64, '', 68, play=False); e(p, [65, 66, 67], 'bees', 68); e(p, 68, 'animals', 68); e(p, 69, '', 71); e(p, 70, '', 71, play=False); e(p, 71, '', 71)
E[p]['pins'] = {'bees': 'bees', 'plants10': 'plants', 'meadow': 'flowers', 'scientists': 'scientists', 'pollen': 'pollen', 'flowerA': 'flower', 'animals': 'animals'}
E[p]['pick'] = ['bees', 'flowerA', 'pollen', 'plants10', 'meadow', 'scientists', 'animals']
# ── 第 3 段
p = 'p3'
e(p, 0, 'bees', 3); e(p, 1, '', 8, play=False); e(p, 2, '', 8, play=False); e(p, 3, 'bees', 8); e(p, 4, 'bees', 8, ground='animals'); e(p, 5, 'bees', 8, play=False); e(p, [6, 7], 'bees', 8); e(p, 8, 'animals', 8)
e(p, 9, '', 11); e(p, 10, '', 11, play=False); e(p, 11, '', 11)
e(p, [12, 13], '', 13, play=False); e(p, 14, 'combBees', 17); e(p, 15, 'combBees', 21, play=14); e(p, [16, 17], 'combBees', 21); e(p, 18, '', 21, play=False); e(p, 19, 'comb', 21, play=15); e(p, 20, 'homes', 21); e(p, 21, 'homes', 21)
e(p, [22, 23, 24], 'honeyC', 29); e(p, 25, 'honeyC', 29, play=22); e(p, 26, 'honeyC', 26)
e(p, 27, 'combBees', 28); e(p, 28, 'comb', 29, play=27); e(p, 29, 'comb', 29)
e(p, [30, 31, 32, 33], '', 38, play=False); e(p, 34, 'combBees', 34); e(p, 35, '', 38, play=False); e(p, 36, '', 38, play=False); e(p, 37, 'combBees', 38); e(p, 38, 'combBees', 38, play=False)
e(p, 39, '', 44, play=False); e(p, [40, 41], 'dancer', 41); e(p, 42, 'dancer', 42, play=False); e(p, [43, 44], 'food', 44)
e(p, 45, 'dancer', 45); e(p, 46, 'dancer', 48, play=46); e(p, 47, 'dancer', 48); e(p, 48, 'dancer', 50, play=46); e(p, 49, '', 52, play=False); e(p, 50, 'dancer', 52, play=46); e(p, [51, 52], 'others', 52)
e(p, 53, 'food', 59); e(p, 54, '', 57, play=False); e(p, [55, 56, 57], 'food', 59); e(p, [58, 59], 'food', 59); e(p, 60, '', 60, play=False)
E[p]['pins'] = {'bees': 'bees', 'comb': 'honeycombs', 'dancer': 'bee', 'food': 'food', 'honeyC': 'honey', 'animals': 'animals'}
E[p]['pick'] = ['bees', 'dancer', 'food', 'comb', 'honeyC', 'animals']
# ── 第 4 段
p = 'p4'
e(p, 0, 'bees', 0); e(p, 1, 'fieldChain', 5, play=1); e(p, [2, 3, 4], 'bees', 4); e(p, 5, 'bees', 7, ground='ecosystem'); e(p, 6, '', 7, play=False); e(p, 7, 'ecosystem', 7)
e(p, 8, '', 10); e(p, 9, '', 10, play=False); e(p, 10, '', 10)
e(p, 11, '', 17, play=False); e(p, 12, '', 17, play=False); e(p, 13, 'bees', 17); e(p, 14, 'bees', 17); e(p, 15, 'bees', 17); e(p, 16, '', 17, play=False); e(p, 17, 'bees', 17, play=13)
e(p, 18, '', 21, play=False); e(p, 19, 'scientists', 21); e(p, 20, '', 21, play=False); e(p, 21, 'scientists', 21)
e(p, 22, 'few', 23); e(p, 23, 'few', 25, play=False); e(p, 24, 'people', 25); e(p, 25, '', 25, play=False)
e(p, [26, 27, 28, 29, 30], '', 33, play=False); e(p, 31, 'people', 33); e(p, 32, '', 33, play=False); e(p, 33, '', 33, play=False)
e(p, 34, 'shopper', 39, play=False); e(p, [35, 36], '', 39, play=False); e(p, 37, '', 37); e(p, [38, 39, 40], '', 41, play=False); e(p, 41, 'chain', 46, play=41)
e(p, 42, 'bees', 47); e(p, 43, 'bees', 47, ground='animals'); e(p, 44, 'bees', 47, play=False); e(p, [45, 46], 'bees', 47); e(p, 47, 'animals', 47); e(p, 48, '', 49); e(p, 49, '', 49)
E[p]['pins'] = {'bees': 'bees', 'scientists': 'scientists', 'animals': 'animals'}
E[p]['pick'] = ['bees', 'scientists', 'animals']

# 没有具体画面所指的词保留语法和词义，不把它们挂给附近的东西。
for pk, rules in {
    'p1': [([0], '祈使句：请读者在脑子里想象下面的情形。'), ([7, 8], '“你那一带”只是交代超市在哪，画面不另画地图。'), ([28, 29, 30], 'at this moment 交代“就在这一刻”。')],
    'p2': [([53, 71], '这里的世界和星球说明范围，局部花田不能代表整个地球。'), ([15], 'often 说的是蜜蜂平常的习惯。'), ([39, 40], 'in fact 引出更进一步的事实。'), ([42, 43], '没有蜜蜂的劳动：蜜蜂都回了蜂箱。'), ([56, 57, 58], 'for this reason 指上面说的那个事实。')],
    'p3': [([11], 'in the world 给出比较范围。'), ([2], 'also 表示“也”：前面说过蜜蜂重要，这里说它也有趣。'), ([12, 13], 'for example 引出例子。'), ([30, 31, 32, 33], '这一句引出下一个有趣的事实。'), ([36], 'how 引出表语从句：蜜蜂怎样交流。'), ([39], 'when 引出时间状语从句。')],
    'p4': [([10, 49], 'planet 和 earth 指整个地球，台上只演局部生态。'), ([39], 'do 指读者可以采取的行动，课文没有指定做法。'), ([11], 'however 把话题转到问题上：画面里的光冷下来。'), ([25], 'help 是抽象名词，只给词卡。'), ([26, 27, 28, 29, 30, 32, 33], '“我们能做的事很多”：课文没有说具体做什么，画面不加。')],
}.items():
    for indices, reason in rules:
        for i in indices:
            E[pk]['words'][str(i)]['card'] = reason

for pk in P: assert set(E[pk]['words']) == {str(i) for i in range(len(W[pk]['words']))}, (pk, {str(i) for i in range(len(W[pk]['words']))} - set(E[pk]['words']))
json.dump(E, open(os.path.join(D, 'entmap.json'), 'w'), ensure_ascii=False, indent=1)
# ── 读后练习：课本 1b（选出课文描写蜜蜂的形容词：做成选词填空，干扰项是课文里描写人的形容词）、1c（思维导图改成选词填空，答案照课文）；1d、1e、1f 是开放题，不放
EX = {'ideas': [], 'tf': [], 'notes': ['People, plants, and animals are all connected', 'Bees help plants grow', 'Interesting facts about bees', 'Bees need our help'],
      'more': [
        {'type': 'cloze', 'no': '1b', 'q': 'Choose the adjectives the writer uses to describe bees and complete the sentences.', 'zh': '课文用哪些形容词描写蜜蜂？从下面的词里选出来，填回原句。',
         'items': [['Bees are very ___ animals, and their greatest work is pollination.', 'hard-working', 'p2'], ['For this reason, many scientists believe that bees are the most ___ animals on this planet.', 'important', 'p2'],
                   ['Bees are also one of the most ___ animals in the world.', 'interesting', 'p3'], ['Think about what you can do to protect one of the most ___ animals on earth.', 'amazing', 'p4']],
         'extra': ['disappointed', 'worried']},
        {'type': 'cloze', 'no': '1c', 'q': 'Read again and complete the mind map with the information from the text.', 'zh': '再读一遍，用课文里的信息把思维导图补完整（重要性、有趣的事实、问题）。',
         'items': [['Importance — their greatest work: ___', 'pollination', 'p2'], ['Importance — visit 50 to 100 ___ on one trip', 'flowers', 'p2'], ['Importance — help plants ___', 'grow', 'p2'],
                   ['Interesting facts — work hard together to make their homes: create ___ to store honey', 'honeycombs', 'p3'],
                   ['Interesting facts — use a ___ to tell the others where and how far away the food is', 'dance', 'p3'], ['Problem — their number is ___', 'dropping', 'p4']],
         'extra': ['pollen']}],
      'no': {}, 'ex': '课本 1b、1c · 读后练习'}
json.dump(EX, open(os.path.join(D, 'exercise.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', {pk: len(WC[pk]) for pk in WC}, {pk: len(E[pk]['words']) for pk in E})
