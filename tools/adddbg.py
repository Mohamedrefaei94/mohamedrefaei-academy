import io
p = 'quran/assets/quran.js'
s = io.open(p, encoding='utf-8').read()
if 'QDBG' not in s:
    s = s.replace('    if (!force && inside && !atEnd) return;',
                  '    if (window.QDBG) console.log("tick", audioEl.currentTime.toFixed(2), "k", k, "end", (endMs/1000).toFixed(2), "inside", inside, "atEnd", atEnd, "left", repeatState.left);\n    if (!force && inside && !atEnd) return;', 1)
    io.open(p, 'w', encoding='utf-8').write(s)
print('dbg', 'QDBG' in s)
