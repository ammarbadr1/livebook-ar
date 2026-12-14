# 翻译工作流：
#   python3 -I tools/i18n/todo.py list                 每组还差几条
#   python3 -I tools/i18n/todo.py dump <组> [条数]     把这一组没译的打印成「编号\t原文」（原文里的换行写成 \n）
#   python3 -I tools/i18n/todo.py put <组> <译文文件>   译文文件每行「编号\t译文」，写进 tools/i18n/ar/<组>.json（会检查 ${…} 和 HTML 标签）
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
U = json.load(open(f'{ROOT}/tools/i18n/units.json'))
AR = f'{ROOT}/tools/i18n/ar'
SKIP = {k for k, v in U.items() if any('ink.js' in f for f in v['files']) and '#include' in k}
def owner(v):
    if len(v['files']) >= 3: return 'common'          # 好几课都用的字符串放一组，先译、译法统一
    les = [f for f in v['files'] if '/kit/' not in f and f.startswith('src/lessons/')]
    f = (les or v['files'])[0]
    return os.path.basename(f)[:-3] if '/kit/' not in f and f.startswith('src/lessons/') else 'kit-' + os.path.basename(f)[:-3].replace('-parts', '')
groups = {}
for k, v in U.items():
    if k in SKIP: continue
    groups.setdefault(owner(v), []).append(k)
def done():
    d = {}
    for f in os.listdir(AR):
        if f.endswith('.json'): d.update(json.load(open(f'{AR}/{f}')))
    return d
esc = lambda s: s.replace('\\', '\\\\').replace('\n', '\\n').replace('\t', '\\t')
unesc = lambda s: re.sub(r'\\(.)', lambda m: {'n': '\n', 't': '\t', '\\': '\\'}.get(m.group(1), '\\' + m.group(1)), s)
cmd = sys.argv[1]
if cmd == 'list':
    d = done(); tot = 0
    for g in sorted(groups):
        left = [k for k in groups[g] if k not in d]; tot += len(left)
        if left: print(g, len(left), sum(len(k) for k in left))
    print('TOTAL left', tot)
elif cmd == 'dump':
    d = done(); g = sys.argv[2]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 10**9
    for i, k in enumerate(groups[g]):
        if k in d: continue
        if n <= 0: break
        n -= 1; print(f'{i}\t{esc(k)}')
elif cmd == 'put':
    g = sys.argv[2]; path = f'{AR}/{g}.json'
    cur = json.load(open(path)) if os.path.exists(path) else {}
    bad = 0
    for line in open(sys.argv[3], encoding='utf8'):
        line = line.rstrip('\n')
        if not line.strip(): continue
        i, t = line.split('\t', 1); k = groups[g][int(i)]; t = unesc(t)
        if U[k]['kind'] == 'tpl':
            a = sorted(re.findall(r'\$\{[^}]*\}', k)); b = sorted(re.findall(r'\$\{[^}]*\}', t))
            if a != b: print('PLACEHOLDER MISMATCH', i, a, b); bad += 1; continue
            if '`' in t.replace('\\`', ''): print('BACKTICK', i); bad += 1; continue
        ta = sorted(re.findall(r'</?[a-zA-Z][a-zA-Z0-9]*', k)); tb = sorted(re.findall(r'</?[a-zA-Z][a-zA-Z0-9]*', t))
        if ta != tb: print('TAG MISMATCH', i, ta, tb); bad += 1; continue
        cur[k] = t
    json.dump(cur, open(path, 'w'), ensure_ascii=False, indent=0)
    print('saved', len(cur), 'bad', bad, 'left', len([k for k in groups[g] if k not in cur]))
