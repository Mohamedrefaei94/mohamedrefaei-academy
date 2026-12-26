/* «اقرأ القرآن» — memorising mode: pick a surah, hide the text, recite it back. */
(function () {
  "use strict";
  var STORE = "quran-iqra";
  var DONE = "quran-iqra-done";
  var chs = [], cur = null, verses = [], state = { surah: 1, from: 1, to: 7, mode: "show" };
  var rec = null, chunks = [], stream = null;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function ar(n) { return String(n).split("").map(function (c) { return "٠١٢٣٤٥٦٧٨٩"[+c] || c; }).join(""); }
  function num(n) { return lang() === "en" ? String(n) : ar(n); }

  var I18N = {
    ar: {
      title: "اقرأ القرآن",
      sub: "اختر السورة، أخفِ النص، ثم سمّع لنفسك. اضغط أي كلمة لإظهارها.",
      pickSurah: "اختر السورة", searchPh: "ابحث باسم السورة أو رقمها",
      from: "من", to: "إلى", show: "اعرض",
      mShow: "إظهار", mWords: "إخفاء الكلمات", mVerses: "إخفاء الآيات",
      rec: "سمّع بصوتك", stop: "إيقاف", done: "تم الحفظ",
      ayah: "آية", loading: "جارٍ التحميل…", loadFail: "تعذّر تحميل السورة. جرّب مرة أخرى.",
      noMatch: "لا توجد سورة بهذا الاسم", saved: "تم تسجيل الحفظ",
      recOn: "جارٍ التسجيل…", recStop: "اسمع تسجيلك وقارنه بالنص",
      recNo: "لم يتم السماح بالوصول للميكروفون", recUnsupported: "التسجيل غير متاح في هذا المتصفح",
      prog: "محفوظ من هذه السورة: {d} من {t}"
    },
    en: {
      title: "Read the Quran",
      sub: "Pick a surah, hide the text, then recite it to yourself. Tap any word to reveal it.",
      pickSurah: "Choose a surah", searchPh: "Search by surah name or number",
      from: "From", to: "To", show: "Show",
      mShow: "Show", mWords: "Hide words", mVerses: "Hide verses",
      rec: "Recite aloud", stop: "Stop", done: "Mark as memorised",
      ayah: "verses", loading: "Loading…", loadFail: "Could not load this surah. Please try again.",
      noMatch: "No surah with that name", saved: "Marked as memorised",
      recOn: "Recording…", recStop: "Listen back and compare with the text",
      recNo: "Microphone access was not allowed", recUnsupported: "Recording is not available in this browser",
      prog: "Memorised: {d} of {t}"
    }
  };
  function qs() { return load("quran-settings", {}); }
  function detectLang() {
    var first = "";
    try {
      if (navigator.languages && navigator.languages.length) first = navigator.languages[0];
      else first = navigator.language || "";
    } catch (e) {}
    return String(first).toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
  }
  function lang() {
    var s = qs();
    if (s.langChosen) return s.lang === "ar" ? "ar" : "en";
    return detectLang();
  }
  function setLang(l) { var s = qs(); s.lang = l; s.langChosen = true; save("quran-settings", s); }
  function t(k) { var d = I18N[lang()]; return (d && d[k]) || I18N.ar[k] || ""; }
  function surahName(c) { return lang() === "en" ? (c.en || c.ar) : c.ar; }

  function toast(msg) {
    var el = $("#iqToast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.hidden = true; }, 2600);
  }

  /* ------------------------------------------------------------ surah picker */
  function renderList(filter) {
    var box = $("#iqItems");
    var q = (filter || "").trim();
    var list = chs.filter(function (c) {
      if (!q) return true;
      return c.ar.indexOf(q) > -1 || c.en.toLowerCase().indexOf(q.toLowerCase()) > -1 ||
        String(c.n) === q || ar(c.n) === q;
    });
    box.innerHTML = list.map(function (c) {
      return '<button type="button" class="rc-item iq-item' + (c.n === state.surah ? " on" : "") +
        '" role="option" data-n="' + c.n + '"><span class="iq-item-n">' + surahName(c) +
        '</span><span class="iq-item-c">' + ar(c.count) + " " + t("ayah") + "</span></button>";
    }).join("") || '<p class="iq-empty">' + t("noMatch") + "</p>";
    $$(".iq-item", box).forEach(function (b) {
      b.addEventListener("click", function () { pickSurah(parseInt(b.getAttribute("data-n"), 10)); });
    });
  }

  function closeList() {
    var p = $("#iqList"), b = $("#iqSurah");
    if (p) p.hidden = true;
    if (b) b.setAttribute("aria-expanded", "false");
  }

  function wirePicker() {
    var btn = $("#iqSurah"), panel = $("#iqList"), search = $("#iqSearch");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) { renderList(""); search.value = ""; search.focus(); }
    });
    search.addEventListener("input", function () { renderList(search.value); });
    document.addEventListener("click", function (e) {
      if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) closeList();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeList(); });
  }

  /* ------------------------------------------------------------ verses */
  function pickSurah(n) {
    var ch = chs.filter(function (c) { return c.n === n; })[0];
    if (!ch) return;
    closeList();
    state.surah = n;
    state.from = 1;
    state.to = ch.count;
    save(STORE, state);
    $("#iqSurahName").textContent = lang() === "en" ? ("Surah " + (ch.en || ch.ar)) : (ch.ar_full || ("سورة " + ch.ar));
    $("#iqFrom").value = 1;
    $("#iqTo").value = ch.count;
    $("#iqFrom").max = ch.count;
    $("#iqTo").max = ch.count;
    $("#iqBody").innerHTML = '<p class="iq-load">' + t("loading") + "</p>";
    fetch("/quran/data/text/" + n + ".json")
      .then(function (r) { if (!r.ok) throw new Error("no"); return r.json(); })
      .then(function (d) {
        verses = d.v || [];
        cur = ch;
        renderVerses();
        updateProgress();
      })
      .catch(function () { $("#iqBody").innerHTML = '<p class="iq-load">' + t("loadFail") + "</p>"; });
  }

  function renderVerses() {
    var from = Math.max(1, parseInt($("#iqFrom").value, 10) || 1);
    var to = Math.min(verses.length, parseInt($("#iqTo").value, 10) || verses.length);
    if (to < from) { var t = from; from = to; to = t; }
    var bism = cur && cur.bismillah ? '<p class="iq-bism">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>' : "";
    var html = verses.slice(from - 1, to).map(function (v) {
      var words = v.w.map(function (w, i) {
        return '<button type="button" class="iw" data-i="' + i + '">' + w + "</button>";
      }).join(" ");
      return '<div class="iv" data-n="' + v.n + '"><span class="ivtext">' + words + "</span>" +
        '<button type="button" class="ivnum" data-n="' + v.n + '" aria-label="الآية ' + ar(v.n) + '">' + ar(v.n) + "</button></div>";
    }).join("");
    $("#iqBody").innerHTML = bism + html;
    $$(".iw").forEach(function (b) { b.addEventListener("click", function () { b.classList.toggle("rv"); }); });
    $$(".ivnum").forEach(function (b) {
      b.addEventListener("click", function () { b.parentNode.classList.toggle("open"); });
    });
    applyMode();
  }

  function applyMode() {
    $$(".iq-m").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-m") === state.mode); });
    var body = $("#iqBody");
    body.classList.toggle("m-words", state.mode === "words");
    body.classList.toggle("m-verses", state.mode === "verses");
  }

  /* ------------------------------------------------------------ recording */
  function wireRec() {
    var btn = $("#iqRec"), stateEl = $("#iqRecState"), audio = $("#iqPlayback");
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      btn.disabled = true;
      stateEl.textContent = t("recUnsupported");
      return;
    }
    btn.addEventListener("click", function () {
      if (rec && rec.state === "recording") { rec.stop(); return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
        stream = s;
        chunks = [];
        rec = new MediaRecorder(s);
        rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = function () {
          var blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
          audio.src = URL.createObjectURL(blob);
          audio.hidden = false;
          btn.classList.remove("rec");
          btn.querySelector("span").textContent = t("rec");
          stateEl.textContent = t("recStop");
          if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
          stream = null;
        };
        rec.start();
        btn.classList.add("rec");
        btn.querySelector("span").textContent = t("stop");
        stateEl.textContent = t("recOn");
      }).catch(function () {
        stateEl.textContent = t("recNo");
      });
    });
  }

  /* ------------------------------------------------------------ progress */
  function updateProgress() {
    var all = load(DONE, {});
    var done = all[state.surah] || [];
    var total = cur ? cur.count : 0;
    $("#iqProg").textContent = t("prog").replace("{d}", num(done.length)).replace("{t}", num(total));
  }

  function wireDone() {
    $("#iqDone").addEventListener("click", function () {
      var from = parseInt($("#iqFrom").value, 10) || 1;
      var to = parseInt($("#iqTo").value, 10) || from;
      var all = load(DONE, {});
      var list = all[state.surah] || [];
      for (var i = from; i <= to; i++) if (list.indexOf(i) < 0) list.push(i);
      list.sort(function (a, b) { return a - b; });
      all[state.surah] = list;
      save(DONE, all);
      updateProgress();
      toast(t("saved"));
    });
  }

  /* ------------------------------------------------------------ language */
  function applyLang() {
    var dict = I18N[lang()];
    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    $$("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (dict[k]) el.setAttribute("placeholder", dict[k]);
    });
    document.documentElement.setAttribute("lang", lang() === "en" ? "en" : "ar");
    document.body.classList.toggle("lang-en", lang() === "en");
    var sel = $("#iqLang");
    if (sel) sel.value = lang();
    var btn = $("#iqRec");
    if (btn && !(rec && rec.state === "recording")) btn.querySelector("span").textContent = t("rec");
    if (cur) $("#iqSurahName").textContent = lang() === "en" ? ("Surah " + (cur.en || cur.ar)) : (cur.ar_full || ("سورة " + cur.ar));
    if (cur) updateProgress();
  }

  function wireLang() {
    var sel = $("#iqLang");
    if (!sel) return;
    sel.addEventListener("change", function () {
      setLang(sel.value);
      applyLang();
      if (cur) renderVerses();
      if (!$("#iqList").hidden) renderList($("#iqSearch").value);
    });
  }

  /* ------------------------------------------------------------ boot */
  function boot() {
    var saved = load(STORE, null);
    if (saved) state = Object.assign(state, saved);
    fetch("/quran/data/chapters.json").then(function (r) { return r.json(); }).then(function (d) {
      chs = d;
      wirePicker();
      wireRec();
      wireDone();
      wireLang();
      applyLang();
      $$(".iq-m").forEach(function (b) {
        b.addEventListener("click", function () {
          state.mode = b.getAttribute("data-m");
          save(STORE, state);
          applyMode();
        });
      });
      $("#iqGo").addEventListener("click", function () { renderVerses(); });
      $("#iqFrom").addEventListener("change", function () { renderVerses(); });
      $("#iqTo").addEventListener("change", function () { renderVerses(); });
      pickSurah(state.surah || 1);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
