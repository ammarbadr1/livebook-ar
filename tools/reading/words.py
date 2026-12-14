"""Reading lesson data, step 1: words with boxes on the book page, Kokoro narration per paragraph, Whisper word times.
usage: words.py <lesson_dir> [--tts] [--align] [--only p1,p3]
<lesson_dir>/spec.json: {"pdf": ..., "audio_out": ".../public/audio/...", "paras": {"p1": [[page, block], ...], ...}, "say": {"2008": "two thousand and eight", "Zhong": "/ʤˈʊŋ/", ...}}
say 的值写成 /音标/（Kokoro 的英语音标）：还是同一个英语声音，只是这个词照这个音读——拼音人名、地名用它（用英语念出中文的音，Zhong 不会念成 Zhang）
--only：只重新合成、对齐这几段（别的段的音频和时间不动）
writes <lesson_dir>/words.json: {pk: {page, words: [{w, b, pg, s, e}], file}}"""
import json, os, re, subprocess, sys, wave, difflib
sys.path.append('/Users/scout911/Library/Python/3.9/lib/python/site-packages')
import numpy as np
L = sys.argv[1].rstrip('/') + '/'
SP = json.load(open(L + 'spec.json'))
OUT = SP['audio_out'] if os.path.isabs(SP['audio_out']) else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', SP['audio_out']); os.makedirs(OUT, exist_ok=True); os.makedirs(L + 'tts', exist_ok=True)
if os.path.exists(L + 'words.json'): W = json.load(open(L + 'words.json'))
else:
    import fitz
    doc = fitz.open(SP['pdf']); W = {}
    for key, parts in SP['paras'].items():
        words = []; main = parts[0][0]
        for part in parts:
            pno, blk = part[0], part[1]; l0, l1 = (part[2], part[3]) if len(part) > 3 else (-1, 10 ** 6)          # 可选：同一块里的第几行到第几行（一整块里有好几段时）
            pg = doc[pno]; sx = 1450 / pg.rect.width; sy = 2048 / pg.rect.height
            ws = [w for w in pg.get_text('words') if w[5] == blk and l0 <= w[6] <= l1]; ws.sort(key=lambda w: (w[6], w[7]))
            words += [{'w': w[4], 'b': [round(w[0] * sx), round(w[1] * sy), round(w[2] * sx), round(w[3] * sy)], 'pg': pno} for w in ws]
        # the page the paragraph mostly sits on carries the overlay
        cnt = {}
        for w in words: cnt[w['pg']] = cnt.get(w['pg'], 0) + 1
        page = max(cnt, key=cnt.get)
        W[key] = {'page': page, 'words': words, 'file': f'{key}.m4a'}
        print(key, page, len(words), ' '.join(x['w'] for x in words)[:100], flush=True)
    json.dump(W, open(L + 'words.json', 'w'), ensure_ascii=False)
SAY = SP.get('say', {})
ONLY = next((a.split('=', 1)[1] if '=' in a else sys.argv[sys.argv.index(a) + 1] for a in sys.argv if a.startswith('--only')), '').split(',') if any(a.startswith('--only') for a in sys.argv) else []
PUN = '.,!?;:”“"'
def say1(t, tts=True):
    """一个词位的读法；say 里写成 /音标/ 的，合成时交给 Kokoro 的 [词](/音标/)（标点留在外面），对齐时还是原词"""
    if t in SAY: v, core, pre, post = SAY[t], t, '', ''
    else:
        core = t.strip(PUN); v = SAY.get(core); pre, post = t[:len(t) - len(t.lstrip(PUN))], t[len(t.rstrip(PUN)):]
        if v is None: return t
    if v.startswith('/'): return pre + (f'[{core}]({v})' if tts else core) + post
    return v
def speech(words, tts=True):
    out = []
    for x in words:
        t = say1(x['w'], tts)
        if x.get('say'): t = x['say']          # 这一个词位单独的读法（比如课文留空的时间：It’s ___ in Chongqing 读成 It's eight p.m.）
        t = t.replace('“', '').replace('”', '').replace('’', "'").replace('—', ' — ')
        out.append(t)
    return re.sub(r'\s+', ' ', ' '.join(out)).strip()
if '--tts' in sys.argv:
    from mlx_audio.tts.generate import generate_audio
    SR = 24000
    for key in [k for k in W if not ONLY or k in ONLY]:
        pre = f'{L}tts/{key}'
        VO = SP.get('voices')
        if not VO:
            generate_audio(text=speech(W[key]['words']), model='mlx-community/Kokoro-82M-bf16', voice='af_heart', speed=0.9, lang_code='a', save=True, file_prefix=pre, audio_format='wav', join_audio=True, verbose=False)
            with wave.open(pre + '.wav') as w: a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
        else:          # 对话：按说话人标签分段，各用各的声音，段间留 0.3 秒
            segs, cur, voice = [], [], 'af_heart'
            WL = W[key]['words']
            for xi, x in enumerate(WL):
                if x['w'] in SP.get('label_pre', []) and xi + 1 < len(WL) and WL[xi + 1]['w'] in VO: continue          # 标签的前半（Dr Lu: 里的 Dr）
                if x['w'] in VO:
                    if cur: segs.append((voice, cur))
                    cur, voice = [], VO[x['w']]
                elif x['w'] in SP.get('silent', []): continue
                else: cur.append(x)
            if cur: segs.append((voice, cur))
            parts = []
            for n, (v, ws) in enumerate(segs):
                generate_audio(text=speech(ws), model='mlx-community/Kokoro-82M-bf16', voice=v, speed=0.9, lang_code='a', save=True, file_prefix=f'{pre}_s{n}', audio_format='wav', join_audio=True, verbose=False)
                with wave.open(f'{pre}_s{n}.wav') as w: parts.append(np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16))
                parts.append(np.zeros(int(SR * 0.3), dtype=np.int16))
            a = np.concatenate(parts[:-1])
        a = np.concatenate([np.zeros(int(SR * 0.25), dtype=np.int16), a, np.zeros(int(SR * 0.4), dtype=np.int16)])
        with wave.open(pre + 'p.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(a.tobytes())
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '64000', pre + 'p.wav', f'{OUT}{key}.m4a'], check=True)
        print('tts', key, round(len(a) / SR, 2), flush=True)
if '--align' in sys.argv:
    import mlx_whisper
    norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower().replace('’', "'"))
    for key in [k for k in W if not ONLY or k in ONLY]:
        with wave.open(f'{L}tts/{key}p.wav') as w:
            sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
        idx = np.arange(0, len(a), sr / 16000.0); a = np.interp(idx, np.arange(len(a)), a).astype(np.float32)
        r = mlx_whisper.transcribe(a, path_or_hf_repo='mlx-community/whisper-large-v3-turbo', word_timestamps=True, language='en')
        hw = [{'w': x['word'].strip(), 's': x['start'], 'e': x['end']} for s in r['segments'] for x in s.get('words', [])]
        page = W[key]['words']; spoken = []
        for i, x in enumerate(page):
            if x['w'] in SP.get('voices', {}) or x['w'] in SP.get('silent', []) or (x['w'] in SP.get('label_pre', []) and i + 1 < len(page) and page[i + 1]['w'] in SP.get('voices', {})): continue          # 说话人标签不朗读
            for t in speech([x], tts=False).split(): spoken.append((i, norm(t)))
        sm = difflib.SequenceMatcher(a=[t for _, t in spoken], b=[norm(h['w']) for h in hw], autojunk=False); hit = {}
        for blk in sm.get_matching_blocks():
            for k in range(blk.size):
                pi = spoken[blk.a + k][0]; h = hw[blk.b + k]
                if pi not in hit: hit[pi] = [h['s'], h['e']]
                else: hit[pi][1] = h['e']
        known = sorted(hit)
        for i, x in enumerate(page):
            if i in hit: x['s'], x['e'] = round(hit[i][0], 3), round(hit[i][1], 3); continue
            lo = max([k for k in known if k < i], default=None); hi = min([k for k in known if k > i], default=None)
            s0 = hit[lo][1] if lo is not None else 0.0; s1 = hit[hi][0] if hi is not None else (hw[-1]['e'] if hw else s0 + 0.4)
            n0 = lo if lo is not None else -1; n1 = hi if hi is not None else len(page)
            f0 = (i - n0) / (n1 - n0); f1 = (i - n0 + 1) / (n1 - n0)
            x['s'], x['e'] = round(s0 + (s1 - s0) * f0, 3), round(s0 + (s1 - s0) * f1, 3)
        print('align', key, len(page), 'matched', len(hit), flush=True)
    json.dump(W, open(L + 'words.json', 'w'), ensure_ascii=False)
print('done')
