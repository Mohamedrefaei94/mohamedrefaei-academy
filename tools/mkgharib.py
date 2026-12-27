import io, shutil, os

# 1) data
os.makedirs('quran/data/gharib', exist_ok=True)
n = 0
for f in sorted(os.listdir('/tmp/gharib')):
    if f.endswith('.json'):
        shutil.copy('/tmp/gharib/' + f, 'quran/data/gharib/' + f)
        n += 1
print('copied', n)

# 2) js
p = 'quran/assets/quran.js'
s = io.open(p, encoding='utf-8').read()

# i18n labels
s = s.replace('tadabbur: "تدبر الآية", study: "النحو والبلاغة", more: "خانات تانية",',
              'tadabbur: "تدبر الآية", study: "النحو والبلاغة", gharib: "معاني الغريب", more: "خانات تانية",', 1)
s = s.replace('tadabbur: "Tadabbur", study: "Grammar & rhetoric", more: "More",',
              'tadabbur: "Tadabbur", study: "Grammar & rhetoric", gharib: "Difficult words", more: "More",', 1)
s = s.replace('tadabbur: "تدبرِ آیت", study: "نحو و بلاغت", more: "مزید",',
              'tadabbur: "تدبرِ آیت", study: "نحو و بلاغت", gharib: "مشکل الفاظ", more: "مزید",', 1)

# create the gharib tab next to study
anchor = '''      var more = document.createElement("div");
      more.className = "ay-more"; more.hidden = true;'''
add = '''      if (!tabs.querySelector('[data-t="gharib"]')) {
        var gh = addTab(tabs, "gharib");
        gh.addEventListener("click", function () {
          var ayah = gh.closest(".ayah");
          if (ayah) openGharib(ayah, ayah.querySelector(".ay-panel"), gh);
        });
        tabs.appendChild(gh);
      }
'''
assert anchor in s
s = s.replace(anchor, add + anchor, 1)

# the panel itself, placed before openStudy
marker = '  function openStudy(ayah, panel, btn) {'
fn = '''  /* Difficult words: the verse's rare words with their meaning, quoted from
     al-Muyassar fi Gharib al-Quran (King Fahd Complex). The English line for
     each word is the site's own word-by-word gloss, so nothing is invented. */
  var gharibCache = {};
  function stripDiac(x) {
    return String(x).replace(/[\\u064b-\\u0652\\u0670\\u06e1-\\u06ed]/g, "")
      .replace(/[\\u0623\\u0625\\u0622]/g, "\\u0627").replace(/\\u0649/g, "\\u064a");
  }
  function openGharib(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    var ar = (settings.lang || "ar") !== "en";
    var q = String(ayah.dataset.k).split(":");
    var s = ("00" + (+q[0])).slice(-3);
    panel.innerHTML = '<div class="gh"><h4>' + t("gharib") + " · " + ayah.dataset.k + "</h4>" +
      '<div class="gh-i">' + (ar ? "معاني الكلمات الغريبة في هذه الآية، منقولة من المصدر المذكور تحت." :
        "The difficult words of this verse, quoted from the source named below.") + "</div>" +
      '<div class="gh-b"><p class="muted">' + t("loading") + "</p></div></div>";
    var body = $(".gh-b", panel);
    function paint(d) {
      var txt = d && d.ayahs && d.ayahs[q[1]];
      if (!txt) {
        body.innerHTML = '<p class="muted">' + (ar ? "مفيش معاني غريب مسجلة للآية دي." : "No entry for this verse.") + "</p>";
        return;
      }
      var html = '<div class="gh-x">' + studyBody(txt) + "</div>";
      // English gloss per quoted word, from the verse's own word-by-word data
      var words = [];
      var re = /\\uFD3F([^\\uFD3E]+)\\uFD3E/g, m;
      while ((m = re.exec(txt))) words.push(stripDiac(m[1]).trim());
      loadSurah().then(function (sd) {
        var v = null;
        for (var i = 0; i < sd.verses.length; i++) if (sd.verses[i].k === ayah.dataset.k) { v = sd.verses[i]; break; }
        var map = {};
        if (v && v.w) v.w.forEach(function (w) { if (w && w[0]) map[stripDiac(w[0]).trim()] = w[1] || ""; });
        var rows = [];
        words.forEach(function (w) {
          var g = map[w];
          if (!g) {
            var k2 = Object.keys(map).filter(function (k) { return k.indexOf(w) >= 0 || w.indexOf(k) >= 0; })[0];
            if (k2) g = map[k2];
          }
          if (g && rows.indexOf(w) < 0) rows.push(w);
          if (g && rows.indexOf(w) >= 0) map["#" + w] = g;
        });
        if (rows.length) {
          html += '<div class="gh-en"><div class="gh-t">' + (ar ? "وبالإنجليزي (من كلمة بكلمة)" : "In English (word by word)") + "</div>" +
            rows.map(function (w) { return '<div class="gh-r"><span class="gh-w">' + w + "</span><span class=\\"gh-g\\">" + map["#" + w] + "</span></div>"; }).join("") + "</div>";
        }
        html += '<div class="st-src">' + (ar ? "المصدر: " : "Source: ") + "الميسر في غريب القرآن — مجمع الملك فهد لطباعة المصحف الشريف" + "</div>";
        body.innerHTML = html;
      });
    }
    if (gharibCache[s]) { paint(gharibCache[s]); return; }
    fetch("/quran/data/gharib/" + s + ".json")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { gharibCache[s] = d; paint(d); })
      .catch(function () {
        body.innerHTML = '<p class="muted">' + (ar ? "تعذّر تحميل معاني الغريب." : "Could not load the word meanings.") + "</p>";
      });
  }
'''
assert marker in s
s = s.replace(marker, fn + marker, 1)
io.open(p, 'w', encoding='utf-8').write(s)
print('js patched', 'openGharib' in s)

# 3) css
c = 'quran/assets/quran.css'
t = io.open(c, encoding='utf-8').read()
css = '''.gh h4{margin:0 0 6px;font-size:14px;color:var(--teal)}
.gh-i{font-size:12.5px;color:var(--ink2);margin-bottom:8px;line-height:1.6}
.gh-x{font-size:15px;line-height:2;color:var(--ink)}
.gh-x p{margin:0 0 8px}
.gh-en{margin-top:10px;border-top:1px dashed var(--line);padding-top:8px}
.gh-t{font-size:12px;font-weight:800;color:var(--ink2);margin-bottom:5px}
.gh-r{display:flex;justify-content:space-between;gap:10px;font-size:13px;padding:3px 0;border-bottom:1px solid var(--soft)}
.gh-w{font-family:"KFGQPC HAFS","Amiri",serif;color:var(--teal)}
.gh-g{color:var(--ink2)}
'''
t = t.replace('.ay-more{display:flex;', css + '.ay-more{display:flex;', 1)
io.open(c, 'w', encoding='utf-8').write(t)
print('css patched')
