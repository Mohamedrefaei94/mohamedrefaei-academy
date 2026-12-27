import io

# CSS: the boxes are text boxes now, so style any input inside the panel
c = 'quran/assets/quran.css'
t = io.open(c, encoding='utf-8').read()
old = '.rep-panel input[type=number]{width:74px;padding:8px 10px;border:1px solid var(--line);border-radius:10px;font:16px Arial,Helvetica,sans-serif;background:var(--paper);color:var(--ink)}'
new = ('.rep-panel input{width:78px;height:40px;padding:8px 10px;border:1.5px solid var(--line);border-radius:10px;'
       'font:700 16px Arial,Helvetica,sans-serif;background:var(--paper);color:var(--teal);text-align:center;'
       'appearance:none;-webkit-appearance:none}\n'
       '.rep-panel input:focus{outline:none;border-color:var(--gold)}')
assert old in t
t = t.replace(old, new, 1)
io.open(c, 'w', encoding='utf-8').write(t)
print('css ok')

# JS: the range chip must not repeat the From/to labels of the boxes below it
p = 'quran/assets/quran.js'
s = io.open(p, encoding='utf-8').read()
s = s.replace('chip("range", ar ? "من … إلى …" : "From … to …", repCfg.mode)',
              'chip("range", ar ? "نطاق الآيات" : "Verse range", repCfg.mode)', 1)
assert 'Verse range' in s
# keep the boxes inside the surah's ayah count
s = s.replace('document.getElementById("rpFrom").addEventListener("change", function () { localizeInput(this); repCfg.from = parseNum(this) || 1; });',
              'document.getElementById("rpFrom").addEventListener("change", function () { localizeInput(this); repCfg.from = Math.min(Math.max(1, parseNum(this) || 1), ayahCount()); });', 1)
s = s.replace('document.getElementById("rpTo").addEventListener("change", function () { localizeInput(this); repCfg.to = parseNum(this) || 1; });',
              'document.getElementById("rpTo").addEventListener("change", function () { localizeInput(this); repCfg.to = Math.min(Math.max(repCfg.from || 1, parseNum(this) || 1), ayahCount()); });', 1)
io.open(p, 'w', encoding='utf-8').write(s)
print('js ok')
