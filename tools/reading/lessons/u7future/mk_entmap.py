"""第 2 段的 entmap（每个词 → 画面里的东西、停在哪一刻、再演一遍从哪开始）。改了重跑：python3 mk_entmap.py"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
E = json.load(open(os.path.join(D, 'entmap.json'))) if os.path.exists(os.path.join(D, 'entmap.json')) else {}
W = {}
def s(idx, ent, focus, **kw):
    for i in (idx if isinstance(idx, (list, range)) else [idx]):
        W[str(i)] = {'ent': ent, 'focus': focus, 'scene': '', **kw}
s(0, 'host', 7, play=False); s([1, 2], 'lu', 7); s(3, 'host', 7, play=3); s(4, 'lu', 7); s(5, '', 7); s(6, 'lu', 7, play=False); s(7, 'host', 7)
s(8, '', 23); s(9, 'lu', 11); s([10, 11], 'lu', 11); s(12, '', 23); s(13, 'lu', 23); s(14, '', 23, play=False); s(15, 'host', 23); s(16, '', 23)
s(17, 'future', 23); s([18, 19], '', 23); s(20, 'future', 23); s(21, 'future', 23, ground='studio'); s([22, 23], 'future', 23)
s([24, 25], 'lu', 31, play=False); s([26, 27], '', 31); s(28, '', 31, play=False); s(29, 'robots1', 31); s(30, 'robots1', 31, play=29); s(31, 'robots1', 31)
s(32, 'host', 38, play=False); s(33, '', 38); s(34, 'lu', 38); s(35, '', 38, play=False); s(36, 'host', 38); s([37, 38], '', 38)
s([39, 40], 'lu', 51, play=False); s([41, 42], '', 51); s(43, 'we', 51); s(44, '', 51); s(45, '', 51, play=False)
s([46, 47, 48], 'factory', 51); s(49, '', 51); s(50, 'factory', 51, play=49); s(51, 'factory', 51)
s(52, 'vac', 57); s(53, '', 57); s(54, '', 57, play=False); s(55, 'resident', 57); s(56, 'resident', 57); s(57, 'resident', 57)
s(58, '', 61); s(59, '', 61, play=False); s([60, 61], 'service', 61)
s(62, 'service', 68); s(63, '', 68); s(64, 'service', 68, play=64); s([65, 66], '', 68); s([67, 68], 'housework', 68)
s(69, 'rescue', 79); s([70, 71], '', 79); s([72, 73], 'rescue', 78, play=72); s(74, 'victim', 78)
s(75, 'rescue', 79, ground='disaster', viz='disaster', play=69); s(76, 'ruins', 79); s(77, '', 79); s(78, 'fire', 79); s(79, 'disaster', 79, play=False)
assert len(W) == 80, len(W)
P2W = W; W = {}
s([0], 'host', 3, play=False); s([1, 2], 'host', 3, play=False); s(3, '', 3); s([4, 5], 'lu', 18); s(6, '', 18); s(7, '', 18); s([8, 9, 10], 'lu', 18); s([11, 12], 'lu', 18); s(range(13, 19), '', 18)
s(19, '', 25); s(20, 'host', 23, play=20); s(21, 'lu', 23, ground='studio'); s([22, 23], 'studio', 25); s([24, 25], 'lu', 25); s([26, 27], 'lu', 29, play=False); s([28, 29], 'lu', 29, play=28); s(30, 'lu', 31, play=False); s(31, 'host', 31); s(range(32, 37), '', 37); s(37, 'studio', 37)
assert len(W) == 38, len(W)
E['p1'] = {'words': W, 'pins': {'lu': 'Dr Lu Xingyuan', 'host': 'Host'}, 'pick': ['lu', 'host']}
W = P2W
E['p2'] = {'words': W, 'pins': {'lu': 'Dr Lu', 'host': 'Host', 'robots1': 'robots', 'vac': 'Robots', 'service': 'service robots'},
           'pick': ['lu', 'host', 'robots1', 'vac', 'service']}
# 第 3 段
W = {}
s(0, 'host', 10, play=False); s(range(1, 5), '', 10); s(5, '', 10); s(6, '', 10); s(7, '', 10, play=False); s([8, 9, 10], 'future', 10)
s([11, 12], 'lu', 14, play=False); s([13, 14], 'lu', 14, play=13)
s([15, 16, 17], 'todayjob', 16); s(18, '', 19); s(19, '', 23, play=18); s(20, '', 23); s(range(21, 24), '', 23)
s(24, '', 24); s([25, 26, 27], '', 40); s([28, 29, 30], 'newjobs', 30); s(31, 'newjobs', 39, ground='future'); s([32, 33], 'future', 40); s([34, 35], '', 40); s([36, 37], 'pilot', 37); s(38, '', 40); s([39, 40], 'expert', 40)
assert len(W) == 41, len(W)
E['p3'] = {'words': W, 'pins': {'lu': 'Dr Lu', 'host': 'Host', 'pilot': 'pilots', 'expert': 'experts'}, 'pick': ['lu', 'host', 'pilot', 'expert']}
# 第 4 段
W = {}
s(0, 'host', 9, play=False); s(1, '', 9); s(2, 'lu', 9); s(3, '', 9, play=False); s(4, 'bot4', 9); s(5, '', 9); s(6, 'bot4', 9, play=5); s(7, 'humans4', 9); s([8, 9], '', 9)
s([10, 11], 'lu', 14, play=False); s(12, 'lu', 14, play=12); s(13, 'lu', 14); s(14, 'lu', 14, play=12)
s(15, 'canvas', 16); s(16, 'canvas', 16); s(17, '', 19); s([18, 19], 'pair', 19); s([20, 21], '', 23); s(22, 'pair', 23); s(23, 'pair', 23)
s(24, 'bot4', 31); s([25, 26], '', 31); s(27, 'bot4', 31, play=24); s(28, 'humans4', 31); s([29, 30, 31], 'humanSkills', 31)
assert len(W) == 32, len(W)
E['p4'] = {'words': W, 'pins': {'lu': 'Dr Lu', 'host': 'Host', 'bot4': 'robots', 'humans4': 'humans'}, 'pick': ['lu', 'host', 'bot4', 'humans4']}
# 第 5 段
W = {}
s(0, 'host', 3, play=False); s(1, 'lu', 3); s(2, '', 3, play=False); s(3, '', 3)
s([4, 5, 6], '', 9); s(7, '', 9, play=False); s([8, 9], 'future', 9)
s([10, 11], 'lu', 22, play=False); s([12, 13, 14, 15], '', 22); s(16, '', 22, play=False); s(17, '', 22); s(18, 'vigs', 22); s(19, 'vwork', 19); s(20, 'vstudy', 20); s(21, '', 22); s(22, 'vlive', 22)
s([23, 24], '', 24); s(25, 'fridge', 27); s([26, 27], 'fridge', 27); s(28, '', 32); s(29, 'slots', 32, play=False); s(30, '', 32); s(31, 'cook5', 32); s(32, 'slots', 32, play=False)
s(33, '', 35); s(34, 'orderfx', 34, play=34); s(35, 'food', 41); s(36, 'cook5', 37); s(37, 'cook5', 37); s(38, 'orderfx', 38, ground='slots', viz='slots', play=27); s(39, 'cook5', 41); s(40, 'slots', 41, play=27); s(41, 'slots', 41)
assert len(W) == 42, len(W)
E['p5'] = {'words': W, 'pins': {'lu': 'Dr Lu', 'host': 'Host', 'fridge': 'refrigerator', 'food': 'food'}, 'pick': ['lu', 'host', 'fridge', 'food']}
# 第 6 段
W = {}
s([0, 1], 'host', 8, play=False); s([2, 3], '', 8, play=False); s(4, 'we', 8); s(range(5, 9), '', 8)
s(9, '', 19); s([10, 11, 12], '', 12); s([13, 14], '', 19); s(15, 'we', 19); s(16, '', 19, play=False); s(17, 'future', 19); s([18, 19], 'future', 19)
s([20, 21], 'lu', 23, play=False); s([22, 23], '', 23)
s(24, '', 26); s(25, 'student', 26, play=24); s(26, '', 26)
s(27, 'book6', 28, play=27); s(28, 'book6', 28, play=27); s(29, '', 31); s([30, 31], '', 31)
s([32, 33], 'roads', 33); s(34, '', 35); s(35, 'pathlit', 35, play=34); s([36, 37], 'future', 37)
s(38, 'host', 38, play=False); s(39, 'handshake', 40, play=39); s(40, 'lu', 40); s(41, '', 43); s([42, 43], '', 45); s([44, 45], 'lu', 45)
assert len(W) == 46, len(W)
E['p6'] = {'words': W, 'pins': {'lu': 'Dr Lu', 'host': 'Host'}, 'pick': ['lu', 'host']}
json.dump(dict(sorted(E.items())), open(os.path.join(D, 'entmap.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', list(E))
