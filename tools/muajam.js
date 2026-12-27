(function () {
  var AR = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  var st = { lang: "ar" };
  try { var s = JSON.parse(localStorage.getItem("quran-settings") || "{}"); if (s && s.lang) st.lang = s.lang; } catch (e) {}
  var L = st.lang === "ar" ? "ar" : (st.lang === "ur" ? "ur" : "en");
  function num(n) { n = String(n); return L === "ar" ? n.replace(/[0-9]/g, function (c) { return AR[+c]; }) : n; }
  var T = {
    ar: { title: "معجم ألفاظ القرآن", sub: "كل كلمة في المصحف بمعناها بالإنجليزي، وبحث سريع.", search: "اكتب كلمة عربية أو معناها بالإنجليزي", more: "اعرض أكتر", all: "الكل", found: "نتيجة", times: "مرة", first: "أول مرة", none: "مفيش كلمة بالبحث ده.", loading: "بيحمّل…" },
    en: { title: "Quran word lexicon", sub: "Every word in the mushaf with its English meaning, with quick search.", search: "Type an Arabic word or its English meaning", more: "Show more", all: "All", found: "results", times: "times", first: "first", none: "No word matches this search.", loading: "Loading…" },
    ur: { title: "قرآنی الفاظ کا معجم", sub: "مصحف کا ہر لفظ انگریزی معنی کے ساتھ، تیز تلاش۔", search: "عربی لفظ یا انگریزی معنی لکھیں", more: "مزید دکھائیں", all: "سب", found: "نتائج", times: "بار", first: "پہلی بار", none: "اس تلاش سے کوئی لفظ نہیں ملا۔", loading: "لوڈ ہو رہا ہے…" }
  };
  var t = T[L] || T.ar;
  var ARL = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي".split("");
  var TASH = /[\u064b-\u0652\u0670\u06e1-\u06ed]/g;
  function norm(x) {
    return String(x).replace(TASH, "").replace(/\u0623|\u0625|\u0622/g, "\u0627").replace(/\u0649/g, "\u064a").replace(/\u0629/g, "\u0647").replace(/\u0624/g, "\u0648").replace(/\u0626/g, "\u064a").toLowerCase();
  }
  function tr() {
    document.querySelectorAll("[data-k]").forEach(function (el) { var k = el.getAttribute("data-k"); if (t[k]) el.textContent = t[k]; });
    document.querySelectorAll("[data-k-ph]").forEach(function (el) { var k = el.getAttribute("data-k-ph"); if (t[k]) el.setAttribute("placeholder", t[k]); });
    document.documentElement.lang = L === "en" ? "en" : L;
    document.documentElement.dir = "rtl";
    var main = document.querySelector("main");
    if (main) main.dir = L === "en" ? "ltr" : "rtl";
  }
  var cache = {}, rows = [], shown = 0, PAGE = 60, all = null;
  function fetchShard(k) {
    if (cache[k]) return Promise.resolve(cache[k]);
    return fetch("/quran/data/lexicon/" + encodeURIComponent(k) + ".json")
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (d) { cache[k] = d; return d; });
  }
  function fetchAll() {
    if (all) return Promise.resolve(all);
    return Promise.all(ARL.concat(["other"]).map(fetchShard)).then(function (parts) {
      all = [];
      parts.forEach(function (p) { all = all.concat(p); });
      return all;
    });
  }
  function verseHref(k) {
    var a = String(k).split(":");
    return "/quran/surah/" + a[0] + "/#a" + a[0] + "-" + a[1];
  }
  function render() {
    var list = document.getElementById("list"), stat = document.getElementById("stat"), more = document.getElementById("more");
    list.innerHTML = "";
    if (!rows.length) { list.innerHTML = '<p class="mempty">' + t.none + "</p>"; stat.textContent = ""; more.hidden = true; return; }
    stat.textContent = num(rows.length) + " " + t.found;
    var slice = rows.slice(0, shown);
    var html = slice.map(function (r) {
      return '<a class="mrow" href="' + verseHref(r.f) + '"><span class="mw" dir="rtl">' + r.w + '</span>' +
        '<span class="mg">' + r.g + '</span><span class="mn">' + num(r.n) + " " + t.times + "</span></a>";
    }).join("");
    list.innerHTML = html;
    more.hidden = rows.length <= shown;
  }
  function setRows(r) { rows = r; shown = PAGE; render(); }
  function showLetter(k) {
    document.querySelectorAll(".mletter").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-l") === k); });
    if (k === "*") { document.getElementById("stat").textContent = t.loading; fetchAll().then(function (d) { setRows(d.slice()); }); return; }
    document.getElementById("stat").textContent = t.loading;
    fetchShard(k).then(function (d) { setRows(d.slice()); });
  }
  document.addEventListener("DOMContentLoaded", function () {
    tr();
    var lsel = document.getElementById("qlang");
    if (lsel) { lsel.value = L; lsel.addEventListener("change", function () { location.reload(); }); }
    var box = document.getElementById("letters");
    var mk = function (k, label) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "mletter"; b.setAttribute("data-l", k); b.textContent = label;
      b.addEventListener("click", function () { document.getElementById("q").value = ""; showLetter(k); });
      return b;
    };
    box.appendChild(mk("*", t.all));
    ARL.forEach(function (ch) { box.appendChild(mk(ch, ch)); });
    var q = document.getElementById("q"), timer = null;
    q.addEventListener("input", function () {
      var v = q.value.trim();
      clearTimeout(timer);
      if (!v) { showLetter("*"); return; }
      timer = setTimeout(function () {
        document.getElementById("stat").textContent = t.loading;
        fetchAll().then(function (d) {
          var nv = norm(v);
          var hits = d.filter(function (r) { return norm(r.w).indexOf(nv) >= 0 || String(r.g).toLowerCase().indexOf(v.toLowerCase()) >= 0; });
          hits.sort(function (a, b) { return b.n - a.n; });
          setRows(hits.slice(0, 400));
        });
      }, 220);
    });
    document.getElementById("more").addEventListener("click", function () { shown += PAGE; render(); });
    showLetter(ARL[0]);
  });
})();
