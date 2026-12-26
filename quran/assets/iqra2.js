/* «اقرأ وسمّع» — stage 1: a mushaf page to recite from.
   Same 604 pages and the same rosette digits as the reader, dark by default,
   with the top strip (surah · page/juz/hizb) and the bottom bar (session,
   words counter, mic, page arrows, hide, pen). The microphone itself comes in
   stage 2; the button is here so the shape is final. */
(function () {
  "use strict";
  var TOTAL_WORDS = 77430;
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var st = Object.assign({ page: 1, night: true, hide: false, lang: "ar", session: 0, words: 0 },
    LS.get("quran-iqra", {}));
  var idx = null, chs = {}, cur = null;
  var T = {
    ar: { surah: "السورة", page: "صفحة", juz: "جزء", hizb: "حزب", words: "كلمة", mark: "علامة مرجعية", search: "بحث", settings: "إعدادات", prev: "الصفحة السابقة", next: "الصفحة التالية", hide: "إخفاء النص", show: "إظهار النص", pen: "تحديد", mic: "سمّع", book: "المصحف", session: "الجلسة" },
    en: { surah: "Surah", page: "Page", juz: "Juz", hizb: "Hizb", words: "words", mark: "Bookmark", search: "Search", settings: "Settings", prev: "Previous page", next: "Next page", hide: "Hide the text", show: "Show the text", pen: "Select", mic: "Recite", book: "Mushaf", session: "Session" },
    ur: { surah: "سورت", page: "صفحہ", juz: "پارہ", hizb: "حزب", words: "کلمے", mark: "بک مارک", search: "تلاش", settings: "ترتیبات", prev: "پچھلا صفحہ", next: "اگلا صفحہ", hide: "متن چھپائیں", show: "متن دکھائیں", pen: "انتخاب", mic: "تلاوت", book: "مصحف", session: "نشست" }
  };
  function t(k) { return (T[st.lang] || T.ar)[k] || T.ar[k]; }
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function arNum(n) { return String(n).split("").map(function (d) { return AR[+d] || d; }).join(""); }
  function $(s) { return document.querySelector(s); }

  function url(p) { return "/quran/data/mushaf/" + (st.lang === "ur" ? "m2" : "m1") + "/" + p + ".json"; }

  function render(d) {
    cur = d;
    var body = $("#iqpPage");
    var html = d.l.map(function (line) {
      if (line.k === "band") {
        return '<div class="iqp-band"><span>' + (line.ar || "") + "</span></div>";
      }
      if (line.k === "basmala") {
        return '<div class="iqp-line iqp-basmala">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>';
      }
      var parts = line.w.map(function (w) {
        if (w.n) return '<span class="iqn" data-k="' + w.k + '">' + arNum(w.n) + "</span>";
        return '<span class="iqw" data-k="' + w.k + '">' + w.t + "</span>";
      }).join(" ");
      return '<div class="iqp-line">' + parts + "</div>";
    }).join("");
    body.innerHTML = html;
    $("#iqpPageNo").textContent = arNum(d.p);
    var meta = idx && idx.pages ? idx.pages[String(d.p)] : null;
    var surahs = meta && meta.s ? meta.s : [];
    var names = surahs.map(function (n) {
      var c = chs[n] || {};
      return st.lang === "en" ? (c.en || c.ar || "") : st.lang === "ur" ? (c.ur || c.ar || "") : (c.ar || "");
    }).filter(Boolean);
    $("#iqpSurah").textContent = names.join(" · ") || "";
    $("#iqpMeta").textContent = t("page") + " " + arNum(d.p) + " · " + t("juz") + " " + arNum(d.j) + " · " + t("hizb") + " " + arNum(d.h);
    body.classList.toggle("hidden-text", !!st.hide);
    fit();
    document.body.classList.toggle("night", !!st.night);
    var total = 0;
    d.l.forEach(function (line) { if (line.w) line.w.forEach(function (w) { if (!w.n) total++; }); });
    var pw = $("#iqpPageWords");
    if (pw) pw.textContent = arNum(total);
  }

  /* A mushaf line is one line: shrink the type until the widest line fits the
     screen instead of letting it wrap into a paragraph. */
  function fit() {
    var box = $("#iqpPage");
    if (!box) return;
    var lines = box.querySelectorAll(".iqp-line");
    if (!lines.length) return;
    var avail = box.clientWidth - 24;
    var base = 26, ratio = 1;
    lines.forEach(function (l) { l.style.fontSize = base + "px"; });
    lines.forEach(function (l) {
      var w = l.scrollWidth;
      if (w > 0) ratio = Math.min(ratio, avail / w);
    });
    // never shrink below a readable size: past that the page scrolls instead
    var fs = Math.max(17, Math.min(base, base * ratio * 0.99));
    lines.forEach(function (l) { l.style.fontSize = fs.toFixed(2) + "px"; });
  }

  function go(p, push) {
    p = Math.max(1, Math.min(604, p));
    st.page = p;
    LS.set("quran-iqra", st);
    if (push !== false) { try { history.pushState({ p: p }, "", "?p=" + p); } catch (e) {} }
    fetch(url(p)).then(function (r) { return r.json(); }).then(render);
  }

  function label() {
    var map = [["#iqpPrev", "prev"], ["#iqpNext", "next"], ["#iqpHide", st.hide ? "show" : "hide"],
      ["#iqpMic", "mic"], ["#iqpMark", "mark"], ["#iqpSearch", "search"], ["#iqpSet", "settings"], ["#iqpPen", "pen"]];
    map.forEach(function (m) { var el = $(m[0]); if (el) el.setAttribute("aria-label", t(m[1])); });
    $("#iqpTotal").textContent = arNum(TOTAL_WORDS);
    $("#iqpCount").textContent = arNum(st.words || 0);
    var stat = $("#iqpStat");
    if (stat) stat.setAttribute("title", t("words"));
    $("#iqpSessLabel").textContent = t("session");
    if (cur) render(cur);
  }

  function boot() {
    var qs = new URLSearchParams(location.search);
    if (qs.get("p")) st.page = parseInt(qs.get("p"), 10) || 1;
    var s = LS.get("quran-settings", {});
    st.lang = s.lang || st.lang;
    document.documentElement.setAttribute("lang", st.lang === "en" ? "en" : st.lang);
    document.documentElement.setAttribute("dir", "rtl");
    document.body.classList.toggle("night", !!st.night);
    document.body.classList.toggle("lang-en", st.lang === "en");
    document.body.classList.toggle("lang-ur", st.lang === "ur");

    Promise.all([
      fetch("/quran/data/mushaf/index.json").then(function (r) { return r.json(); }),
      fetch("/quran/data/chapters.json").then(function (r) { return r.json(); })
    ]).then(function (res) {
      idx = res[0];
      (res[1] || []).forEach(function (c) { chs[c.n] = c; });
      label();
      go(st.page, false);
    });

    $("#iqpPrev").addEventListener("click", function () { go(st.page - 1); });
    $("#iqpNext").addEventListener("click", function () { go(st.page + 1); });
    $("#iqpHide").addEventListener("click", function () {
      st.hide = !st.hide;
      LS.set("quran-iqra", st);
      $("#iqpPage").classList.toggle("hidden-text", st.hide);
      label();
    });
    $("#iqpMic").addEventListener("click", function () {
      // stage 2 wires the microphone; for now the button only reports it is ready
      document.body.classList.toggle("listening");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(st.page + 1);
      if (e.key === "ArrowRight") go(st.page - 1);
    });
    window.addEventListener("resize", fit);
    window.addEventListener("popstate", function () {
      var p = new URLSearchParams(location.search).get("p");
      if (p) go(parseInt(p, 10), false);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
