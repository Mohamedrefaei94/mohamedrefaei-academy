import io, glob, os

n = 0
for f in glob.glob('quran/**/*.html', recursive=True):
    s = io.open(f, encoding='utf-8').read()
    if '<audio id="player" preload="none">' in s:
        s = s.replace('<audio id="player" preload="none">', '<audio id="player" preload="auto" playsinline>')
        io.open(f, 'w', encoding='utf-8').write(s)
        n += 1
print('pages patched', n)
