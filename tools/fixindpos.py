import io
c = 'quran/assets/quran.css'
t = io.open(c, encoding='utf-8').read()
old = '.rep-ind{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:80;'
new = ('.rep-ind{position:fixed;top:auto;bottom:76px;left:50%;transform:translateX(-50%);z-index:60;'
       'max-width:calc(100% - 24px);text-align:center;white-space:nowrap;')
assert old in t
t = t.replace(old, new, 1)
io.open(c, 'w', encoding='utf-8').write(t)
print('ok')
