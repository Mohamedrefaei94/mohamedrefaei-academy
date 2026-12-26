/* Quran reader — ELREFAEI ACADEMY
   Text, translations, word-by-word and recitations: Quran.com API v4.
   Tafsir is fetched from the same API when a verse's Tafsir tab is opened. */
(function () {
  "use strict";

  var API = "https://api.quran.com/api/v4";
  var SITE = "https://mohamedrefaei.com";
  var LS = {
    get: function (k, d) {
      try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; }
    },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  var settings = Object.assign({
    size: 0, font: "kfgqpc", wbw: true, lit: true, night: false, trans: 20, reciter: 7, tafsir: 169
  }, LS.get("quran-settings", {}));

  function saveSettings() { LS.set("quran-settings", settings); }

  function applySettings() {
    var root = document.documentElement;
    if (settings.size) root.style.setProperty("--ar-size", settings.size + "px");
    else root.style.removeProperty("--ar-size");
    document.body.classList.toggle("no-wbw", !settings.wbw);
    document.body.classList.toggle("no-lit", !settings.lit);
    var fonts = { "kfgqpc": '"KFGQPC HAFS","Amiri","Scheherazade New",serif', "amiri": '"Amiri","Scheherazade New",serif', "amiri-quran": '"Amiri Quran","Scheherazade New",serif', "scheherazade": '"Scheherazade New",serif' };
    root.style.setProperty("--ar-font", fonts[settings.font] || fonts["kfgqpc"]);
    root.setAttribute("data-theme", settings.night ? "dark" : "light");
    var s = document.getElementById("setSize");
    if (s) s.value = settings.size || 30;
    var fsel = document.getElementById("setFont"); if (fsel) fsel.value = settings.font || "kfgqpc";
    var w = document.getElementById("setWbw"); if (w) w.checked = !!settings.wbw;
    var lt = document.getElementById("setLit"); if (lt) lt.checked = !!settings.lit;
    var n = document.getElementById("setNight"); if (n) n.checked = !!settings.night;
    var t = document.getElementById("setTrans"); if (t) t.value = String(settings.trans);
    var r = document.getElementById("setReciter"); if (r) r.value = String(settings.reciter);
  }


  /* ---------------------------------------------------------------- helpers */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.hidden = true; }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  function verseLink(key) {
    var parts = key.split(":");
    return SITE + "/quran/surah/" + parts[0] + "/#a" + parts[0] + "-" + parts[1];
  }

  function sourceName(id) {
    var list = window.QURAN_TRANSLATIONS || [];
    for (var i = 0; i < list.length; i++) if (String(list[i].id) === String(id)) return list[i].name;
    return "Translation";
  }

  /* tafsir HTML from the API: keep paragraphs and emphasis, drop everything else */
  function sanitize(html) {
    var doc = new DOMParser().parseFromString("<div>" + html + "</div>", "text/html");
    var root = doc.body.firstChild;
    var allowed = { P: 1, BR: 1, STRONG: 1, B: 1, EM: 1, I: 1, H1: 1, H2: 1, H3: 1, H4: 1, UL: 1, OL: 1, LI: 1, SPAN: 1, DIV: 1, SUP: 1, SUB: 1 };
    (function walk(node) {
      var kids = Array.prototype.slice.call(node.childNodes);
      kids.forEach(function (child) {
        if (child.nodeType === 1) {
          if (!allowed[child.tagName]) {
            var text = document.createTextNode(child.textContent);
            child.parentNode.replaceChild(text, child);
            return;
          }
          Array.prototype.slice.call(child.attributes).forEach(function (a) { child.removeAttribute(a.name); });
          walk(child);
        } else if (child.nodeType === 8) {
          child.parentNode.removeChild(child);
        }
      });
    })(root);
    return root.innerHTML;
  }

  /* ---------------------------------------------------------------- state */
  var surahN = 0;
  var surahData = null;      // {translations, reciters, audio, verses}
  var audioEl = document.getElementById("player");
  var playingKey = null;
  var queue = null;          // array of verse keys for continuous play
  var wordAudio = null;

  function dataUrl(n) { return "/quran/data/surahs/" + n + ".json"; }

  function loadSurah() {
    if (surahData) return Promise.resolve(surahData);
    return fetch(dataUrl(surahN)).then(function (r) { return r.json(); }).then(function (d) {
      surahData = d;
      return d;
    });
  }

  function verseByKey(key) {
    var list = $$(".ayah");
    for (var i = 0; i < list.length; i++) if (list[i].dataset.k === key) return list[i];
    return null;
  }

  function verseText(el) {
    return {
      ar: $$(".w i", el).map(function (w) { return w.textContent; }).join(" "),
      tr: ($(".ay-tr", el) || {}).textContent || "",
      lit: ($(".ay-lit", el) || {}).textContent || ""
    };
  }

  /* ---------------------------------------------------------------- audio */
  function playVerse(key, opts) {
    opts = opts || {};
    loadSurah().then(function (d) {
      var urls = (d.audio || {})[String(settings.reciter)] || {};
      var url = urls[key];
      if (!url) { toast("No audio for this reciter"); return; }
      var el = verseByKey(key);
      $$(".ayah.playing").forEach(function (a) { a.classList.remove("playing"); });
      if (el) {
        el.classList.add("playing");
        if (opts.scroll) el.scrollIntoView({ block: "center", behavior: "smooth" });
      }
      playingKey = key;
      audioEl.src = url;
      audioEl.play().catch(function () { toast("Tap play again to start the audio"); });
      var bar = document.getElementById("playSurah");
      if (bar) bar.classList.add("on");
    });
  }

  function stopAudio() {
    audioEl.pause();
    playingKey = null;
    queue = null;
    $$(".ayah.playing").forEach(function (a) { a.classList.remove("playing"); });
    var bar = document.getElementById("playSurah");
    if (bar) bar.classList.remove("on");
  }

  if (audioEl) {
    audioEl.addEventListener("ended", function () {
      if (!queue || !queue.length) { stopAudio(); return; }
      var next = queue.shift();
      playVerse(next, { scroll: true });
    });
  }

  /* ---------------------------------------------------------------- panels */
  function closePanels(ayah, keep) {
    $$(".ay-panel", ayah).forEach(function (p) { p.hidden = true; p.innerHTML = ""; });
    $$(".tab", ayah).forEach(function (b) { if (b !== keep) b.classList.remove("on"); });
  }

  function openTafsir(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    var list = window.QURAN_TAFSIRS || [];
    var opts = list.map(function (t) {
      return '<option value="' + t.id + '"' + (String(t.id) === String(settings.tafsir) ? " selected" : "") + ">" +
        (t.lang === "arabic" ? "AR · " : "EN · ") + t.name.replace(/"/g, "&quot;") + "</option>";
    }).join("");
    panel.innerHTML = '<select class="tfsel">' + opts + "</select>" +
      '<div class="tfbody"><p class="muted">Loading tafsir…</p></div>';
    var sel = $(".tfsel", panel);
    sel.addEventListener("change", function () {
      settings.tafsir = parseInt(sel.value, 10); saveSettings();
      loadTafsir(ayah.dataset.k, $(".tfbody", panel));
    });
    loadTafsir(ayah.dataset.k, $(".tfbody", panel));
  }

  function loadTafsir(key, body) {
    body.innerHTML = '<p class="muted">Loading tafsir…</p>';
    fetch(API + "/tafsirs/" + settings.tafsir + "/by_ayah/" + key)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var t = d && d.tafsir && d.tafsir.text;
        if (!t) { body.innerHTML = '<p class="muted">No tafsir text for this verse in this source.</p>'; return; }
        var arabic = (d.tafsir.language_name === "arabic");
        body.innerHTML = '<div class="' + (arabic ? "ar" : "") + '">' + sanitize(t) + "</div>";
      })
      .catch(function () {
        body.innerHTML = '<p class="muted">Could not load the tafsir right now. <a href="https://quran.com/' + key.replace(":", "/") + '" target="_blank" rel="noopener">Open this verse on Quran.com</a>.</p>';
      });
  }

  function openTranslations(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    panel.innerHTML = '<p class="muted">Loading translations…</p>';
    loadSurah().then(function (d) {
      var key = ayah.dataset.k;
      var v = null;
      for (var i = 0; i < d.verses.length; i++) if (d.verses[i].k === key) { v = d.verses[i]; break; }
      if (!v) { panel.innerHTML = '<p class="muted">Not available.</p>'; return; }
      var list = d.translations.filter(function (t) { return v.tr[String(t.id)]; });
      var html = list.map(function (t) {
        return '<div class="tr-item"><b>' + t.name.replace(/</g, "&lt;") + '</b><div>' + v.tr[String(t.id)] + "</div></div>";
      }).join("");
      panel.innerHTML = '<h4>All translations</h4>' + (html || '<p class="muted">No translations for this verse.</p>');
    });
  }

  function openMore(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    var key = ayah.dataset.k;
    panel.innerHTML =
      '<div style="display:flex;flex-direction:column;gap:6px">' +
      '<button class="tab" data-act="link">Copy link to this verse</button>' +
      '<button class="tab" data-act="all">Copy Arabic + translation</button>' +
      '<button class="tab" data-act="from">Play from this verse</button>' +
      '<a class="tab" href="https://quran.com/' + key.replace(":", "/") + '" target="_blank" rel="noopener">Open on Quran.com &#8599;</a>' +
      "</div>";
    $$("[data-act]", panel).forEach(function (b) {
      b.addEventListener("click", function () {
        var act = b.dataset.act;
        var vt = verseText(ayah);
        if (act === "link") copyText(verseLink(key)).then(function () { toast("Link copied"); });
        if (act === "all") copyText(vt.ar + "\n\n" + vt.tr + "\n\n— Quran " + key + " (" + sourceName(settings.trans) + ")\n" + verseLink(key)).then(function () { toast("Copied"); });
        if (act === "from") { startQueue(key); }
      });
    });
  }

  function startQueue(fromKey) {
    var keys = $$(".ayah").map(function (a) { return a.dataset.k; });
    var i = keys.indexOf(fromKey);
    queue = keys.slice(i + 1);
    playVerse(fromKey, { scroll: true });
  }

  /* ---------------------------------------------------------------- bookmarks */
  function bookmarks() { return LS.get("quran-bm", []); }
  function isBookmarked(key) { return bookmarks().some(function (b) { return b.k === key; }); }
  function toggleBookmark(ayah, btn) {
    var key = ayah.dataset.k;
    var list = bookmarks();
    var idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].k === key) { idx = i; break; }
    if (idx >= 0) { list.splice(idx, 1); toast("Bookmark removed"); }
    else {
      var vt = verseText(ayah);
      list.push({ k: key, ar: vt.ar, tr: vt.tr, at: Date.now() });
      toast("Bookmarked");
    }
    LS.set("quran-bm", list);
    btn.classList.toggle("on", idx < 0);
  }

  /* ---------------------------------------------------------------- surah page */
  function initSurah() {
    var main = $(".qwrap");
    surahN = parseInt(main.dataset.surah, 10);
    window.QURAN_TRANSLATIONS = JSON.parse(main.dataset.translations || "[]");
    window.QURAN_TAFSIRS = JSON.parse(main.dataset.tafsirs || "[]");
    window.QURAN_RECITERS = JSON.parse(main.dataset.reciters || "[]");

    // fill the settings selects
    var tsel = document.getElementById("setTrans");
    if (tsel) tsel.innerHTML = window.QURAN_TRANSLATIONS.map(function (t) {
      return '<option value="' + t.id + '">' + t.name.replace(/</g, "&lt;") + "</option>";
    }).join("");
    var rsel = document.getElementById("setReciter");
    if (rsel) rsel.innerHTML = window.QURAN_RECITERS.map(function (r) {
      return '<option value="' + r.id + '">' + r.name + (r.style ? " — " + r.style : "") + "</option>";
    }).join("");

    applySettings();

    $$(".ayah").forEach(function (ayah) {
      var panel = $(".ay-panel", ayah);
      $$(".tab[data-t]", ayah).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var t = btn.dataset.t;
          if (t === "tafsir") openTafsir(ayah, panel, btn);
          else if (t === "trans") openTranslations(ayah, panel, btn);
          else if (t === "wbw") { settings.wbw = !settings.wbw; saveSettings(); applySettings(); }
          else if (t === "similar") openSimilar(ayah, panel, btn);
        });
      });
      $(".tool.play", ayah).addEventListener("click", function () { playVerse(ayah.dataset.k, { scroll: false }); });
      var bm = $(".tool.bm", ayah);
      bm.classList.toggle("on", isBookmarked(ayah.dataset.k));
      bm.addEventListener("click", function () { toggleBookmark(ayah, bm); });
      $(".tool.copy", ayah).addEventListener("click", function () {
        var vt = verseText(ayah);
        copyText(vt.ar + "\n\n" + vt.tr + "\n\n— Quran " + ayah.dataset.k + " (" + sourceName(settings.trans) + ")\n" + verseLink(ayah.dataset.k))
          .then(function () { toast("Verse copied"); });
      });
      $(".tool.share", ayah).addEventListener("click", function () {
        var vt = verseText(ayah);
        var data = { title: "Quran " + ayah.dataset.k, text: vt.ar + "\n" + vt.tr, url: verseLink(ayah.dataset.k) };
        if (navigator.share) navigator.share(data).catch(function () {});
        else copyText(data.text + "\n" + data.url).then(function () { toast("Link copied"); });
      });
      $(".tool.more", ayah).addEventListener("click", function () { openMore(ayah, panel, $(".tool.more", ayah)); });

      // tap a word to hear it
      $$(".w", ayah).forEach(function (w) {
        w.addEventListener("click", function () {
          var u = w.dataset.a;
          if (!u) return;
          $$(".w.speaking").forEach(function (x) { x.classList.remove("speaking"); });
          w.classList.add("speaking");
          wordAudio = wordAudio || new Audio();
          wordAudio.src = "https://verses.quran.com/" + u;
          wordAudio.play().catch(function () {});
          wordAudio.onended = function () { w.classList.remove("speaking"); };
        });
      });
    });

    // toolbar
    var playSurah = document.getElementById("playSurah");
    if (playSurah) playSurah.addEventListener("click", function () {
      if (playingKey) { stopAudio(); return; }
      var first = $(".ayah");
      if (first) startQueue(first.dataset.k);
    });
    var openS = document.getElementById("openSettings");
    if (openS) openS.addEventListener("click", function () { document.getElementById("settings").hidden = false; });
    var closeS = document.getElementById("closeSettings");
    if (closeS) closeS.addEventListener("click", function () { document.getElementById("settings").hidden = true; });
    var sheet = document.getElementById("settings");
    if (sheet) sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.hidden = true; });
    var size = document.getElementById("setSize");
    if (size) size.addEventListener("input", function () { settings.size = parseInt(size.value, 10); applySettings(); saveSettings(); });
    [["setWbw", "wbw"], ["setLit", "lit"], ["setNight", "night"]].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.addEventListener("change", function () {
        settings[pair[1]] = el.checked;
        applySettings(); saveSettings();
      });
    });
    var fsel = document.getElementById("setFont");
    if (fsel) fsel.addEventListener("change", function () { settings.font = fsel.value; applySettings(); saveSettings(); });
    if (tsel) tsel.addEventListener("change", function () { settings.trans = parseInt(tsel.value, 10); saveSettings(); showTranslation(); });
    if (rsel) rsel.addEventListener("change", function () { settings.reciter = parseInt(rsel.value, 10); saveSettings(); });

    // translation switching
    function showTranslation() {
      loadSurah().then(function (d) {
        d.verses.forEach(function (v) {
          var txt = v.tr[String(settings.trans)];
          var el = verseByKey(v.k);
          if (el && txt) $(".ay-tr", el).textContent = txt;
        });
      });
    }
    if (settings.trans !== 20) showTranslation();

    // deep link
    var hash = location.hash;
    if (hash && /^#a\d+-\d+$/.test(hash)) {
      var target = document.getElementById(hash.slice(1));
      if (target) setTimeout(function () {
        target.scrollIntoView({ block: "center" });
        target.classList.add("playing");
        setTimeout(function () { target.classList.remove("playing"); }, 2400);
      }, 120);
    }

    // keyboard
    document.addEventListener("keydown", function (e) {
      if (e.target.matches("input,select,textarea")) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        var nav = e.key === "ArrowRight" ? $(".pnav.right") : $$(".pnav")[0];
        if (nav && nav.href) location.href = nav.href;
      }
    });
  }

  var similarMap = null;
  function openSimilar(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    var key = ayah.dataset.k;
    function render(map) {
      var rows = map && map[key];
      if (!rows || !rows.length) { panel.innerHTML = '<p class="muted">No similar-worded verses listed for this verse.</p>'; return; }
      panel.innerHTML = "<h4>Verses with similar wording</h4>" + rows.map(function (s) {
        return '<div class="tr-item"><a href="' + verseLink(s.k) + '">Quran ' + s.k + "</a><div class=\"ar\">" + s.t + "</div></div>";
      }).join("");
    }
    if (similarMap) { render(similarMap); return; }
    panel.innerHTML = '<p class="muted">Loading similar verses…</p>';
    fetch("/quran/data/similar/" + surahN + ".json")
      .then(function (r) { if (!r.ok) throw new Error("none"); return r.json(); })
      .then(function (d) { similarMap = d; render(d); })
      .catch(function () { panel.innerHTML = '<p class="muted">Similar verses are not published for this surah yet.</p>'; });
  }

  /* ---------------------------------------------------------------- index page */
  function initIndex() {
    var main = $(".qwrap");
    window.QURAN_TRANSLATIONS = JSON.parse(main.dataset.translations || "[]");
    window.QURAN_RECITERS = JSON.parse(main.dataset.reciters || "[]");
    applySettings();
    var tsel = document.getElementById("setTrans");
    if (tsel) tsel.innerHTML = window.QURAN_TRANSLATIONS.map(function (t) {
      return '<option value="' + t.id + '">' + t.name.replace(/</g, "&lt;") + "</option>";
    }).join("");
    var rsel = document.getElementById("setReciter");
    if (rsel) rsel.innerHTML = window.QURAN_RECITERS.map(function (r) {
      return '<option value="' + r.id + '">' + r.name + (r.style ? " — " + r.style : "") + "</option>";
    }).join("");
    var sheet = document.getElementById("settings");
    var openS = document.getElementById("openSettings");
    if (openS) openS.addEventListener("click", function () { sheet.hidden = false; });
    var closeS = document.getElementById("closeSettings");
    if (closeS) closeS.addEventListener("click", function () { sheet.hidden = true; });
    if (sheet) sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.hidden = true; });
    var size = document.getElementById("setSize");
    if (size) size.addEventListener("input", function () { settings.size = parseInt(size.value, 10); applySettings(); saveSettings(); });
    [["setWbw", "wbw"], ["setLit", "lit"], ["setNight", "night"]].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.addEventListener("change", function () { settings[pair[1]] = el.checked; applySettings(); saveSettings(); });
    });
    var fsel2 = document.getElementById("setFont");
    if (fsel2) fsel2.addEventListener("change", function () { settings.font = fsel2.value; applySettings(); saveSettings(); });
    if (tsel) tsel.addEventListener("change", function () { settings.trans = parseInt(tsel.value, 10); saveSettings(); });
    if (rsel) rsel.addEventListener("change", function () { settings.reciter = parseInt(rsel.value, 10); saveSettings(); });

    // bookmarks
    var bm = bookmarks();
    if (bm.length) {
      var sec = document.getElementById("bookmarks");
      var box = document.getElementById("bmkList");
      sec.hidden = false;
      box.className = "bmk-list";
      box.innerHTML = bm.slice().reverse().map(function (b) {
        return '<a class="brow" href="' + verseLink(b.k) + '"><span class="rh">Quran ' + b.k + '</span><span class="rt">' + b.ar + "</span></a>";
      }).join("");
    }

    // surah filter + verse search
    var input = document.getElementById("q");
    var results = document.getElementById("results");
    var rows = $$(".srow");
    var index = null, loading = false;

    function filterRows(q) {
      var t = q.trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (r) {
        var hay = (r.dataset.en + " " + r.dataset.tr + " " + r.dataset.ar + " " + r.dataset.n).toLowerCase();
        var ok = !t || hay.indexOf(t) >= 0;
        r.style.display = ok ? "" : "none";
        if (ok) shown++;
      });
      return shown;
    }

    function search(q) {
      if (!q || q.trim().length < 2) { results.hidden = true; results.innerHTML = ""; filterRows(""); return; }
      filterRows(q);
      if (!index) {
        if (loading) return;
        loading = true;
        fetch("/quran/data/search.json").then(function (r) {
          if (!r.ok) throw new Error("no index");
          return r.json();
        }).then(function (d) {
          index = d;
          loading = false;
          runSearch(q);
        }).catch(function () {
          loading = false;
          results.hidden = false;
          results.innerHTML = '<div class="res"><div class="re">Verse search is not published yet — it covers the surahs as they go live. The list below still filters by name.</div></div>';
        });
        return;
      }
      runSearch(q);
    }

    function runSearch(q) {
      var t = q.trim().toLowerCase();
      var norm = normArabic(q);
      var hits = [];
      for (var i = 0; i < index.length && hits.length < 40; i++) {
        var it = index[i];
        if ((norm.length > 1 && it.a.indexOf(norm) >= 0) || it.e.toLowerCase().indexOf(t) >= 0) hits.push(it);
      }
      if (!hits.length) {
        results.hidden = false;
        results.innerHTML = '<div class="res"><div class="re">No verse matches “' + q.replace(/</g, "&lt;") + '”.</div></div>';
        return;
      }
      results.hidden = false;
      results.innerHTML = '<div class="res" style="background:var(--soft)"><div class="rh">' + hits.length + (hits.length >= 40 ? "+" : "") + " verses</div></div>" + hits.map(function (h) {
        return '<a class="res" href="' + verseLink(h.k) + '"><div class="rh">Quran ' + h.k + " · " + h.s + '</div><div class="rt">' + h.t + '</div><div class="re">' + h.e + "</div></a>";
      }).join("");
    }

    function normArabic(s) {
      return (s || "").replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")
        .replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627")
        .replace(/\u0649/g, "\u064A")
        .replace(/\u0629/g, "\u0647")
        .toLowerCase().trim();
    }

    if (input) {
      var timer = null;
      input.addEventListener("input", function () {
        clearTimeout(timer);
        var v = input.value;
        timer = setTimeout(function () { search(v); }, 220);
      });
    }
  }

  /* ---------------------------------------------------------------- boot */
  function boot() {
    var page = document.body.dataset.page;
    if (page === "surah") initSurah();
    else if (page === "index") initIndex();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
