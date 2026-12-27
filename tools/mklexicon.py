import json, io, os, collections, unicodedata

D = 'quran/data/surahs'
OUT = 'quran/data/lexicon'
files = sorted(os.listdir(D), key=lambda x: int(x[:-5]))

AR = "\u0627\u0628\u062a\u062b\u062c\u062d\u062e\u062f\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063a\u0641\u0642\u0643\u0644\u0645\u0646\u0647\u0648\u064a"
TASHKEEL = dict.fromkeys(map(ord, "\u064b\u064c\u064d\u064e\u064f\u0650\u0651\u0652\u0653\u0654\u0655\u0670\u06e1\u06e2\u06e5\u06e6\u06e7\u06e8\u06ea\u06eb\u06ec\u06ed\u0670"), None)


def norm(s):
    s = s.translate(TASHKEEL)
    s = s.replace("\u0623", "\u0627").replace("\u0625", "\u0627").replace("\u0622", "\u0627")
    s = s.replace("\u0649", "\u064a").replace("\u0629", "\u0647")
    s = s.replace("\u0624", "\u0648").replace("\u0626", "\u064a")
    return s


count = collections.Counter()
gloss = {}
first = {}
for fn in files:
    d = json.load(io.open(os.path.join(D, fn), encoding='utf-8'))
    for v in d['verses']:
        for w in (v.get('w') or []):
            if not isinstance(w, list) or not w:
                continue
            u = w[0]
            g = w[1] if len(w) > 1 else ''
            count[u] += 1
            if u not in gloss and g:
                gloss[u] = g
                first[u] = v['k']

shards = collections.defaultdict(list)
for u, n in count.items():
    g = gloss.get(u)
    if not g:
        continue
    key = norm(u)[:1]
    bucket = key if key in AR else 'other'
    shards[bucket].append({'w': u, 'g': g, 'n': n, 'f': first.get(u, '')})

os.makedirs(OUT, exist_ok=True)
total = 0
for k, rows in shards.items():
    rows.sort(key=lambda r: (-r['n'], r['w']))
    total += len(rows)
    io.open(os.path.join(OUT, k + '.json'), 'w', encoding='utf-8').write(
        json.dumps(rows, ensure_ascii=False, separators=(',', ':')))
print('shards', len(shards), 'entries', total, 'tokens', sum(count.values()))
print('sizes', {k: len(v) for k, v in sorted(shards.items())})
