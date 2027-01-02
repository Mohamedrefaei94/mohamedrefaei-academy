/* مصحف صفحة بصفحة — 604 صفحة بترتيب المصحف، تقليب بالسحب، علاماتي، فهرس. */
(function () {
  "use strict";
  var DATA = "/quran/data/mushaf/m1/";
  var IDX = "/quran/data/mushaf/index.json";
  var CH = "/quran/data/chapters.json";
  var MARKS = "mushaf-marks";
  var PREFS = "mushaf-prefs";

  var index = null, chapters = [], page = 1, cur = null, sel = null;
  var prefs = load(PREFS, { night: false, size: 0 });
  var marks = load(MARKS, []);
  var SIZES = [1, 1.12, 1.26, 1.45];
  var JUZ_AR = ["الجزء الأول","الجزء الثاني","الجزء الثالث","الجزء الرابع","الجزء الخامس","الجزء السادس","الجزء السابع","الجزء الثامن","الجزء التاسع","الجزء العاشر","الجزء الحادي عشر","الجزء الثاني عشر","الجزء الثالث عشر","الجزء الرابع عشر","الجزء الخامس عشر","الجزء السادس عشر","الجزء السابع عشر","الجزء الثامن عشر","الجزء التاسع عشر","الجزء العشرون","الجزء الحادي والعشرون","الجزء الثاني والعشرون","الجزء الثالث والعشرون","الجزء الرابع والعشرون","الجزء الخامس والعشرون","الجزء السادس والعشرون","الجزء السابع والعشرون","الجزء الثامن والعشرون","الجزء التاسع والعشرون","الجزء الثلاثون"];
  // first page of each juz / hizb in the Madinah mushaf (verified against the page files:
  // every one of these pages contains that juz/hizb opening verse)
  var JUZ_PAGES = [1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
  var HIZB_PAGES = [1,11,22,32,42,51,62,72,82,92,102,112,121,132,142,151,162,173,182,192,201,212,222,231,242,252,262,272,282,292,302,312,322,332,342,352,362,371,382,392,402,413,422,431,442,451,462,472,482,491,502,513,522,531,542,553,562,572,582,591];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function arNum(n) { return String(n).split("").map(function (c) { return "٠١٢٣٤٥٦٧٨٩"[+c] || c; }).join(""); }
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg; el.hidden = false;
    clearTimeout(el._t); el._t = setTimeout(function () { el.hidden = true; }, 2200);
  }
  function surahName(n) {
    var c = chapters.filter(function (x) { return x.n === n; })[0];
    return c ? c.ar : "";
  }

  /* ------------------------------------------------------------ prefs */
  function applyPrefs() {
    document.documentElement.setAttribute("data-theme", prefs.night ? "dark" : "light");
    var nb = $("#nightBtn");
    if (nb) nb.innerHTML = prefs.night
      ? '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/></svg>'
      : '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>';
    document.body.classList.toggle("big", prefs.size > 0);
    fit();
  }

  /* ------------------------------------------------------------ render */
  function render(d, dir) {
    cur = d;
    page = d.p;
    var p = $("#page");
    p.className = "page" + (dir === 1 ? " turn-next" : dir === -1 ? " turn-prev" : "");
    var lines = d.l.map(function (line, i) {
      if (line.k === "band") return '<div class="msh-band"><b>سورة ' + (line.ar || "") + "</b></div>";
      if (line.k === "basmala") return '<div class="msh-line msh-basmala">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>';
      var html = line.w.map(function (tok) {
        if (tok.n) return '<span class="msh-pnum" data-k="' + tok.k + '">' + arNum(tok.n) + "</span>";
        return '<span class="mw" data-k="' + (tok.k || "") + '">' + tok.t + "</span>";
      }).join(" ");
      return '<div class="msh-line' + (i === d.l.length - 1 ? " last" : "") + '">' + html + "</div>";
    }).join("");
    var meta = index.pages[String(d.p)] || {};
    var sn = (meta.s && meta.s[0]) || 1;
    p.innerHTML =
      '<div class="msh-head"><span class="r">' + (JUZ_AR[(d.j || 1) - 1] || "") + " · حزب " + arNum(d.h || 1) + "</span>" +
      '<span class="l">سورة ' + surahName(sn) + "</span></div>" +
      '<div class="body">' + lines + "</div>" +
      '<div class="msh-foot">' + arNum(d.p) + "</div>";
    $("#arrowPrev").disabled = d.p <= 1;
    $("#arrowNext").disabled = d.p >= (index.total || 604);
    $("#pageLabel").textContent = arNum(d.p) + " / " + arNum(index.total || 604);
    var ts = $("#topSurah"); if (ts) ts.textContent = "سورة " + surahName(sn);
    sel = null;
    $("#abar").hidden = true;
    document.body.classList.remove("selecting");
    // Printed-mushaf rules: a full page spreads its 15 lines over the frame; a
    // short page keeps natural line height with the rest of the page left empty,
    // and page 1 (al-Fatiha) sits inside its ornamental frame, centred.
    var bodyEl = $(".body");
    if (bodyEl) {
      bodyEl.classList.toggle("short", d.l.length < 12);
      bodyEl.classList.toggle("fatiha", d.p === 1);
    }
    fit();
    // the mushaf font may land after the first measure; re-fit once it does
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fit(); });
    try { history.replaceState(null, "", "#p" + d.p); } catch (e) {}
  }

  function fit() {
    var body = $(".body");
    if (!body || !body.firstChild) return;
    document.body.classList.toggle("big", prefs.size > 0);
    var cs = getComputedStyle(body);
    var availW = body.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    var availH = body.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0);
    if (availW <= 0 || availH <= 0) return;
    // measure, scale, measure again: converges on the size where the longest
    // line exactly fills the width of the page
    var fs = 40;
    body.style.setProperty("--msh-fs", fs + "px");
    for (var it = 0; it < 5; it++) {
      var maxW = 0;
      for (var i = 0; i < body.children.length; i++) {
        var w = body.children[i].scrollWidth;
        if (w > maxW) maxW = w;
      }
      if (!maxW) break;
      var next = fs * (availW / maxW) * 0.995;
      if (Math.abs(next - fs) < 0.15) { fs = next; break; }
      fs = next;
      body.style.setProperty("--msh-fs", fs + "px");
    }
    var n = body.children.length || 1;
    var fsV = availH / (n * 1.9);
    if (fsV > 0) fs = Math.min(fs, fsV);
    if (prefs.size) fs = Math.min(fs * SIZES[prefs.size], 44);
    body.style.setProperty("--msh-fs", fs.toFixed(2) + "px");
  }

  function go(n, dir) {
    n = Math.max(1, Math.min(index.total || 604, n));
    if (n === page && cur) return;
    return fetch(DATA + n + ".json").then(function (r) { return r.json(); }).then(function (d) {
      render(d, dir === undefined ? (n > page ? 1 : -1) : dir);
      $("#stage").scrollTop = 0;
    });
  }

  /* ------------------------------------------------------------ swipe */
  var suppressClick = false;
  function wireSwipe() {
    var stage = $("#stage"), wrap = $("#pagewrap");
    var startX = 0, startY = 0, dx = 0, dy = 0, dragging = false, moved = false, axis = null;
    var THRESH = 55;   // px the finger has to travel sideways to turn the page
    var LOCK = 10;     // px before the gesture decides: sideways or vertical scroll
    function isArrow(el) { return !!(el && el.closest && el.closest(".arrow")); }
    function onDown(x, y) {
      if (dragging) return;
      dragging = true; moved = false; axis = null; dx = 0; dy = 0;
      startX = x; startY = y;
      wrap.style.transition = "none";
      stage.classList.add("dragging");
    }
    function onMove(x, y) {
      if (!dragging) return;
      dx = x - startX; dy = y - startY;
      if (!axis) {
        if (Math.abs(dx) > LOCK && Math.abs(dx) > Math.abs(dy) * 1.1) axis = "h";
        else if (Math.abs(dy) > LOCK && Math.abs(dy) >= Math.abs(dx)) axis = "v";
      }
      if (axis === "h") { moved = true; wrap.style.transform = "translateX(" + (dx * 0.55) + "px)"; }
    }
    function onEnd() {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove("dragging");
      wrap.style.transition = "transform .2s ease-out";
      wrap.style.transform = "";
      if (axis === "h" && Math.abs(dx) >= THRESH) go(dx < 0 ? page + 1 : page - 1);
      if (moved) { suppressClick = true; setTimeout(function () { suppressClick = false; }, 400); }
      axis = null; dx = 0; dy = 0;
    }

    if (window.PointerEvent) {
      // one path covers finger, pen and mouse drag
      stage.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        if (isArrow(e.target)) return;
        onDown(e.clientX, e.clientY);
        try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      });
      stage.addEventListener("pointermove", function (e) { onMove(e.clientX, e.clientY); });
      stage.addEventListener("pointerup", onEnd);
      stage.addEventListener("pointercancel", onEnd);
    } else {
      // fallback for browsers without pointer events
      stage.addEventListener("touchstart", function (e) {
        if (isArrow(e.target) || e.touches.length !== 1) return;
        onDown(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      stage.addEventListener("touchmove", function (e) {
        if (e.touches.length !== 1) return;
        onMove(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      stage.addEventListener("touchend", onEnd, { passive: true });
      stage.addEventListener("touchcancel", onEnd, { passive: true });
      var mouseDown = false;
      stage.addEventListener("mousedown", function (e) {
        if (e.button !== 0 || isArrow(e.target)) return;
        mouseDown = true; onDown(e.clientX, e.clientY);
      });
      window.addEventListener("mousemove", function (e) { if (mouseDown) onMove(e.clientX, e.clientY); });
      window.addEventListener("mouseup", function () { if (mouseDown) { mouseDown = false; onEnd(); } });
    }
  }

  /* ------------------------------------------------------------ ayah selection + marks */
  function verseKeyOf(el) { return el.getAttribute("data-k") || ""; }

  function selectVerse(k) {
    $$(".sel").forEach(function (x) { x.classList.remove("sel"); });
    if (!k) { sel = null; $("#abar").hidden = true; document.body.classList.remove("selecting"); return; }
    sel = k;
    $$('[data-k="' + k + '"]').forEach(function (x) { x.classList.add("sel"); });
    $("#abar").hidden = false;
    document.body.classList.add("selecting");
  }

  function addMark() {
    if (!sel) return;
    if (marks.some(function (m) { return m.k === sel; })) { toast("الآية معلّمة بالفعل"); return; }
    var parts = sel.split(":");
    marks.unshift({ k: sel, p: page, s: parseInt(parts[0], 10), a: parseInt(parts[1], 10), at: Date.now() });
    save(MARKS, marks);
    paintMarkCount();
    if (!$("#sheetMarks").hidden) renderMarks();
    toast("اتحفظت العلامة");
    selectVerse(null);
  }

  function paintMarkCount() {
    $("#markCount").textContent = arNum(marks.length);
    $("#markCount").hidden = marks.length === 0;
  }

  function renderMarks() {
    var box = $("#marksList");
    $("#marksTitle").textContent = "علاماتي (" + arNum(marks.length) + ")";
    if (!marks.length) {
      box.innerHTML = '<p class="empty">مفيش علامات لسه. اضغط على أي آية وعلّمها.</p>';
      return;
    }
    box.innerHTML = marks.map(function (m, i) {
      return '<div class="row" data-i="' + i + '"><span class="n">' + arNum(m.a) + "</span>" +
        '<span class="t"><b>سورة ' + surahName(m.s) + "</b><em>آية " + arNum(m.a) + " · صفحة " + arNum(m.p) + "</em></span>" +
        '<button class="del" data-del="' + i + '" aria-label="امسح">🗑</button></div>';
    }).join("");
    $$(".row", box).forEach(function (r) {
      r.addEventListener("click", function (e) {
        if (e.target.closest(".del")) return;
        var m = marks[parseInt(r.getAttribute("data-i"), 10)];
        closeSheets();
        go(m.p).then(function () { selectVerse(m.k); });
      });
    });
    $$(".del", box).forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        marks.splice(parseInt(b.getAttribute("data-del"), 10), 1);
        save(MARKS, marks);
        paintMarkCount();
        renderMarks();
        toast("اتمسحت العلامة");
      });
    });
  }

  /* ------------------------------------------------------------ index sheet */
  function renderIndex(tab) {
    var box = $("#idxList");
    var html = "";
    if (tab === "surah") {
      html = chapters.map(function (c) {
        var p = (index.surahs[String(c.n)] || {}).p || 1;
        return '<div class="row" data-p="' + p + '"><span class="n">' + arNum(c.n) + "</span>" +
          '<span class="t"><b>سورة ' + c.ar + "</b><em>" + c.en + " · " + arNum(c.count) + " آية</em></span></div>";
      }).join("");
    } else if (tab === "juz") {
      html = JUZ_PAGES.map(function (p, i) {
        return '<div class="row" data-p="' + p + '"><span class="n">' + arNum(i + 1) + "</span>" +
          '<span class="t"><b>' + (JUZ_AR[i] || ("الجزء " + arNum(i + 1))) + "</b><em>صفحة " + arNum(p) + "</em></span></div>";
      }).join("");
    } else {
      html = HIZB_PAGES.map(function (p, i) {
        return '<div class="row" data-p="' + p + '"><span class="n">' + arNum(i + 1) + "</span>" +
          '<span class="t"><b>الحزب ' + arNum(i + 1) + "</b><em>صفحة " + arNum(p) + "</em></span></div>";
      }).join("");
    }
    box.innerHTML = html;
    $$(".row", box).forEach(function (r) {
      r.addEventListener("click", function () { closeSheets(); go(parseInt(r.getAttribute("data-p"), 10)); });
    });
  }

  function openSheet(id) {
    $$(".sheet").forEach(function (s) { s.hidden = true; });
    $("#" + id).hidden = false;
    if (id === "sheetMarks") renderMarks();
    if (id === "sheetIndex") renderIndex("surah");
  }
  function closeSheets() { $$(".sheet").forEach(function (s) { s.hidden = true; }); }

  /* ------------------------------------------------------------ boot */
  function boot() {
    Promise.all([
      fetch(IDX).then(function (r) { return r.json(); }),
      fetch(CH).then(function (r) { return r.json(); })
    ]).then(function (res) {
      index = res[0]; chapters = res[1];
      paintMarkCount();
      applyPrefs();
      var h = location.hash || "";
      var start = parseInt(h.replace("#p", ""), 10) || 1;
      go(start, 0).then(function () {
        if (h === "#index") openSheet("sheetIndex");
        if (h === "#marks") openSheet("sheetMarks");
      });
    });

    $("#arrowNext").addEventListener("click", function () { go(page + 1); });
    $("#arrowPrev").addEventListener("click", function () { go(page - 1); });
    $("#nightBtn").addEventListener("click", function () {
      prefs.night = !prefs.night; save(PREFS, prefs); applyPrefs();
    });
    $("#sizeBtn").addEventListener("click", function () {
      prefs.size = (prefs.size + 1) % SIZES.length; save(PREFS, prefs); applyPrefs();
      toast("حجم الخط: " + ["عادي", "كبير", "أكبر", "كبير جدًا"][prefs.size]);
    });
    $("#idxBtn").addEventListener("click", function () { openSheet("sheetIndex"); });
    $("#marksBtn").addEventListener("click", function () { openSheet("sheetMarks"); });
    $$(".sheet .x").forEach(function (b) { b.addEventListener("click", closeSheets); });
    $$(".sheet").forEach(function (s) {
      s.addEventListener("click", function (e) { if (e.target === s) closeSheets(); });
    });
    $$(".tabs button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".tabs button").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        renderIndex(b.getAttribute("data-tab"));
      });
    });
    $("#jumpGo").addEventListener("click", function () {
      var n = parseInt($("#jumpInput").value, 10);
      if (n >= 1 && n <= 604) { closeSheets(); go(n); }
    });
    $("#abar").addEventListener("click", function (e) {
      if (e.target.closest("[data-act=mark]")) addMark();
      if (e.target.closest("[data-act=cancel]")) selectVerse(null);
    });
    $("#stage").addEventListener("click", function (e) {
      if (suppressClick) return;
      var w = e.target.closest("[data-k]");
      if (w) { selectVerse(w.getAttribute("data-k")); return; }
      if (!e.target.closest(".arrow")) selectVerse(null);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(page + 1);
      if (e.key === "ArrowRight") go(page - 1);
    });
    window.addEventListener("resize", fit);
    wireSwipe();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
