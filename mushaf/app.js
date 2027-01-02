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
    var stage = $("#stage"), startX = 0, startY = 0, dx = 0, dragging = false, moved = false;
    var wrap = $("#pagewrap");
    // pointer drag (mouse, pen and touch all come through pointer events)
    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".arrow") || e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true; moved = false; dx = 0; startX = e.clientX; startY = e.clientY;
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      wrap.style.transition = "none";
    });
    stage.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        moved = true;
        wrap.style.transform = "translateX(" + (dx * 0.55) + "px)";
      }
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      wrap.style.transition = "transform .2s ease-out";
      wrap.style.transform = "";
      if (moved && Math.abs(dx) > 55) { go(dx < 0 ? page + 1 : page - 1); suppressClick = true; setTimeout(function () { suppressClick = false; }, 350); }
      else if (moved) { suppressClick = true; setTimeout(function () { suppressClick = false; }, 350); }
    }
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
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
      var byJuz = {};
      Object.keys(index.pages).forEach(function (p) {
        var j = index.pages[p].j;
        if (!byJuz[j]) byJuz[j] = parseInt(p, 10);
        else byJuz[j] = Math.min(byJuz[j], parseInt(p, 10));
      });
      html = Object.keys(byJuz).sort(function (a, b) { return a - b; }).map(function (j) {
        return '<div class="row" data-p="' + byJuz[j] + '"><span class="n">' + arNum(j) + "</span>" +
          '<span class="t"><b>' + (JUZ_AR[j - 1] || ("الجزء " + arNum(j))) + "</b><em>صفحة " + arNum(byJuz[j]) + "</em></span></div>";
      }).join("");
    } else {
      var byH = {};
      Object.keys(index.pages).forEach(function (p) {
        var h = index.pages[p].h;
        if (!byH[h]) byH[h] = parseInt(p, 10);
        else byH[h] = Math.min(byH[h], parseInt(p, 10));
      });
      html = Object.keys(byH).sort(function (a, b) { return a - b; }).map(function (h) {
        return '<div class="row" data-p="' + byH[h] + '"><span class="n">' + arNum(h) + "</span>" +
          '<span class="t"><b>الحزب ' + arNum(h) + "</b><em>صفحة " + arNum(byH[h]) + "</em></span></div>";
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
