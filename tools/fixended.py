import io
p = 'quran/assets/quran.js'
s = io.open(p, encoding='utf-8').read()

s = s.replace('''  function repTick() {
    if (!repeatState || !audioEl) { stopRepTimer(); return; }
    if (audioEl.paused || !audioEl.duration) return;''',
'''  function repTick(force) {
    if (!repeatState || !audioEl) { stopRepTimer(); return; }
    if (!force && (audioEl.paused || !audioEl.duration)) return;''', 1)

# end of the file: repeat instead of moving on to the next surah
old = '''    audioEl.addEventListener("ended", function () {
      segEnd = 0;'''
new = '''    audioEl.addEventListener("ended", function () {
      segEnd = 0;
      if (repeatState) { repTick(true); return; }'''
assert old in s
s = s.replace(old, new, 1)

# the surah-to-surah jump also repeats instead of advancing
s = s.replace('    if (repeatState) { repTick(); return; }', '    if (repeatState) { repTick(true); return; }', 1)
io.open(p, 'w', encoding='utf-8').write(s)
print('ok')
