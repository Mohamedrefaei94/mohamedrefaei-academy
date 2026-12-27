import io
c = 'quran/assets/quran.css'
t = io.open(c, encoding='utf-8').read()
t = t.replace('.gh-x{font-size:15px;line-height:2;color:var(--ink)}',
              '.gh-x{font-family:"Amiri Quran","Amiri","KFGQPC HAFS",serif;font-size:15px;line-height:2.1;color:var(--ink);direction:rtl}')
t = t.replace('.gh-i{font-size:12.5px;', '.gh-i{font-size:12.5px;unicode-bidi:plaintext;')
t = t.replace('.gh-en{margin-top:10px;', '.gh-en{margin-top:10px;direction:ltr;text-align:left;')
t = t.replace('.gh-t{font-size:12px;', '.gh-t{font-size:12px;unicode-bidi:plaintext;')
io.open(c, 'w', encoding='utf-8').write(t)
print('css ok')
