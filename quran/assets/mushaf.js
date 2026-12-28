/* Quran mushaf reader — Imam Mohamed Refaei
   One page of the 604-page mushaf fills the screen. Text: the QPC Hafs mushaf
   (IndoPak pages in Urdu mode). Recitations: the same archive as the surah
   pages, played ayah by ayah from the surah file. */
(function () {
  "use strict";

  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var settings = Object.assign({
    night: false, tajweed: false, lang: "en", langChosen: false, reciter: 123, size: 0, sizeLevel: 0
  }, LS.get("quran-settings", {}));
  function save() { LS.set("quran-settings", settings); }

  function detectLang() {
    var first = "";
    try {
      if (navigator.languages && navigator.languages.length) first = navigator.languages[0];
      else first = navigator.language || "";
    } catch (e) {}
    return String(first).toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
  }
  if (!settings.langChosen) settings.lang = detectLang();

  var SZ_LV = [1, 1.16, 1.38, 1.62];
  var SZ_NAME = { ar: ["عادي", "كبير", "أكبر", "كبار السن"], en: ["Normal", "Large", "Larger", "Seniors"], ur: ["عام", "بڑا", "بڑا تر", "بزرگوں کے لیے"] };
  function sizeName() { var a = SZ_NAME[settings.lang] || SZ_NAME.en; return a[settings.sizeLevel || 0] || a[0]; }
  var T = {
    ar: { play: "تشغيل", stop: "إيقاف", page: "الصفحة", surah: "السورة من هنا", range: "نطاق التلاوة",
          tajweed: "التجويد", night: "ليلي", day: "نهاري", exit: "خروج", reciter: "القارئ",
          juz: "الجزء", hizb: "الحزب", pageNo: "صفحة", loading: "…", noAudio: "التلاوة غير متاحة لهذا القارئ" },
    en: { play: "Play", stop: "Stop", page: "Page", surah: "Surah from here", range: "Recitation range",
          tajweed: "Tajweed", night: "Night", day: "Day", exit: "Exit", reciter: "Reciter",
          juz: "Juz", hizb: "Hizb", pageNo: "Page", loading: "…", noAudio: "No recitation for this reciter" },
    ur: { play: "چلائیں", stop: "روکیں", page: "صفحہ", surah: "یہاں سے سورت", range: "تلاوت کی حد",
          tajweed: "تجوید", night: "رات", day: "دن", exit: "باہر", reciter: "قاری",
          juz: "پارہ", hizb: "حزب", pageNo: "صفحہ", loading: "…", noAudio: "اس قاری کی تلاوت دستیاب نہیں" }
  };
  function t(k) { return (T[settings.lang] || T.en)[k] || T.en[k] || k; }
  var AR_NUM = "٠١٢٣٤٥٦٧٨٩";
  var ROSETTE = "";   // the KFGQPC digits already draw as mushaf rosettes
  var JUZ_AR = ["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن","التاسع","العاشر",
    "الحادي عشر","الثاني عشر","الثالث عشر","الرابع عشر","الخامس عشر","السادس عشر","السابع عشر","الثامن عشر","التاسع عشر","العشرون",
    "الحادي والعشرون","الثاني والعشرون","الثالث والعشرون","الرابع والعشرون","الخامس والعشرون","السادس والعشرون","السابع والعشرون","الثامن والعشرون","التاسع والعشرون","الثلاثون"];
  function arNum(n) { return String(n).split("").map(function (d) { return AR_NUM[+d] || d; }).join(""); }
  /* the page numbers follow the interface language, like every other number */
  function num(n) { return settings.lang === "ar" ? arNum(n) : String(n); }

  var el = {};
  var index = null;          // page index
  var reciters = [];         // reciter list
  var page = 1;
  var cur = null;            // current page data
  var MARKS_KEY = "quran-marks", LAST_KEY = "quran-last";
  var marks = LS.get(MARKS_KEY, []);
  var lastStop = LS.get(LAST_KEY, null);
  var COLORS = ["#c0392b", "#2f6fd0", "#2e8b57", "#c9a227", "#7d4bc4"];
  function saveMarks() { LS.set(MARKS_KEY, marks); }
  function pageOf(key) {
    if (!index || !index.pages) return null;
    var sn = +String(key).split(":")[0];
    for (var p in index.pages) {
      var pg = index.pages[p];
      if (pg.s && pg.s.indexOf(sn) >= 0) {
        var f = pg.f.split(":"), t = pg.t.split(":");
        var a = +String(key).split(":")[1];
        if (+f[0] === sn && +t[0] === sn && a >= +f[1] && a <= +t[1]) return +p;
      }
    }
    return index.surahs && index.surahs[sn] ? index.surahs[sn].p : null;
  }
  var audioCache = {};       // surah -> {reciterId: {url, v}}
  var player = new Audio();
  player.preload = "auto";   // ready before the tap, so the gesture is not wasted
  /* One file per surah, so an ayah begins with a seek. Seeking before the file
     is ready, or cutting hard between ayat, is heard as a click: wait for the
     metadata, then fade in. */
  var fadeTimer = null;
  function nowMs() { return (window.performance && performance.now) ? performance.now() : Date.now(); }
  function fadeTo(target, ms, done) {
    clearInterval(fadeTimer);
    var from = player.volume, t0 = nowMs();
    fadeTimer = setInterval(function () {
      var k = Math.min(1, (nowMs() - t0) / ms);
      player.volume = Math.max(0, Math.min(1, from + (target - from) * k));
      if (k >= 1) { clearInterval(fadeTimer); if (done) done(); }
    }, 12);
  }
  var startedAt = 0;
  function seekThenPlay(at) {
    clearInterval(fadeTimer);
    player.muted = false;
    player.volume = 0;
    function fail(e) { console.error("quran audio:", (e && e.name) || e); }
    // The tap is the gesture the browser needs, so play() runs right here,
    // synchronously. Volume stays at 0 until the ayah is in place, so nothing
    // from the wrong position is ever heard, and the play promise is never
    // paused afterwards (that used to cancel the real playback).
    var pr = player.play();
    if (pr && pr.catch) pr.catch(fail);
    function fadeIn() { startedAt = nowMs(); fadeTo(1, 70); }
    function position() {
      if (at == null || Math.abs(player.currentTime - at) < 0.3) { fadeIn(); return; }
      player.addEventListener("seeked", function once() {
        player.removeEventListener("seeked", once);
        fadeIn();
      }, { once: true });
      try { player.currentTime = at; } catch (e) { fadeIn(); }
    }
    if (player.readyState >= 1) position();
    else player.addEventListener("loadedmetadata", function once() {
      player.removeEventListener("loadedmetadata", once);
      position();
    }, { once: true });
  }
  player.preload = "none";
  var play = { on: false, queue: [], i: 0, key: null, range: "page", surah: 0 };

  function $(s) { return document.querySelector(s); }
  function url(p) { return "/quran/data/mushaf/" + (settings.lang === "ur" ? "m2" : "m1") + "/" + p + ".json"; }

  function applySettings() {
    document.documentElement.setAttribute("data-theme", settings.night ? "dark" : "light");
    document.body.classList.toggle("tajweed", !!settings.tajweed);
    document.body.classList.toggle("msh-ip", settings.lang === "ur");
    document.documentElement.lang = settings.lang === "ar" ? "ar" : settings.lang === "ur" ? "ur" : "en";
    document.documentElement.dir = "ltr";
    if (el.night) {
      el.night.classList.toggle("on", !!settings.night);
      el.night.querySelector(".lb").textContent = settings.night ? t("day") : t("night");
      el.night.setAttribute("aria-pressed", settings.night ? "true" : "false");
    }
    if (el.tj) {
      el.tj.classList.toggle("on", !!settings.tajweed);
      el.tj.setAttribute("aria-pressed", settings.tajweed ? "true" : "false");
    }
    if (el.rec) el.rec.value = String(settings.reciter);
    if (el.rangeSel) {
      el.rangeSel.options[0].textContent = t("page");
      el.rangeSel.options[1].textContent = t("surah");
      el.rangeSel.value = play.range;
    }
    if (el.tj) el.tj.querySelector(".lb").textContent = t("tajweed");
    if (el.size) {
      el.size.classList.toggle("on", (settings.sizeLevel || 0) > 0);
      el.size.querySelector(".lb").textContent = sizeName();
    }
    if (el.exit) el.exit.querySelector(".lb").textContent = t("exit");
    if (el.play && !play.on) el.play.querySelector(".lb").textContent = t("play");
    document.title = t("pageNo") + " " + page + " — " + "Quran";
  }

  /* The KFGQPC Hafs face is self-hosted with the site. Wait for it (never more
     than a moment) before the first page is measured, and keep the reader on it:
     if the browser has not got it, ask for it by name from the same file. */
  function fontReady() {
    var done = false;
    var p = new Promise(function (resolve) {
      function finish() { if (!done) { done = true; resolve(); } }
      setTimeout(finish, 1200);
      try {
        if (!document.fonts || !document.fonts.load) { finish(); return; }
        document.fonts.load('16px "KFGQPC HAFS"').then(finish).catch(finish);
      } catch (e) { finish(); }
    });
    return p.then(function () {
      try {
        if (document.fonts && document.fonts.check && !document.fonts.check('16px "KFGQPC HAFS"')) {
          var ff = new FontFace("KFGQPC HAFS", 'url("/quran/fonts/KFGQPC-Hafs-V30.ttf") format("truetype")');
          ff.load().then(function (f) { document.fonts.add(f); fit(); }).catch(function () {});
        }
      } catch (e) {}
    });
  }

  /* ---- the printed page's own font, one file per page ---- */
  var fontSeen = {};
  function pageFont(p) {
    var name = "QPC2-" + p;
    if (!fontSeen[p]) {
      fontSeen[p] = true;
      try {
        var f = new FontFace(name, 'url("/quran/fonts/qpc2/p' + p + '.woff2") format("woff2")');
        document.fonts.add(f);
        f.load().then(function () { fit(); }).catch(function () {});
      } catch (e) {}
    }
    return '"' + name + '","KFGQPC HAFS",serif';
  }
  function preloadFont(p) {
    if (p >= 1 && p <= 604) pageFont(p);
  }

  /* --------------------------------------------------------------- render */
  function render(d) {
    cur = d;
    var body = el.body;
    body.innerHTML = "";
    /* the page is drawn with the mushaf's own glyphs: every word is the printed
       ligature, so the spaces between words are the printed spaces and no line
       is ever stretched. Tajweed colouring needs the letters, so that mode
       falls back to the typeset text. */
    var glyph = !settings.tajweed && d.l.some(function (l) { return l.q && l.q.length; });
    body.style.fontFamily = glyph ? pageFont(d.p) : '"KFGQPC HAFS","Amiri",serif';
    body.classList.toggle("glyph", glyph);
    var frag = document.createDocumentFragment();
    d.l.forEach(function (line, i) {
      if (line.k === "band") {
        var band = document.createElement("div");
        band.className = "msh-band";
        band.innerHTML = "<b>" + "سورة " + (line.ar || "") + "</b>";
        frag.appendChild(band);
        return;
      }
      if (line.k === "basmala") {
        var b = document.createElement("div");
        b.className = "msh-line msh-basmala";
        b.textContent = "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَـٰنِ ٱلرَّحِيمِ";
        frag.appendChild(b);
        return;
      }
      var ln = document.createElement("div");
      ln.className = "msh-line" + (i === d.l.length - 1 ? " last" : "");
      if (glyph && line.q) {
        /* one span per printed word, so the line can be spread to the frame
           exactly as the printed page spreads it */
        line.q.forEach(function (run) {
          run[1].split(" ").forEach(function (word) {
            if (!word) return;
            var sp = document.createElement("span");
            sp.className = "mw";
            sp.setAttribute("data-k", run[0] || "");
            sp.textContent = word;
            ln.appendChild(sp);
          });
        });
      } else {
        ln.innerHTML = line.w.map(function (tok) {
          if (tok.n) return '<span class="msh-pnum" data-k="' + tok.k + '">' + ROSETTE + num(tok.n) + "</span>";
          return '<span class="mw" data-k="' + (tok.k || "") + '">' + tok.t + "</span>";
        }).join(" ");
      }
      frag.appendChild(ln);
    });
    body.appendChild(frag);
    el.juz.textContent = d.j ? (settings.lang === "ar" ? "الجزء " + (JUZ_AR[d.j - 1] || arNum(d.j)) : t("juz") + " " + num(d.j)) : "";
    var sn = firstSurah();
    var meta = index && index.surahs && index.surahs[sn];
    el.surah.textContent = meta ? (meta.ar || "") : "";
    el.pageno.textContent = ROSETTE + num(d.p);
    el.prev.disabled = d.p <= 1;
    el.next.disabled = d.p >= (index ? index.total : 604);
    fit();
    document.fonts.ready.then(fit);
    preloadFont(d.p + 1);
    preloadFont(d.p - 1);
    markPlaying();
    drawRibbons();
    document.title = t("pageNo") + " " + num(d.p) + " — Quran";
  }

  // The page fills the frame: the type is as large as the longest line allows,
  // then the lines are spread evenly from the top rule to the bottom one.
  /* widest printed line of any page at 100px: the size that every page uses */
  var WREF = 2140;

  function fit() {
    var frame = el.frame, body = el.body;
    if (!body.firstChild) return;
    var box = frameArea();
    var availH = box.h;
    var availW = box.w;
    body.style.setProperty("--msh-fs", "100px");
    var ratio = 1;
    for (var i = 0; i < body.children.length; i++) {
      var w = body.children[i].scrollWidth;
      if (w > 0) ratio = Math.min(ratio, availW / w);
    }
    var lv = settings.sizeLevel || 0;
    /* one type size for the whole mushaf: the printed page uses the same size
       on every page, and the rows share the frame equally. Page 1 (al-Fatiha)
       is printed larger, so it keeps its own fit. */
    var rows = body.children.length || 1;
    var fsW = 100 * ratio * 0.985;
    var fsU = 100 * 0.985 * availW / WREF;
    var fs = (cur && cur.p === 1) ? fsW : Math.min(fsU, fsW);
    var lh = Math.max(1.25, Math.min(2.8, (availH / rows) / fs));
    body.classList.remove("big");
    body.style.setProperty("--msh-fs", fs + "px");
    body.style.setProperty("--msh-lh", lh);
    var natural = body.scrollHeight;
    if (natural > availH + 1) {
      /* shrink to fit, but never below a size a phone can read: below that the
         page keeps its type and the reader scrolls to the rest of it */
      fs = Math.max(15, fs * (availH / natural) * 0.995);
      body.style.setProperty("--msh-fs", fs + "px");
      /* rounded line heights can still leave a few pixels over */
      for (var k = 0; k < 4 && body.scrollHeight > availH; k++) {
        fs = Math.max(15, fs * 0.985);
        body.style.setProperty("--msh-fs", fs + "px");
      }
    }
    /* Bigger type: the page is enlarged as one piece, never re-flowed. Every
       printed line stays one line; the page grows past the screen and the
       reader scrolls it, sideways as well as down. */
    var scroller = frame.parentNode;
    if (scroller) scroller.classList.toggle("zoomed", !!lv);
    if (lv) {
      var k = SZ_LV[lv] || 1;
      frame.classList.add("zoomed");
      document.documentElement.style.setProperty("--msh-zoom", k);
      body.style.setProperty("--msh-fs", (fs * k) + "px");
    } else {
      frame.classList.remove("zoomed");
      document.documentElement.style.setProperty("--msh-zoom", 1);
    }
  }

  /* the room the page really has: the scroller above the bar, less the surah
     and juz line at the top and the page number at the foot */
  function frameArea() {
    var scroller = el.frame.parentNode;
    var cs = window.getComputedStyle(scroller);
    var w = scroller.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var h = scroller.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    var top = el.frame.querySelector(".msh-top"), foot = el.frame.querySelector(".msh-foot");
    if (top) h -= top.offsetHeight + (parseFloat(window.getComputedStyle(top).marginBottom) || 0);
    if (foot) h -= foot.offsetHeight;
    return { w: Math.min(w, 820), h: Math.max(120, h) };
  }

  /* ------------------------------------------------------------ navigation */
  function go(p, push) {
    p = Math.max(1, Math.min(index ? index.total : 604, p));
    page = p;
    if (push !== false) {
      try { history.pushState({ p: p }, "", "?p=" + p); } catch (e) {}
    }
    var sc = el.frame && el.frame.parentNode;
    if (sc && sc.scrollTop) sc.scrollTop = 0;
    fetch(url(p)).then(function (r) { return r.json(); }).then(function (d) {
      render(d);
      var firstKey = firstVerseKey();
      lastStop = { page: p, key: play.key && pageOf(play.key) === p ? play.key : firstKey, ts: Date.now() };
      LS.set(LAST_KEY, lastStop);
      if (play.on && play.range === "page") {
        var q2 = buildQueue();
        var j = play.key ? q2.indexOf(play.key) : -1;
        if (j >= 0) play.i = j;
      }
    }).catch(function () {
      el.body.textContent = t("loading");
    });
  }
  function step(n) { go(page + n); }

  /* ---------------------------------------------------------------- audio */
  function reciterMeta() {
    for (var i = 0; i < reciters.length; i++) if (reciters[i].id === settings.reciter) return reciters[i];
    return reciters[0];
  }
  function verseAudio(sn) {
    if (audioCache[sn]) return Promise.resolve(audioCache[sn]);
    return fetch("/quran/data/surahs/" + sn + ".json").then(function (r) { return r.json(); })
      .then(function (d) { audioCache[sn] = d.audio || {}; return audioCache[sn]; });
  }
  function pageVerses() {
    var keys = [];
    if (!cur) return keys;
    cur.l.forEach(function (line) {
      (line.w || []).forEach(function (tok) { if (tok.n && tok.k && keys.indexOf(tok.k) < 0) keys.push(tok.k); });
    });
    return keys;
  }
  function buildQueue() {
    var keys = pageVerses();
    if (play.range === "surah" && keys.length) {
      var sn = +keys[0].split(":")[0], a0 = +keys[0].split(":")[1];
      var total = index && index.surahs[sn] ? index.surahs[sn].c : 0;
      keys = [];
      for (var a = a0; a <= total; a++) keys.push(sn + ":" + a);
    }
    play.queue = keys;
    return keys;
  }
  function stop() {
    play.on = false;
    try { player.pause(); } catch (e) {}
    el.play.classList.remove("on");
    el.play.querySelector(".lb").textContent = t("play");
    markPlaying();
  }
  function markPlaying() {
    Array.prototype.forEach.call(document.querySelectorAll(".mw.sel, .msh-pnum.sel"), function (n) { n.classList.remove("sel"); });
    if (!play.on || !play.key) return;
    Array.prototype.forEach.call(document.querySelectorAll('[data-k="' + play.key + '"]'), function (n) { n.classList.add("sel"); });
  }
  function start(fromKey) {
    if (!cur) return;
    if (!play.on || !play.queue.length) buildQueue();
    if (fromKey) {
      var i = play.queue.indexOf(fromKey);
      if (i < 0) { buildQueue(); i = play.queue.indexOf(fromKey); }
      play.i = Math.max(0, i);
    }
    play.on = true;
    el.play.classList.add("on");
    el.play.querySelector(".lb").textContent = t("stop");
    playVerse(play.queue[play.i]);
  }
  function playVerse(key) {
    if (!key) return stop();
    play.key = key;
    markPlaying();
    var want = pageOf(key);
    if (want && want !== page) go(want);
    var sn = +key.split(":")[0];
    verseAudio(sn).then(function (all) {
      var a = all[String(settings.reciter)];
      if (!a || !a.v || !a.v[key]) { stop(); return; }
      play.segs = a.v;
      var seg = a.v[key];
      if (player.getAttribute("src") !== a.url) {
        player.src = a.url;
        player.dataset.seg = JSON.stringify(seg);
      }
      // One file per surah: the ayat are slices of it, one after another. Let it
      // play straight through and only seek when the playhead is somewhere else,
      // because that seek is the seam the reader hears as a tick.
      var t = player.currentTime * 1000;
      var inside = player.getAttribute("src") === a.url && t >= (seg[0] || 0) - 300 && t < (seg[1] || 0) - 80;
      if (inside && !player.paused) { startedAt = nowMs(); fadeTo(1, 60); }
      else seekThenPlay((seg[0] || 0) / 1000);
      player.dataset.end = String(seg[1] || 0);
    });
  }
  function nextSurah() {
    if (!play.queue.length) return stop();
    var lastKey = play.queue[play.queue.length - 1];
    var sn = +String(lastKey).split(":")[0];
    if (sn < 114 && index && index.surahs[sn + 1]) {
      var next = sn + 1, total = index.surahs[next].c || 0, q = [];
      for (var a = 1; a <= total; a++) q.push(next + ":" + a);
      play.queue = q;
      play.i = 0;
      if (index.surahs[next].p) go(index.surahs[next].p);
      playVerse(play.queue[0]);
      return;
    }
    stop();
  }
  player.addEventListener("timeupdate", function () {
    if (!play.on) return;
    if (startedAt && nowMs() - startedAt < 500) return;
    var segs = play.segs;
    if (!segs) {
      // no timings yet: fall back to the plain end-of-ayah rule
      var end = +player.dataset.end || 0;
      if (end && player.currentTime * 1000 >= end - 120) {
        play.i++;
        if (play.i < play.queue.length) playVerse(play.queue[play.i]);
        else nextSurah();
      }
      return;
    }
    // follow the file's own clock: an ayah begins where its slice begins, so
    // the reader never waits for a seek and nothing is cut between two ayat
    var t = player.currentTime * 1000, moved = false;
    while (play.i + 1 < play.queue.length) {
      var nk = play.queue[play.i + 1], ns = segs[nk];
      if (!ns || t < ns[0] - 20) break;
      play.i++;
      play.key = nk;
      moved = true;
      var want = pageOf(nk);
      if (want && want !== page) go(want);
    }
    if (moved) markPlaying();
    var lastKey = play.queue[play.queue.length - 1], ls = lastKey ? segs[lastKey] : null;
    if (ls && play.i >= play.queue.length - 1 && t > ls[1] + 250) nextSurah();
  });
  player.addEventListener("error", function () { if (play.on) stop(); });

  /* ------------------------------------------------------------------ boot */
  function boot() {
    el.frame = $("#mshPage"); el.body = $("#mshBody");
    el.juz = $("#mshJuz"); el.surah = $("#mshSurah"); el.pageno = $("#mshPageNo");
    el.prev = $("#mshPrev"); el.next = $("#mshNext");
    el.play = $("#mshPlay"); el.night = $("#mshNight"); el.tj = $("#mshTj");
    el.size = $("#mshSize");
    el.mark = $("#mshMark"); el.go = $("#mshGo"); el.marksBtn = $("#mshMarksBtn");
    el.sheet = $("#mshSheet"); el.sheetX = $("#mshSheetX"); el.name = $("#mshMarkName");
    el.colors = $("#mshColors"); el.saveBtn = $("#mshMarkSave"); el.list = $("#mshList");
    el.rec = $("#mshReciter"); el.rangeSel = $("#mshRange"); el.exit = $("#mshExit");

    var m = /[?&]p=(\d+)/.exec(location.search);
    page = m ? +m[1] : 1;

    Promise.all([
      fetch("/quran/data/mushaf/index.json").then(function (r) { return r.json(); }),
      fetch("/quran/data/reciters.json").then(function (r) { return r.json(); })
    ]).then(function (res) {
      index = res[0];
      reciters = res[1] || [];
      el.rec.innerHTML = reciters.map(function (r) {
        var nm = settings.lang === "ar" || settings.lang === "ur" ? (r.ar || r.name) : r.name;
        return '<option value="' + r.id + '">' + nm + "</option>";
      }).join("");
      applySettings();
      /* the page is typeset from the mushaf's own font: measure it after the
         font is really there, or the first page is sized against a fallback */
      fontReady().then(function () {
        go(page, false);
        if (/[?&]marks=1/.test(location.search)) setTimeout(function () { openSheet("list"); }, 600);
      });
    });

    el.prev.addEventListener("click", function () { step(-1); });
    el.next.addEventListener("click", function () { step(1); });
    el.play.addEventListener("click", function () {
      if (play.on) stop();
      else { play.range = el.rangeSel.value; buildQueue(); start(); }
    });
    el.rangeSel.addEventListener("change", function () {
      play.range = el.rangeSel.value;
      save();
      if (play.on) { buildQueue(); start(); }
    });
    el.rec.addEventListener("change", function () {
      settings.reciter = +el.rec.value; save();
      if (play.on) playVerse(play.key);
    });
    el.size.addEventListener("click", function () {
      settings.sizeLevel = ((settings.sizeLevel || 0) + 1) % 4;
      save(); applySettings(); fit();
    });
    el.tj.addEventListener("click", function () { settings.tajweed = !settings.tajweed; save(); applySettings(); });
    el.night.addEventListener("click", function () { settings.night = !settings.night; save(); applySettings(); fit(); });
    el.mark.addEventListener("click", function () { openSheet("new"); });
    el.marksBtn.addEventListener("click", function () { openSheet("list"); });
    el.go.addEventListener("click", function () {
      if (lastStop && lastStop.page) { go(lastStop.page); if (lastStop.key) flashVerse(lastStop.key); }
    });
    el.sheetX.addEventListener("click", function () { el.sheet.hidden = true; });
    el.sheet.addEventListener("click", function (e) { if (e.target === el.sheet) el.sheet.hidden = true; });
    el.colors.innerHTML = COLORS.map(function (c, i) {
      return '<i data-c="' + c + '"' + (i === 0 ? ' class="on"' : "") + ' style="background:' + c + '"></i>';
    }).join("");
    el.colors.addEventListener("click", function (e) {
      var d = e.target.closest("i[data-c]");
      if (!d) return;
      Array.prototype.forEach.call(el.colors.children, function (n) { n.classList.remove("on"); });
      d.classList.add("on");
    });
    el.saveBtn.addEventListener("click", function () { addMark(); });
    el.exit.addEventListener("click", function () {
      var sn = cur && cur.l ? firstSurah() : 1;
      location.href = "/quran/surah/" + sn + "/";
    });
    el.body.addEventListener("click", function (ev) {
      var w = ev.target.closest("[data-k]");
      if (!w) return;
      var k = w.getAttribute("data-k");
      if (!k) return;
      if (play.on && play.key === k) stop();
      else { play.range = el.rangeSel.value; buildQueue(); start(k); }
    });
    el.list.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-act]");
      if (!b) return;
      var row = b.closest("[data-id]"), id = row && row.getAttribute("data-id");
      var m = null;
      for (var i = 0; i < marks.length; i++) if (marks[i].id === id) m = marks[i];
      if (!m) return;
      if (b.getAttribute("data-act") === "del") {
        marks = marks.filter(function (x) { return x.id !== id; });
        saveMarks(); renderList(); drawRibbons();
      } else {
        el.sheet.hidden = true;
        go(m.page);
        if (m.key) setTimeout(function () { flashVerse(m.key); }, 400);
      }
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft") step(1);
      else if (ev.key === "ArrowRight") step(-1);
      else if (ev.key === " ") { ev.preventDefault(); el.play.click(); }
      else if (ev.key === "Escape") el.exit.click();
    });
    // sideways swipe turns the page; a drag that is mostly vertical is the
    // reader trying to scroll, so it is left alone
    var x0 = null, y0 = null;
    el.frame.addEventListener("touchstart", function (e) {
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }, { passive: true });
    el.frame.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - x0, dy = t.clientY - y0;
      // zoomed in, a sideways drag is the reader moving across the page
      if (!(settings.sizeLevel || 0) && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        step(dx < 0 ? 1 : -1);
      }
      x0 = null; y0 = null;
    }, { passive: true });
    // the bar wraps on a narrow phone, so its height is measured rather than
    // assumed: the page then gets exactly the rest of the screen
    function measureBar() {
      var bar = document.querySelector(".mshbar");
      if (!bar) return;
      var h = Math.round(bar.getBoundingClientRect().height);
      if (h > 0) document.documentElement.style.setProperty("--mshbar-h", h + "px");
    }
    measureBar();
    window.addEventListener("resize", measureBar);
    window.addEventListener("orientationchange", measureBar);
    setTimeout(measureBar, 300);
    setTimeout(measureBar, 1200);
    window.addEventListener("resize", fit);
    window.addEventListener("popstate", function (e) {
      if (e.state && e.state.p) go(e.state.p, false);
    });
  }
  function selectedColor() {
    var on = el.colors && el.colors.querySelector("i.on");
    return on ? on.getAttribute("data-c") : COLORS[0];
  }
  function openSheet(mode) {
    el.sheet.hidden = false;
    $("#mshSheetTitle").textContent = mode === "new" ? "علامة جديدة" : "علاماتي";
    el.name.value = "";
    renderList();
  }
  function addMark() {
    if (!cur) return;
    if (marks.length >= 20) { marks.shift(); }
    var key = (play.key && pageOf(play.key) === page) ? play.key : firstVerseKey();
    marks.push({
      id: "m" + Date.now(), page: page, key: key || "",
      surah: key ? +String(key).split(":")[0] : 0,
      name: el.name.value.trim() || ("علامة " + (marks.length + 1)),
      color: selectedColor(), ts: Date.now()
    });
    saveMarks();
    el.sheet.hidden = true;
    drawRibbons();
  }
  function renderList() {
    if (!marks.length) { el.list.innerHTML = '<div class="msh-item"><span class="nm">مفيش علامات بعد</span></div>'; return; }
    el.list.innerHTML = marks.map(function (m) {
      return '<div class="msh-item" data-id="' + m.id + '">' +
        '<span class="dot" style="background:' + m.color + '"></span>' +
        '<span class="nm">' + m.name + " — ص " + num(m.page) + "</span>" +
        '<button data-act="go">اذهب</button><button data-act="del" class="del">مسح</button></div>';
    }).join("");
  }
  function drawRibbons() {
    Array.prototype.forEach.call(document.querySelectorAll(".msh-ribbon"), function (n) { n.remove(); });
    if (!marks.length || !cur) return;
    var here = marks.filter(function (m) { return m.page === page; });
    if (!here.length) return;
    var pageBox = el.frame.getBoundingClientRect();
    var perLine = {};
    here.forEach(function (m) {
      var target = m.key ? el.body.querySelector('[data-k="' + m.key + '"]') : null;
      var line = target ? target.closest(".msh-line") : el.body.children[0];
      if (!line) return;
      var box = line.getBoundingClientRect();
      var fs = parseFloat(window.getComputedStyle(el.body).fontSize) || 20;
      var h = Math.min(box.height, fs * 1.5);     // one line of text, centred on it
      var top = box.top - pageBox.top + (box.height - h) / 2;
      var n = perLine[Math.round(top)] = (perLine[Math.round(top)] || 0);
      perLine[Math.round(top)] = n + 1;
      var b = document.createElement("div");
      b.className = "msh-ribbon";
      b.style.background = m.color;
      b.style.top = top + "px";
      b.style.height = h + "px";
      b.style.right = (4 + n * 8) + "px";
      b.title = m.name;
      b.addEventListener("click", function () { flashVerse(m.key); });
      el.frame.appendChild(b);
    });
  }
  function flashVerse(key) {
    if (!key) return;
    Array.prototype.forEach.call(document.querySelectorAll('[data-k="' + key + '"]'), function (n) {
      n.classList.add("sel");
      setTimeout(function () { n.classList.remove("sel"); }, 4000);
    });
  }
  function firstVerseKey() {
    if (!cur || !cur.l) return null;
    for (var i = 0; i < cur.l.length; i++) {
      var w = cur.l[i].w;
      if (w && w.length && w[0].k) return w[0].k;
    }
    return null;
  }
  function firstSurah() {
    var sn = 1;
    if (cur && cur.l) {
      for (var i = 0; i < cur.l.length; i++) {
        var w = cur.l[i].w;
        if (w && w.length && w[0].k) { sn = +w[0].k.split(":")[0]; break; }
      }
    }
    return sn;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
