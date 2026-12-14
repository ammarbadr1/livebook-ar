"""词 → 画面里的东西（逐段手写）→ entmap.json。用法：python3 mk_entmap.py
每行：(起, 止, ent, focus, 其他)；其他里 play=False 表示没有可见过程，ground 是介词的参照物"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
NO = {'play': False}
S = {
 'p1': [(0, 3, '', 3), (4, 9, 'tilly', 9), (10, 10, '', 12), (11, 12, 'family', 12), (13, 15, 'wholeFamily', 15, NO), (16, 16, 'wholeFamily', 18, {'ground': 'beach'}), (17, 18, 'beach', 18),
        (19, 19, 'everyone', 26), (20, 21, 'everyone', 26, NO), (22, 26, '', 26), (27, 28, 'swimmers', 33), (29, 30, 'swimmers', 33), (31, 31, 'swimmers', 33, {'ground': 'sea'}), (32, 33, 'sea', 33),
        (34, 34, '', 40), (35, 35, 'relaxers', 40), (36, 37, 'relaxers', 40), (38, 38, 'relaxers', 40, {'ground': 'beach'}), (39, 40, 'beach', 40),
        (41, 41, '', 51), (42, 45, 'tilly', 47), (46, 46, 'tilly', 47, {'ground': 'beach'}), (47, 48, 'beach', 48), (49, 49, 'tilly', 49, {'ground': 'family'}), (50, 51, 'family', 51),
        (52, 53, 'tilly', 55), (54, 55, 'sea', 55), (56, 60, 'froth', 65), (61, 61, 'froth', 65, {'ground': 'waves'}), (62, 62, 'froth', 65), (63, 63, 'froth', 65, {'ground': 'waves'}), (64, 65, 'waves', 65),
        (66, 66, '', 78), (67, 67, 'tilly', 68), (68, 68, 'tilly', 68, NO), (69, 69, '', 78), (70, 74, 'waves', 78), (75, 78, '', 78, NO)],
 'p2': [(0, 1, '', 5), (2, 3, 'tilly', 5), (4, 5, '', 5), (6, 8, 'classroom', 8), (9, 11, 'teacher', 13), (12, 12, '', 13), (13, 13, 'teacher', 23, {'play': 12}), (14, 14, '', 18), (15, 15, 'seabed', 16), (16, 16, 'seabed', 18, {'ground': 'diagramSea'}), (17, 18, 'diagramSea', 18), (19, 19, '', 20), (20, 22, 'board', 23), (23, 24, 'board', 24, NO)],
 'p3': [(0, 0, 'tilly', 5), (1, 1, 'tilly', 5, NO), (2, 5, '', 5), (6, 9, '', 9), (10, 12, 'horizon', 12), (13, 13, 'tilly', 13), (14, 14, 'tilly', 14, {'play': 6}), (15, 15, '', 20), (16, 17, 'family', 19), (18, 18, '', 19), (19, 19, 'family', 19, {'play': 18}), (20, 20, 'tilly', 20), (21, 21, '', 26),
        (22, 26, 'family', 24, NO), (27, 27, '', 35), (28, 29, 'tilly', 33), (30, 35, 'tilly', 34, NO), (36, 36, '', 44), (37, 44, 'mum', 44), (45, 45, '', 54), (46, 51, 'rest', 54), (52, 52, 'rest', 54, {'ground': 'hotel'}), (53, 54, 'hotel', 54)],
 'p4': [(0, 0, 'dad', 3), (1, 1, 'dad', 3, {'ground': 'hotel'}), (2, 3, 'hotel', 3), (4, 6, 'dad', 12), (7, 9, 'guard', 12), (10, 12, '', 12), (13, 17, 'guard', 17), (18, 19, 'guard', 23, NO), (20, 26, '', 26), (27, 33, '', 33), (34, 39, 'guard', 37), (40, 40, '', 47), (41, 43, 'guard', 47), (44, 44, 'people', 47), (45, 45, 'people', 47, {'ground': 'beach'}),
        (46, 47, 'beach', 47), (48, 51, 'people', 51), (52, 60, 'people', 57), (61, 61, '', 61), (62, 62, 'wall', 68, {'ground': 'people'}), (63, 63, 'people', 73), (64, 64, 'people', 73, NO), (65, 69, 'wall', 69), (70, 70, 'wall', 73, {'play': 64}), (71, 71, 'wall', 73, {'ground': 'sea'}), (72, 73, 'sea', 73)],
 'p5': [(0, 2, 'tilly', 2), (3, 10, 'mum', 13), (11, 11, 'mum', 13, {'ground': 'beach'}), (12, 13, 'beach', 13), (14, 15, '', 28), (16, 17, 'wholeFamily', 26), (18, 18, 'wholeFamily', 26, {'play': 4}), (19, 19, '', 26), (20, 20, 'wholeFamily', 26, {'ground': 'hill'}), (21, 21, 'hill', 26), (22, 23, 'wholeFamily', 26, {'ground': 'impact'}),
        (24, 25, 'sea', 26), (26, 26, 'impact', 26, {'play': 22}), (27, 28, 'hotel', 28), (29, 31, 'sea', 35), (32, 36, '', 44), (37, 38, '', 42), (39, 39, 'beach', 41), (40, 41, 'beach', 44), (42, 44, '', 44)],
 'p6': [(0, 4, '', 7), (5, 7, 'classroom', 7), (8, 11, '', 15), (12, 15, '', 15), (16, 17, '', 22), (18, 19, 'tilly', 19), (20, 20, '', 22), (21, 22, 'tilly', 22), (23, 24, 'tilly', 24), (25, 27, '', 27), (28, 28, 'crowd', 31, NO), (29, 31, 'crowd', 31)],
}
VERB_NOPLAY = {('p1', 13), ('p1', 21), ('p3', 1), ('p4', 16), ('p4', 28), ('p5', 1), ('p5', 5), ('p5', 32), ('p5', 42), ('p6', 3), ('p6', 9), ('p6', 25), ('p4', 32), ('p2', 19)}
PINS = {
 'p1': {'tilly': 'Tilly', 'family': 'family', 'swimmers': 'people', 'relaxers': 'some', 'froth': 'froth'},
 'p2': {'tilly': 'she', 'teacher': 'teacher', 'seabed': 'earthquakes', 'board': 'tsunamis'},
 'p3': {'tilly': 'Tilly', 'mum': 'mother', 'hotel': 'hotel'},
 'p4': {'guard': 'guard', 'dad': 'father', 'hotel': 'hotel', 'people': 'People', 'wall': 'wall'},
 'p5': {'tilly': 'Tilly', 'mum': 'mother', 'hotel': 'hotel'},
 'p6': {'tilly': 'schoolgirl', 'classroom': 'lesson', 'crowd': 'lives'},
}
PICK = {'p1': ['tilly', 'family', 'swimmers', 'relaxers', 'froth'], 'p2': ['tilly', 'teacher', 'seabed', 'board'], 'p3': ['tilly', 'mum', 'hotel'], 'p4': ['guard', 'dad', 'people', 'hotel', 'wall'], 'p5': ['tilly', 'mum', 'hotel'], 'p6': ['tilly', 'classroom', 'crowd']}
WJ = json.load(open(D + '/words.json')); WC = json.load(open(D + '/wordcards.json'))
out = {}
for k, rows in S.items():
    n = len(WJ[k]['words']); m = {}
    for r in rows:
        a, b, ent, focus = r[:4]; x = r[4] if len(r) > 4 else {}
        for i in range(a, b + 1):
            d = {'ent': ent, 'focus': focus, 'scene': ''}; d.update(x)
            card = WC[k][str(i)]
            if card['se'] in ('助动词', '情态动词', '不定式符号'):
                d['ent'] = ''
                d['play'] = False
            if (k, i) in VERB_NOPLAY: d['play'] = False
            if not ent and WC[k][str(i)]['pos'] == 'verb': d['play'] = False
            m[str(i)] = d
    assert sorted(map(int, m)) == list(range(n)), (k, set(range(n)) - set(map(int, m)))
    out[k] = {'words': m, 'pins': PINS[k], 'pick': PICK[k]}
json.dump(out, open(D + '/entmap.json', 'w'), ensure_ascii=False)
print('entmap ok', {k: len(v['words']) for k, v in out.items()})
