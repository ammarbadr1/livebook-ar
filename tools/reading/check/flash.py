import json, sys
from PIL import Image, ImageStat, ImageChops
meta = json.load(open(sys.argv[1] if len(sys.argv) > 1 else 'cast/meta.json'))          # cast.mjs 输出目录里的 meta.json
by = {}
for m in meta: by.setdefault(m['para'], []).append(m)
crop = (165, 70, 575, 340)          # 720x450 帧里的小剧场一块
for para, ms in by.items():
    prev = None; prevIm = None; jumps = []; diffs = []
    for m in ms:
        im = Image.open(m['fn']).convert('L').crop(crop); v = ImageStat.Stat(im).mean[0]
        if prevIm is not None:
            d = ImageStat.Stat(ImageChops.difference(im, prevIm)).mean[0]; diffs.append((round(d, 2), m['fn'].split('/')[-1], round(m['t'], 2)))
            if abs(v - prev) > 6: jumps.append((m['fn'].split('/')[-1], round(prev, 1), round(v, 1)))
        prev = v; prevIm = im
    # “闪一下”：某一帧和前后两帧都差很多，而前后两帧彼此很像
    flick = []
    ims = [Image.open(m['fn']).convert('L').crop(crop) for m in ms]
    for i in range(1, len(ims) - 1):
        a = ImageStat.Stat(ImageChops.difference(ims[i], ims[i - 1])).mean[0]; b = ImageStat.Stat(ImageChops.difference(ims[i], ims[i + 1])).mean[0]; c = ImageStat.Stat(ImageChops.difference(ims[i - 1], ims[i + 1])).mean[0]
        if a > 3 and b > 3 and c < min(a, b) * 0.4: flick.append((ms[i]['fn'].split('/')[-1], round(a, 1), round(b, 1), round(c, 1)))
    diffs.sort(reverse=True)
    print(para, len(ms), 'frames; brightness jumps:', jumps[:6], '; one-frame flicks:', flick[:6], '; biggest frame diffs:', diffs[:4])
