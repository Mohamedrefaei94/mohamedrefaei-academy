import io

# JS: the indicator lives inside the recitation bar, under the Repeat button
p = 'quran/assets/quran.js'
s = io.open(p, encoding='utf-8').read()
old = '''    var el = document.getElementById("repInd");
    if (!el) { el = document.createElement("div"); el.id = "repInd"; el.className = "rep-ind"; document.body.appendChild(el); }
    return el;'''
new = '''    var el = document.getElementById("repInd");
    if (!el) {
      el = document.createElement("div");
      el.id = "repInd"; el.className = "rep-ind";
      var host = document.getElementById("rrange") || document.querySelector(".rcbar");
      (host ? host.parentNode : document.body).appendChild(el);
    }
    return el;'''
assert old in s
s = s.replace(old, new, 1)
io.open(p, 'w', encoding='utf-8').write(s)
print('js ok')

# CSS: static, centred, inside the bar
c = 'quran/assets/quran.css'
t = io.open(c, encoding='utf-8').read()
i = t.index('.rep-ind{')
j = t.index('}', i) + 1
new_rule = ('.rep-ind{position:static;display:block;width:fit-content;max-width:calc(100% - 20px);margin:8px auto 0;'
            'padding:6px 14px;border-radius:999px;background:var(--gold);color:#092b24;font-weight:800;font-size:13.5px;'
            'text-align:center;white-space:nowrap;z-index:auto}')
t = t[:i] + new_rule + t[j:]
io.open(c, 'w', encoding='utf-8').write(t)
print('css ok')
