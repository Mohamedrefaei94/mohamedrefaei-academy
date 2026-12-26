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
        '" role="option" data-n="' + c.n + '"><span class="iq-item-n">' + c.ar +
        '</span><span class="iq-item-c">' + ar(c.count) + " آية</span></button>";
    }).join("") || '<p class="iq-empty">لا توجد سورة بهذا الاسم</p>';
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
    $("#iqSurahName").textContent = ch.ar_full || ("سورة " + ch.ar);
    $("#iqFrom").value = 1;
    $("#iqTo").value = ch.count;
    $("#iqFrom").max = ch.count;
    $("#iqTo").max = ch.count;
    $("#iqBody").innerHTML = '<p class="iq-load">جارٍ التحميل…</p>';
    fetch("/quran/data/text/" + n + ".json")
      .then(function (r) { if (!r.ok) throw new Error("no"); return r.json(); })
      .then(function (d) {
        verses = d.v || [];
        cur = ch;
        renderVerses();
        updateProgress();
      })
      .catch(function () { $("#iqBody").innerHTML = '<p class="iq-load">تعذّر تحميل السورة. جرّب مرة أخرى.</p>'; });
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
      stateEl.textContent = "التسجيل غير متاح في هذا المتصفح";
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
          btn.querySelector("span").textContent = "سمّع بصوتك";
          stateEl.textContent = "اسمع تسجيلك وقارنه بالنص";
          if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
          stream = null;
        };
        rec.start();
        btn.classList.add("rec");
        btn.querySelector("span").textContent = "إيقاف";
        stateEl.textContent = "جارٍ التسجيل…";
      }).catch(function () {
        stateEl.textContent = "لم يتم السماح بالوصول للميكروفون";
      });
    });
  }

  /* ------------------------------------------------------------ progress */
  function updateProgress() {
    var all = load(DONE, {});
    var done = all[state.surah] || [];
    var total = cur ? cur.count : 0;
    $("#iqProg").textContent = "محفوظ من هذه السورة: " + ar(done.length) + " من " + ar(total);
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
      toast("تم تسجيل الحفظ");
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
