import io

p = 'quran/assets/quran.js'
s = io.open(p, encoding='utf-8').read()

# labels
s = s.replace('gharib: "معاني الغريب", more: "خانات تانية",',
              'gharib: "معاني الغريب", asbab: "أسباب النزول", more: "خانات تانية",', 1)
s = s.replace('gharib: "Difficult words", more: "More",',
              'gharib: "Difficult words", asbab: "Occasion of revelation", more: "More",', 1)
s = s.replace('gharib: "مشکل الفاظ", more: "مزید",',
              'gharib: "مشکل الفاظ", asbab: "نزول کا سبب", more: "مزید",', 1)

# tab creation right after the gharib tab block
anchor = '''      var more = document.createElement("div");
      more.className = "ay-more"; more.hidden = true;'''
add = '''      if (!tabs.querySelector('[data-t="asbab"]')) {
        var ab = addTab(tabs, "asbab");
        ab.addEventListener("click", function () {
          var ayah = ab.closest(".ayah");
          if (ayah) openAsbab(ayah, ayah.querySelector(".ay-panel"), ab);
        });
        tabs.appendChild(ab);
      }
'''
assert anchor in s
s = s.replace(anchor, add + anchor, 1)

marker = '  function openGharib(ayah, panel, btn) {'
fn = '''  /* Occasion of revelation: the report as al-Wahidi recorded it, quoted as it
     stands, with a short plain-Arabic and English line around it. */
  var asbabCache = {};
  function openAsbab(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    var ar = (settings.lang || "ar") !== "en";
    var q = String(ayah.dataset.k).split(":");
    var s = ("00" + (+q[0])).slice(-3);
    panel.innerHTML = '<div class="gh"><h4>' + t("asbab") + " · " + ayah.dataset.k + "</h4>" +
      '<div class="gh-i">' + (ar ? "السبب اللي نزلت فيه الآية، منقول من المصدر المذكور تحت." :
        "Why this verse was revealed, quoted from the source named below.") + "</div>" +
      '<div class="gh-b"><p class="muted">' + t("loading") + "</p></div></div>";
    var body = $(".gh-b", panel);
    function paint(d) {
      var txt = d && d.ayahs && (d.ayahs[q[1]] || d.ayahs[String(+q[1])]);
      if (!txt) {
        body.innerHTML = '<p class="muted">' + (ar ? "مفيش سبب نزول مسجل للآية دي." : "No occasion recorded for this verse.") + "</p>";
        return;
      }
      body.innerHTML = '<div class="gh-x">' + studyBody(txt) + "</div>" +
        '<div class="st-src">' + (ar ? "المصدر: " : "Source: ") + "أسباب نزول القرآن — الواحدي" + "</div>";
    }
    if (asbabCache[s]) { paint(asbabCache[s]); return; }
    fetch("/quran/data/asbab/" + s + ".json")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { asbabCache[s] = d; paint(d); })
      .catch(function () {
        body.innerHTML = '<p class="muted">' + (ar ? "مفيش سبب نزول مسجل للآية دي." : "No occasion recorded for this verse.") + "</p>";
      });
  }
'''
assert marker in s
s = s.replace(marker, fn + marker, 1)
io.open(p, 'w', encoding='utf-8').write(s)
print('js ok', 'openAsbab' in s)
