(function () {
  var AR = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  var st = { lang: "ar" };
  try { var s = JSON.parse(localStorage.getItem("quran-settings") || "{}"); if (s && s.lang) st.lang = s.lang; } catch (e) {}
  var L = st.lang === "ar" ? "ar" : (st.lang === "ur" ? "ur" : "en");
  function num(n) { n = String(n); return L === "ar" ? n.replace(/[0-9]/g, function (c) { return AR[+c]; }) : n; }
  var T = {
    ar: { title: "خطة ختمة", sub: "حدد المدة، والموقع يقسّم الورد اليومي ويتابعه.", period: "المدة", custom: "مخصص", daysN: "عدد الأيام", start: "ابدأ الخطة", today: "ورد اليوم", doneToday: "تم اليوم", done: "خلّصت", reset: "ابدأ من جديد", all: "الخطة كاملة", pages: "صفحات", from: "من", to: "إلى", juz: "الجزء", day: "اليوم", of: "من", left: "باقي", finished: "خلصت الخطة، تقبّل الله.", err: "اكتب عدد أيام بين ٣ و٦٠٠.", confirmReset: "تبدأ من جديد وتشيل تقدمك؟" },
    en: { title: "Khatma plan", sub: "Pick a period and the site splits a daily portion and tracks it.", period: "Period", custom: "Custom", daysN: "Number of days", start: "Start the plan", today: "Today's portion", doneToday: "Mark today done", done: "Done", reset: "Start over", all: "Full plan", pages: "pages", from: "from", to: "to", juz: "Juz", day: "Day", of: "of", left: "left", finished: "The plan is complete. May it be accepted.", err: "Enter a number of days between 3 and 600.", confirmReset: "Start over and clear your progress?" },
    ur: { title: "ختمہ کا منصوبہ", sub: "مدت منتخب کریں، باقی تقسیم خود ہو جائے گی۔", period: "مدت", custom: "اپنی مرضی", daysN: "دنوں کی تعداد", start: "منصوبہ شروع کریں", today: "آج کا حصہ", doneToday: "آج مکمل", done: "مکمل", reset: "دوبارہ شروع", all: "پورا منصوبہ", pages: "صفحات", from: "سے", to: "تک", juz: "پارہ", day: "دن", of: "میں سے", left: "باقی", finished: "منصوبہ مکمل ہو گیا۔", err: "٣ سے ٦٠٠ کے درمیان دن لکھیں۔", confirmReset: "دوبارہ شروع کریں اور پیش رفت مٹا دیں؟" }
  };
  var t = T[L] || T.ar;
  function tr() {
    document.querySelectorAll("[data-k]").forEach(function (el) {
      var k = el.getAttribute("data-k");
      if (t[k]) el.textContent = t[k];
    });
    document.documentElement.lang = L === "en" ? "en" : L;
    document.documentElement.dir = "rtl";
    var main = document.querySelector("main");
    if (main) main.dir = L === "en" ? "ltr" : "rtl";
  }
  var pages = null, chapters = null, plan = null, state = null;
  var KEY = "quran-khatma";
  function load() { try { state = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { state = null; } }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function dayIndex() {
    if (!state) return 0;
    var a = new Date(state.start + "T00:00:00"), b = new Date(todayStr() + "T00:00:00");
    var n = Math.floor((b - a) / 86400000);
    return Math.max(0, Math.min(state.days - 1, n));
  }
  function build(days) {
    var total = 604, base = Math.floor(total / days), rem = total % days, out = [], p = 1;
    for (var i = 0; i < days; i++) { var n = base + (i < rem ? 1 : 0); out.push([p, p + n - 1]); p += n; }
    return out;
  }
  function surahName(n) {
    if (!chapters) return num(n);
    var c = chapters[n - 1];
    if (!c) return num(n);
    return L === "en" ? (c.en || c.ar) : c.ar;
  }
  function verseLabel(k) {
    var a = k.split(":");
    return surahName(+a[0]) + " " + num(a[1]);
  }
  function render() {
    var setup = document.getElementById("setup"), sec = document.getElementById("plan");
    if (!state) { setup.hidden = false; sec.hidden = true; return; }
    setup.hidden = true; sec.hidden = false;
    var i = dayIndex(), range = plan[i];
    document.getElementById("tPages").textContent = t.pages + " " + num(range[0]) + "–" + num(range[1]);
    var f = pages[String(range[0])], e = pages[String(range[1])];
    document.getElementById("tRange").textContent = t.from + " " + verseLabel(f.f) + " — " + t.to + " " + verseLabel(e.t);
    document.getElementById("tJuz").textContent = t.juz + " " + num(f.j) + (f.j !== e.j ? " – " + num(e.j) : "");
    var done = state.done.length;
    document.getElementById("fill").style.width = Math.round(done / state.days * 100) + "%";
    document.getElementById("stat").textContent = t.day + " " + num(i + 1) + " " + t.of + " " + num(state.days) + " · " + t.done + " " + num(done) + " · " + t.left + " " + num(state.days - done);
    var btn = document.getElementById("doneBtn");
    btn.disabled = state.done.indexOf(i) >= 0;
    btn.textContent = state.done.indexOf(i) >= 0 ? t.done : t.doneToday;
    var ol = document.getElementById("list");
    ol.innerHTML = "";
    plan.forEach(function (r, idx) {
      var li = document.createElement("li");
      li.className = (state.done.indexOf(idx) >= 0 ? "done " : "") + (idx === i ? "today" : "");
      li.textContent = num(idx + 1) + ". " + t.pages + " " + num(r[0]) + "–" + num(r[1]) + " · " + verseLabel(pages[String(r[0])].f);
      ol.appendChild(li);
    });
    if (done >= state.days) document.getElementById("stat").textContent = t.finished;
  }
  function go(days) {
    if (!days || days < 3 || days > 600) { alert(t.err); return; }
    state = { start: todayStr(), days: days, done: [] };
    plan = build(days); save(); render();
  }
  document.addEventListener("DOMContentLoaded", function () {
    tr(); load();
    var lsel = document.getElementById("qlang");
    if (lsel) {
      lsel.value = L;
      lsel.addEventListener("change", function () { location.reload(); });
    }
    Promise.all([
      fetch("/quran/data/mushaf/index.json").then(function (r) { return r.json(); }),
      fetch("/quran/data/chapters.json").then(function (r) { return r.json(); })
    ]).then(function (res) {
      pages = res[0].pages; chapters = res[1];
      if (state) { plan = build(state.days); render(); }
      document.getElementById("days").addEventListener("click", function (e) {
        var b = e.target.closest(".kchip");
        if (!b) return;
        document.querySelectorAll(".kchip").forEach(function (c) { c.classList.remove("on"); });
        b.classList.add("on");
        var d = +b.getAttribute("data-d");
        document.getElementById("customRow").hidden = d !== 0;
        if (d) go(d);
      });
      document.getElementById("start").addEventListener("click", function () {
        go(+document.getElementById("customDays").value.replace(/[^0-9]/g, ""));
      });
      document.getElementById("doneBtn").addEventListener("click", function () {
        var i = dayIndex();
        if (state.done.indexOf(i) < 0) { state.done.push(i); save(); render(); }
      });
      document.getElementById("resetBtn").addEventListener("click", function () {
        if (confirm(t.confirmReset)) { localStorage.removeItem(KEY); state = null; render(); }
      });
    });
  });
})();
