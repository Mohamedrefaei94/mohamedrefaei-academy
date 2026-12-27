import io
p = 'quran/assets/quran.js'
s = io.open(p, encoding='utf-8').read()
old = 'document.getElementById("rpCancel").addEventListener("click", function () { p.hidden = true; b.classList.remove("on"); document.body.classList.remove("rep-open"); });'
new = ('document.getElementById("rpCancel").addEventListener("click", function () {\n'
       '      p.hidden = true; b.classList.remove("on"); document.body.classList.remove("rep-open");\n'
       '      if (repeatState) { repeatState = null; hideRepInd(); }\n'
       '    });')
assert old in s
s = s.replace(old, new, 1)
io.open(p, 'w', encoding='utf-8').write(s)
print('ok')
