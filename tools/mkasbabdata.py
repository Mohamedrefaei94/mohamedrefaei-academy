import json, io, glob, os, shutil

os.makedirs('quran/data/asbab', exist_ok=True)
entries = 0
verses = set()
for f in sorted(glob.glob('/tmp/asbab/*.json')):
    try:
        d = json.load(io.open(f, encoding='utf-8'))
    except Exception:
        continue
    a = d.get('ayahs') or {}
    s = d.get('surah')
    if not a:
        continue
    entries += len(a)
    for k in a:
        parts = str(k).replace(' ', '').split('-')
        if len(parts) == 2 and parts[0].isdigit() and parts[1].isdigit():
            for v in range(int(parts[0]), int(parts[1]) + 1):
                verses.add((s, v))
        elif str(k).isdigit():
            verses.add((s, int(k)))
    name = ('00' + str(s))[-3:] + '.json'
    shutil.copy(f, 'quran/data/asbab/' + name)
print('entries', entries, 'verses covered', len(verses), 'files', len(os.listdir('quran/data/asbab')))
