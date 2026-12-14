"""Build a reading lesson from the shared engine (the generated u7stage.js) + one lesson directory.
usage: python3 tools/reading/make_lesson.py tools/reading/lessons/<id>
<lesson_dir>: meta.json, words.json, paras_def.py, cards.json, wordcards.json, exercise.json, scenes.js, entmap.json, wordaud.json
meta.json: {id, title, fig, ask, need, short, sub, page, bbox, label, audio, quote, sec}"""
import json, os, re, sys
L = sys.argv[1].rstrip('/') + '/'
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..') + '/'          # 仓库根目录
M = json.load(open(L + 'meta.json')); W = json.load(open(L + 'words.json'))
ld = lambda f, d=None: json.load(open(L + f)) if os.path.exists(L + f) else d
# paragraph data
ns = {}; exec(open(L + 'paras_def.py').read(), ns); P = ns['P']
lines = ['const PARA_DATA = {']
for k, v in P.items():
    v = dict(v); v['key'] = k
    v['words'] = [{'w': x['w'], 'b': x['b'], 'pg': x.get('pg', W[k]['page']), 's': round(float(x.get('s', 0)), 3), 'e': round(float(x.get('e', 0)), 3)} for x in W[k]['words']]
    v['page'] = W[k]['page']; v['file'] = k + '.m4a'
    v['noteOf'] = {str(i): key for i, key in sorted(v['noteOf'].items())}
    v['routes'] = {ref: {str(i): t for i, t in m.items()} for ref, m in v.get('routes', {}).items()}
    v['anat'] = {str(si): nodes for si, nodes in v.get('anat', {}).items()}
    v.setdefault('marks', [[] for _ in v['sent']]); v.setdefault('actors', {}); v.setdefault('refs', {})
    lines.append(f"  {k}: {json.dumps(v, ensure_ascii=False)},")
lines.append('};')
para_js = '\n'.join(lines) + '\n'
s = open(ROOT + 'src/lessons/u7stage.js').read()
def cut(a, b, new):
    global s
    i = s.index(a); j = s.index(b, i) + len(b); s = s[:i] + new + s[j:]
def line(prefix, new):
    global s
    i = s.index(prefix); j = s.index('\n', i); s = s[:i] + new + s[j:]
cut('// <<PARA\n', '// PARA>>\n', '// <<PARA\n' + para_js + '// PARA>>\n')
sc = open(L + 'scenes.js').read().strip('\n')
cut('    // <<SCENES', '    // SCENES>>', '    // <<SCENES\n' + sc + '\n    // SCENES>>')
line("const LESSON = {", "const LESSON = " + json.dumps({'id': M['id'], 'short': M['short'], 'sub': M['sub'], 'ex': ld('exercise.json', {}).get('ex', '读后练习')}, ensure_ascii=False) + ";          // <<LESSON>>")
line("const AUD = ", f"const AUD = '{M['audio']}';")
line("const LEFT = ", f"const LEFT = {M['page'] - M['page'] % 2};          // 这一课所在对开页的左页：小剧场放在书脊正中")
EX = ld('exercise.json', {'ideas': [], 'tf': []}); EX.setdefault('ideas', []); EX.setdefault('tf', [])
line("    const IDEAS = ", "    const IDEAS = " + json.dumps(EX['ideas'], ensure_ascii=False) + ";          // <<IDEAS>>")
line("    const TF = ", "    const TF = " + json.dumps(EX['tf'], ensure_ascii=False) + ";          // <<TF>>")
line("    const EXMORE = ", "    const EXMORE = " + json.dumps(EX.get('more', []), ensure_ascii=False) + ";          // <<EXMORE>>")
line("    const EXNO = ", "    const EXNO = " + json.dumps({**EX.get('no', {}), **({'notes': EX['notes']} if 'notes' in EX else {})}, ensure_ascii=False) + ";          // <<EXNO>>")
line("    const CARDS = ", "    const CARDS = " + json.dumps(ld('cards.json', {}), ensure_ascii=False) + ";          // 词卡（这一课）")
line("    const WAUD = ", "    const WAUD = " + json.dumps(ld('wordaud.json', {}), ensure_ascii=False) + ", WCARD = " + json.dumps(ld('wordcards.json', {}), ensure_ascii=False) + ";")
line("    const ENTMAP = ", "    const ENTMAP = " + json.dumps(ld('entmap.json', {}), ensure_ascii=False) + ";")
# module meta
line("  id: 'u7stage',", f"  id: '{M['id']}',")
line("  fig: 'Section B 1b',", f"  fig: '{M['fig']}',")
line("  title: 'Chopin: A Great Inspiration（书中间长出来的小剧场）',", "  title: " + json.dumps(M['title'], ensure_ascii=False) + ",")
line("  ask: 'What is the power of music?',", "  ask: " + json.dumps(M['ask'], ensure_ascii=False) + ",")
line("  conclusion: { crops:", "  conclusion: { crops: [{ page: %d, rect: %s }], quote: %s, src: %s }," % (M['page'], json.dumps(M.get('crop', [60, 160, 470, 560])), json.dumps(M.get('quote', ''), ensure_ascii=False), json.dumps(M.get('sec', ''), ensure_ascii=False)))
s = s.replace(s.split('\n', 1)[0], '// ' + M['title'] + ' · 用通用阅读引擎生成（tools/reading/make_lesson.py），场景和数据在 tools/reading/lessons/' + M['id'] + '/', 1)
# a generic QA flow (the Chopin one taps ¶5 words)
i = s.index('        qa: ['); j = s.index('        ],', i) + len('        ],')
s = s[:i] + """        qa: [
          { name: '打开', run: () => { S.flow = 'para'; }, wait: 2 },
          { name: '读第 1 段', run: () => { setPara('p1'); play(); }, wait: 6 },
          { name: '暂停、点第一个词', run: () => { pause(); tapPiece(0); }, wait: 2 },
          { name: '读最后一段', run: () => { clearTap(); setPara(PKEYS[PKEYS.length - 1]); play(); }, wait: 6 },
        ],""" + s[j:]
out = ROOT + f"src/lessons/{M['id']}.js"; open(out, 'w').write(s)
# register on the book page
p = ROOT + 'src/content/books.json'; raw = open(p).read(); d = json.loads(raw)
book = d[M.get('book', 'yingyu-9s')]
book['lessons'][M['id']] = {'title': M['title'], 'fig': M['fig'], 'sec': M.get('unit', ''), 'cap': M['label']}
spot = {'lesson': M['id'], 'page': M['page'], 'bbox': M['bbox'], 'label': M['label'], 'noFigure': True}
idx = next((i for i, x in enumerate(book['spots']) if x['lesson'] == M['id']), None)          # 已有就原地替换，不挪位置（免得每次重排 books.json）
if idx is None: book['spots'].append(spot)
else: book['spots'][idx] = spot
open(p, 'w').write(json.dumps(d, ensure_ascii=False, indent=1))
print('wrote', out, len(s) // 1024, 'KB')
