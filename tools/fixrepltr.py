import io
c = 'quran/assets/quran.css'
t = io.open(c, encoding='utf-8').read()
add = ('body.lang-en .rep-panel,body.lang-en .rep-panel .rp-row{direction:ltr}\n'
       'body.lang-en .rep-panel .rp-l{unicode-bidi:plaintext}\n')
if 'body.lang-en .rep-panel' not in t:
    t = t.replace('.rep-panel input{width:78px;', add + '.rep-panel input{width:78px;', 1)
    io.open(c, 'w', encoding='utf-8').write(t)
print('css ok')
