# entmap.json 和 exercise.json（由 mk_data.py 末尾 exec 进来，用它的 D、P、W、json、os）
# entmap：每个词 → 画面里的东西（ent，名字见 scenes.js 的 LESSON_ENTS）、停在哪个词读完以后（focus）、再演一遍从哪开始（play）、介词和关系词的参照物（ground）
E = {}
def e(pk, idx, ent, focus, **kw):
    for i in (idx if isinstance(idx, (list, range)) else [idx]):
        E.setdefault(pk, {'words': {}})['words'][str(i)] = {'ent': ent, 'focus': focus, 'scene': '', **kw}
R = lambda a, b: list(range(a, b + 1))
F = False
p = 'p1'
e(p, 0, 'james', 1); e(p, 1, 'both', 8, play=F); e(p, 2, 'james', 4, ground='city'); e(p, [3, 4], 'city', 4)
e(p, 5, 'james', 8, ground='allen'); e(p, 6, 'jamesRef', 8, ground='allen'); e(p, 7, 'allenRef', 8); e(p, 8, 'allen', 8)
e(p, [9, 10], '', 13, play=F); e(p, 11, 'both', 13); e(p, [12, 13], '', 13); e(p, 14, '', 18, play=F); e(p, [15, 16, 18], '', 18); e(p, 17, 'both', 18); e(p, 19, '', 28)
e(p, 20, 'both', 20); e(p, 21, 'both', 28, play=F); e(p, 22, 'selves', 28, play=F); e(p, 23, 'things', 28); e(p, 24, '', 28, play=F); e(p, 25, 'things', 28, play=F); e(p, [26, 27], 'things', 28); e(p, 28, 'selves', 28)
E[p]['pins'] = {'james': 'James', 'allen': 'Allen', 'city': 'city'}
E[p]['pick'] = ['james', 'allen', 'city']
p = 'p2'
e(p, [0, 1], '', 1); e(p, 2, 'james', 2); e(p, 3, 'james', 7, play=F); e(p, 4, '', 7, play=F); e(p, 5, 'chicken', 7, play=F); e(p, [6, 7], 'chicken', 7)
e(p, 8, '', 14); e(p, 9, 'james', 9); e(p, 10, 'oilPour', 14, play=8); e(p, 11, 'oil', 14); e(p, 12, 'oil', 14, ground='pan'); e(p, [13, 14], 'pan', 14)
e(p, 15, '', 20); e(p, 16, 'james', 16); e(p, 17, 'jStove', 17, play=17); e(p, 18, 'burner', 18, play=F); e(p, [19, 20], 'stove', 20)
e(p, 21, '', 26); e(p, 22, 'leavingOil', 24, play=22); e(p, [23, 24], 'oil', 26); e(p, 25, '', 26, play=F); e(p, 26, 'oil', 26, play=F)
e(p, 27, 'whileCooking', 31); e(p, 28, 'james', 28); e(p, 29, 'jChicken', 31, play=27); e(p, [30, 31], 'chicken', 31)
e(p, [32, 33], '', 33); e(p, 34, 'james', 34); e(p, 35, 'james', 39, play=34); e(p, R(36, 38), 'door', 39); e(p, 39, 'door', 39, play=36)
e(p, 40, 'allen', 46, ground='door', play=36); e(p, 41, 'allen', 46, ground='door'); e(p, [42, 43], 'allen', 46); e(p, 44, 'allen', 46); e(p, 45, 'allen', 45); e(p, 46, 'allen', 46, play=43)
E[p]['pins'] = {'james': 'James', 'pan': 'pan', 'stove': 'stove', 'chicken': 'chicken', 'oil': 'oil', 'door': 'door', 'allen': 'Allen'}
E[p]['pick'] = ['james', 'pan', 'stove', 'chicken', 'oil', 'door', 'allen']
p = 'p3'
e(p, 0, 'allen', 5, play=F); e(p, 1, 'allen', 1, play=F); e(p, 2, 'allen', 2); e(p, 3, 'allen', 5, play=0); e(p, 4, 'allen', 5, play=F); e(p, 5, 'allen', 5)
e(p, 6, 'allen', 7); e(p, 7, 'allen', 7, play=F); e(p, 8, 'james', 9, play=F); e(p, 9, 'james', 9)
e(p, 10, 'james', 10); e(p, 11, 'james', 16, ground='allen', play=10); e(p, 12, 'allen', 16); e(p, 13, 'both', 16, ground='living'); e(p, R(14, 16), 'living', 16)
e(p, 17, 'james', 17); e(p, 18, 'james', 25, play=F); e(p, 19, '', 25, play=F); e(p, 20, 'james', 25, play=F); e(p, [21, 22], 'allen', 25); e(p, R(23, 25), 'allen', 25)          # the football game：电视关着，指正在讲球赛的 Allen
e(p, 26, 'allen', 29); e(p, 27, 'allen', 27); e(p, 28, 'allen', 29, play=26); e(p, 29, 'allen', 29, play=F); e(p, 30, '', 32); e(p, 31, 'allen', 32, play=30); e(p, 32, 'allen', 32)
E[p]['pins'] = {'james': 'James', 'allen': 'Allen', 'living': 'living room'}
E[p]['pick'] = ['james', 'allen', 'living']
p = 'p4'
e(p, 0, 'allen', 5); e(p, 1, '', 5, play=F); e(p, 2, 'jamesRef', 5); e(p, 3, 'jamesRef', 5, ground='allen', play=F); e(p, [4, 5], 'panOil', 5); e(p, 5, 'panOil', 5, play=F)
e(p, [6, 7], 'james', 7); e(p, [8, 9], 'both', 14); e(p, 10, 'both', 14, play=8); e(p, 11, 'both', 14); e(p, 12, 'both', 14, ground='kitchen'); e(p, [13, 14], 'kitchen', 14)
e(p, [15, 16], 'pan', 19); e(p, 17, 'pan', 19, play=F); e(p, 18, 'flames', 19, ground='pan'); e(p, 19, 'flames', 19)
e(p, [20, 21], 'flames', 26); e(p, 22, 'flames', 26, play=F); e(p, 23, 'flames', 26, play=20); e(p, 24, 'flames', 26); e(p, [25, 26], '', 26)
e(p, R(27, 29), 'james', 29); e(p, 30, 'james', 30); e(p, 31, 'jStove', 36, play=30); e(p, 32, 'jStove', 36, play=F); e(p, [33, 34], 'stove', 36); e(p, [35, 36], 'james', 36)
e(p, 37, '', 44); e(p, 38, 'james', 44); e(p, 39, 'james', 44, play=F); e(p, [40, 41], 'jPan', 41); e(p, 42, 'james', 42, ground='pan'); e(p, [43, 44], 'pan', 44)
e(p, 45, 'jShirtFire', 51); e(p, [46, 47], 'shirtFire', 51); e(p, 48, 'shirtFire', 51, play=46); e(p, 49, 'shirtFire', 51, ground='shirt'); e(p, 50, 'jamesRef', 51, ground='shirt'); e(p, 51, 'shirt', 51)
e(p, 52, 'james', 52); e(p, 53, 'james', 54, play=52); e(p, 54, 'james', 54, play=F); e(p, 55, '', 60); e(p, 56, 'james', 60, play=56); e(p, 57, 'james', 60); e(p, 58, 'james', 60, ground='floor'); e(p, [59, 60], 'floor', 60)
e(p, 61, 'james', 61); e(p, 62, 'james', 68, play=65); e(p, 63, 'james', 68, play=F); e(p, [64, 65], 'shirtFire', 65); e(p, 66, 'james', 67, play=66); e(p, 67, 'james', 67, play=66); e(p, 68, 'james', 70, ground='floor'); e(p, [69, 70], 'floor', 70)
e(p, 71, '', 76); e(p, [72, 73], 'pan', 76); e(p, 74, 'flames', 76, play=F); e(p, 75, 'flames', 76); e(p, 76, 'flames', 76, play=F)
E[p]['pins'] = {'james': 'James', 'allen': 'Allen', 'pan': 'pan', 'flames': 'flames', 'stove': 'stove', 'shirt': 'shirt', 'floor': 'floor', 'kitchen': 'kitchen'}
E[p]['pick'] = ['james', 'pan', 'flames', 'shirt', 'floor', 'stove', 'kitchen']
p = 'p5'
e(p, 0, 'james', 4, play=F); e(p, 1, '', 4); e(p, 2, 'james', 4); e(p, 3, 'james', 4); e(p, 4, 'james', 4, play=0)
e(p, 5, 'allen', 5); e(p, [6, 7], 'aTap', 10, play=F); e(p, 8, '', 10, play=F); e(p, 9, 'aTap', 9, play=F); e(p, 10, 'tap', 10)
e(p, 11, 'allen', 14); e(p, 12, 'allen', 14); e(p, 13, 'allen', 14, play=11); e(p, 14, 'allen', 14)
e(p, R(15, 22), '', 26); e(p, 23, 'allen', 26); e(p, 24, '', 26, play=F); e(p, [25, 26], '', 26)
e(p, 27, 'allen', 28); e(p, 28, 'allen', 36, play=F); e(p, 29, '', 36); e(p, 30, '', 36); e(p, 31, '', 36, play=F); e(p, 32, '', 36, play=F); e(p, [33, 34], 'flames', 36); e(p, [35, 36], '', 36)
e(p, 37, 'ext', 37, ground='tap', play=37); e(p, 38, 'allen', 38); e(p, 39, 'aExt', 39, play=39); e(p, 40, '', 44, play=F); e(p, 41, 'aExt', 44, play=39); e(p, R(42, 44), 'ext', 44)
e(p, [45, 46], 'pan', 55); e(p, [47, 48], 'flames', 48); e(p, 49, 'flames', 49, ground='pan'); e(p, R(50, 52), 'pan', 52, play=F); e(p, 53, 'pan', 55, play=F); e(p, 54, 'pan', 55, play=45); e(p, 55, 'pan', 55, play=F)
E[p]['pins'] = {'allen': 'Allen', 'ext': 'fire extinguisher', 'pan': 'pan', 'flames': 'fire'}
E[p]['pick'] = ['allen', 'pan', 'ext', 'flames']
p = 'p6'
e(p, 0, 'allen', 2, play=F); e(p, 1, 'james', 2); e(p, 2, 'james', 2); e(p, 3, 'allen', 6); e(p, 4, 'allen', 6, play=0); e(p, 5, 'allenRef', 6, ground='james'); e(p, 6, 'jamesRef', 6)
e(p, 7, 'james', 9); e(p, 8, 'james', 9, play=F); e(p, 9, 'james', 9); e(p, 10, 'james', 11); e(p, 11, 'james', 11, play=F)
e(p, [12, 13], '', 20, play=F); e(p, 14, 'shirt', 20); e(p, 15, '', 20); e(p, 16, 'jamesRef', 20, ground='shirt'); e(p, 17, 'shirt', 20); e(p, 18, 'shirt', 20, play=F); e(p, [19, 20], 'shirt', 20)
e(p, 21, 'jamesRef', 24, ground='arm'); e(p, 22, 'arm', 24); e(p, 23, 'arm', 24, play=F); e(p, 24, 'arm', 24); e(p, 25, '', 30); e(p, 26, 'arm', 30); e(p, 27, '', 30, play=F); e(p, 28, 'arm', 30, play=F); e(p, [29, 30], 'arm', 30)
e(p, 31, 'james', 36); e(p, 32, 'both', 36); e(p, 33, 'james', 36, play=F); e(p, 34, '', 36, play=F); e(p, [35, 36], '', 36)
e(p, 37, 'james', 38); e(p, 38, 'james', 46, play=F); e(p, 39, 'jWater', 46); e(p, 40, 'james', 46); e(p, 41, 'jWater', 46, play=39); e(p, [42, 43], 'water', 46); e(p, 44, 'water', 46, ground='arm'); e(p, 45, 'jamesRef', 46, ground='arm'); e(p, 46, 'arm', 46)
e(p, 47, 'allen', 51); e(p, 48, 'both', 51); e(p, 49, 'allen', 51, play=F); e(p, 50, '', 51, play=F); e(p, 51, '', 51)
e(p, 52, 'allen', 55); e(p, 53, '', 55, play=F); e(p, 54, 'james', 55); e(p, 55, 'jamesRef', 55, ground='allen', play=F)
e(p, 56, 'james', 62); e(p, 57, 'chicken', 59); e(p, [58, 59], 'chicken', 59); e(p, 60, 'james', 62); e(p, 61, 'james', 62, play=F); e(p, 62, 'james', 62)
E[p]['pins'] = {'james': 'James', 'allen': 'Allen', 'arm': 'arm', 'water': 'water', 'shirt': 'shirt', 'chicken': 'chicken'}
E[p]['pick'] = ['james', 'allen', 'arm', 'water', 'shirt', 'chicken']

# 下一拍马上改变所指状态时，停在下一拍开始前。索引来自同段的真实朗读。
for pk, indices, following in [
    ('p2', R(17, 20), 21), ('p2', [22], 27),
    ('p3', [28, 29], 31),
    ('p4', R(38, 44), 45), ('p4', [53, 54], 56), ('p4', [64, 65], 66),
    ('p5', R(6, 10), 11), ('p5', [37], 39), ('p5', R(47, 52), 53),
]:
    for i in indices:
        E[pk]['words'][str(i)].update(viz='beforeBeat', before=following)

# 第六段读到姓名之前，you、his friend 等仍指向 James，但不能充当点人的名字。
for i in [1, 2, 7, 8, 9]:
    E['p6']['words'][str(i)]['ent'] = 'jamesRef'

# 没有具体画面所指的词：保留语法和词义，不把它们挂给附近的人或东西
for pk, rules in {
    'p1': [([9, 10, 12, 13], 'It was their first time …：这是他们第一次……，说的是一种经历，画面里没有单独的东西。'), ([14, 15, 16, 18], 'living away from their families：离开家人生活，说的是他们的处境。'), ([19], 'and 连着前后两句。')],
    'p2': [([0, 1], 'One Saturday 交代时间。'), ([8], 'First 和后面的 Then 排出先后。'), ([15], 'Then：倒完油以后。'), ([21], 'and 连着两个动作：打开炉灶、让油自己热。'), ([25], 'to heat 和 heat 一起作宾语补足语。'), ([32, 33], 'Just then：就在他处理鸡肉的时候。')],
    'p3': [([19], 'to 是不定式符号。')],
    'p4': [([25, 26], '空气看不见，往上蹿的是火苗。'), ([1], 'do 帮着构成问句。'), ([37], 'But 引出意外：关了火，可人离锅太近。'), ([55], 'and 连着大叫和扑倒两个动作。'), ([71], 'but：他身上的火灭了，锅里的火还在烧。')],
    'p5': [([1, 30], '喊取水和想到用水时，水龙头都关着，没有水流。'), (R(15, 22), 'thanks to 引出他为什么知道：在学校上过急救和安全课。课不在画面里。'), ([24, 25, 26], 'he took at school 是修饰 classes 的定语从句，说的是以前的事。'), ([29], 'that 引出他知道的内容。'), ([31, 32], '这是艾伦想到的道理：水会让油火更糟。画面里不演把水泼上去。'), ([35, 36], 'much worse：糟得多。这是艾伦想到的后果，没有发生。'), ([40], 'to 是不定式符号。')],
    'p6': [([12, 13], 'It 是形式主语，真正的主语是 that 从句。'), ([15], 'that 引出真正的主语。'), ([25], 'but：手臂红了，可是不太疼。'), ([27], 'didn’t 帮着构成否定。'), ([34, 35, 36], 'eat out tonight：今晚出去吃，是他们的打算，还没发生。'), ([50, 51], 'do that 指出去吃饭这个打算。'), ([53], 'do 帮着构成问句。')],
}.items():
    for indices, reason in rules:
        for i in indices:
            E[pk]['words'][str(i)]['card'] = reason
for pk in P: assert set(E[pk]['words']) == {str(i) for i in range(len(W[pk]['words']))}, (pk, {str(i) for i in range(len(W[pk]['words']))} - set(E[pk]['words']))
json.dump(E, open(os.path.join(D, 'entmap.json'), 'w'), ensure_ascii=False, indent=1)
# ── 读后练习：1c 原题六句一字不改（排序题用配对做：每件事配它的顺序号）；1d 摘要填空改成选短语（答案照课文，和 1c 对得上）；1e 开放讨论不放
# 1c 的顺序（对照课文）：热油 1 → 跟艾伦进客厅 2 → 锅着火 3 → 关火、衬衫着火 4 → 在地上打滚 5 → 艾伦拿灭火器灭火 6
EX = {'ideas': [], 'tf': [],
      'notes': ['Living away from their families', 'Oil on the stove', 'Good news about the game', 'The pan was on fire!', 'Water or the fire extinguisher?', 'Anything but fried chicken'],
      'more': [
        {'type': 'match', 'no': '1c', 'q': 'Read the story again. Number the events in the correct order.', 'zh': '再读一遍，给这六件事排出先后：把每件事配到它是第几件（1st 第一件 … 6th 第六件）。',
         'pairs': [['James followed Allen into the living room.', '2nd', 'p3'], ['James heated some oil on the stove.', '1st', 'p2'], ['James rolled on the ground.', '5th', 'p4'],
                   ['James turned off the stove, but his shirt caught fire.', '4th', 'p4'], ['Allen got the fire extinguisher and put out the fire.', '6th', 'p5'], ['The pan was on fire.', '3rd', 'p4']]},
        {'type': 'cloze', 'no': '1d', 'q': 'Read again. Complete the summary of the story using the details in 1c. Then retell the story.', 'zh': '用 1c 里的细节把摘要补完整，再复述这个故事。',
         'items': [['James lived with his friend Allen in the city. One day, he decided to make a meal. He ___ and prepared some chicken.', 'heated some oil on the stove', 'p2'],
                   ['When Allen returned home, James ___ to talk about a football game.', 'followed Allen into the living room', 'p3'],
                   ['Suddenly, they smelt smoke and found ___.', 'the pan was on fire', 'p4'],
                   ['James rushed to turn off the stove, but his shirt ___.', 'caught fire', 'p4'],
                   ['He threw himself to the floor and ___ until the fire was out.', 'rolled on the ground', 'p4'],
                   ['Allen quickly ___ and put out the fire. Luckily, James was not badly hurt.', 'got the fire extinguisher', 'p5']]}],
      'no': {}, 'ex': '课本 1c、1d · 读后练习'}
json.dump(EX, open(os.path.join(D, 'exercise.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', {pk: len(WC[pk]) for pk in WC}, {pk: len(E[pk]['words']) for pk in E})
