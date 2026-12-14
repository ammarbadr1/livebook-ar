"""实词有没有画面：列出每段里点了不亮任何东西的实词（名词、动词、形容词、副词、数词）。
每一个要么在 entmap 里指到画面里的东西（ent），要么写明为什么只给词卡（entmap 那个词加 "card": "理由"）。
只是列出来给做的人自己看一眼，不是关卡。
用法：python3 tools/reading/check/coverage.py <课 id>"""
import json, os, sys

ID = sys.argv[1]
L = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lessons', ID)
E = json.load(open(os.path.join(L, 'entmap.json')))
C = json.load(open(os.path.join(L, 'wordcards.json')))
CONTENT = {'noun', 'verb', 'adj', 'adv', 'num', 'propn'}
BE = {'is', 'are', 'was', 'were', 'be', 'been', 'being', 'am', "it’s", "it's", "there’s", "there's", 'there'}          # 系动词和 there 结构：词卡说清，不算漏
miss, why = [], 0
for p, pe in E.items():
    for i, w in sorted(pe.get('words', {}).items(), key=lambda x: int(x[0])):
        c = C.get(p, {}).get(i, {})
        if c.get('pos') not in CONTENT: continue
        if (c.get('w') or '').strip('.,!?;:”“"').lower() in BE: continue
        if w.get('ent'): continue
        if w.get('card'): why += 1; continue
        miss.append((p, i, (c.get('head') or c.get('w') or '').strip('.,!?;:”“"')))
for p, i, t in miss: print(f'{p} {i:>3} {t}')
print(f'{ID}：漏了 {len(miss)} 个实词（没有画面、也没写只给词卡的理由）；写了理由的 {why} 个')
