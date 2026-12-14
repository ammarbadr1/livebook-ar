"""Word and phrase pronunciations for the word cards, in the narration's own voice (Kokoro af_heart), one sprite per paragraph.
Each item is synthesized on its own (never cut out of the sentence), padded with silence; writes words_pN.m4a + wordaud.json {pN: {text: [s, e]}}."""
import json, os, re, subprocess, wave
import numpy as np
from mlx_audio.tts.utils import load_model
import sys
LD = sys.argv[1].rstrip('/') + '/'
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..') + '/'
SAY = json.load(open(LD + 'spec.json')).get('say', {})
OUT = json.load(open(LD + 'spec.json'))['audio_out']; OUT = OUT if os.path.isabs(OUT) else os.path.join(ROOT, OUT)          # 相对仓库根目录
TMP = LD + 'wtts/'; os.makedirs(TMP, exist_ok=True)
W = json.load(open(LD + 'words.json'))
ns = {}; exec(open(LD + 'paras_def.py').read(), ns)
P = ns['P']
NOTES = {k: [v['note'][x][0] for x in v['note']] for k, v in P.items()}
clean = lambda w: re.sub(r'^[“"(\'‘]+|[”"),.!?;:’\'—]+$', '', w.strip())
SR = 24000
m = load_model('mlx-community/Kokoro-82M-bf16')
index = {}
for pk in W:
    items = []
    for w in W[pk]['words']:
        for part in re.split(r'[—–]', w['w']):
            c = clean(part)
            if c and c not in items and re.search(r'[A-Za-z0-9]', c): items.append(c)          # 数字也单独合成，按 spec.json 的 say 读
    for ph in NOTES[pk]:
        c = clean(ph.replace('“', '').replace('”', ''))
        if c and c not in items: items.append(c)
    chunks, idx, t = [np.zeros(int(SR * 0.1), dtype=np.float32)], {}, 0.1
    for it in items:
        txt = SAY.get(it) or SAY.get(it + ',') or SAY.get(it + '.') or it
        if txt.startswith('/'): txt = f'[{it}]({txt})'          # say 里写成 /音标/ 的：同一个英语声音照这个音读（拼音人名、地名）
        elif txt == it: txt = ' '.join(f'[{w}]({SAY[w]})' if SAY.get(w, '').startswith('/') else w for w in it.split())          # 短语里含这样的词（Zhong Yang、Fudan University）
        seg = [np.array(r.audio, dtype=np.float32) for r in m.generate(text=txt.replace('’', "'"), voice='af_heart', speed=0.9, lang_code='a', verbose=False)]
        a = np.concatenate(seg) if seg else np.zeros(1, dtype=np.float32)
        nz = np.where(np.abs(a) > 0.012)[0]
        if len(nz): a = a[max(0, nz[0] - int(SR * 0.04)):nz[-1] + int(SR * 0.08)]          # 去掉合成时前后自带的静音
        idx[it] = [round(t, 3), round(t + len(a) / SR, 3)]
        chunks += [a, np.zeros(int(SR * 0.2), dtype=np.float32)]; t += len(a) / SR + 0.2
    a = np.concatenate(chunks); a = (np.clip(a, -1, 1) * 32767).astype(np.int16)
    with wave.open(TMP + pk + '.wav', 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes(a.tobytes())
    subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '32000', TMP + pk + '.wav', OUT + f'words_{pk}.m4a'], check=True)
    index[pk] = idx; print(pk, len(items), 'items', round(t, 1), 's', os.path.getsize(OUT + f'words_{pk}.m4a') // 1024, 'KB', flush=True)
json.dump(index, open(LD + 'wordaud.json', 'w'), ensure_ascii=False)
