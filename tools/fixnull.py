import io
p = 'quran/assets/quran.js'
s = io.open(p, encoding='utf-8').read()
old = '''    var k = keyAt(audioEl.currentTime);
    if (!k || repeatState.keys.indexOf(k) >= 0) return;'''
new = '''    var k = keyAt(audioEl.currentTime);
    // past the last ayah of the file keyAt has nothing to give: that is the end
    // of the range, so it repeats rather than falling through
    if (k && repeatState.keys.indexOf(k) >= 0) return;'''
assert old in s
s = s.replace(old, new, 1)
io.open(p, 'w', encoding='utf-8').write(s)
print('ok')
