"""检查 paras_def：句子、意群、noteOf 覆盖每个词，marks 和句子数一样。python3 check_paras.py"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
ns = {}; exec(open(os.path.join(D, 'paras_def.py')).read(), ns)
W = json.load(open(os.path.join(D, 'words.json')))
for k, v in ns['P'].items():
    n = len(W[k]['words'])
    assert v['sent'][0][0] == 0 and v['sent'][-1][1] == n - 1, (k, n)
    assert sorted(v['noteOf']) == list(range(n)), (k, 'noteOf')
    assert sorted(sum(v['chunks'], [])) == list(range(n)), (k, 'chunks')
    for i in range(len(v['sent']) - 1): assert v['sent'][i][1] + 1 == v['sent'][i + 1][0], (k, i)
    assert len(v['marks']) == len(v['sent']), (k, 'marks')
    for key in set(v['noteOf'].values()): assert key in v['note'], (k, key)
    print(k, 'ok', n, 'words', len(v['sent']), 'sentences')
