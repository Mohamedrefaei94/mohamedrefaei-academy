/* Quran reader — Imam Mohamed Refaei
   Text, translations, word-by-word and recitations: open Quran text service.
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
    size: 0, font: "kfgqpc", script: "uthmani", wbw: true, lit: true, night: false, tajweed: false, lang: "en", trans: 20, reciter: 123, tafsir: 169, langChosen: false, prevTrans: 20, sizeLevel: 0, tr: true
  }, LS.get("quran-settings", {}));

  function saveSettings() { LS.set("quran-settings", settings); }
  // Older builds tied the script to the interface language; anything but an explicit
  // IndoPak choice now reads as Uthmani.
  if (settings.script !== "indopak") settings.script = "uthmani";

  // Four text sizes for the mushaf text, the last one for weak eyesight.
  var SIZES = [30, 38, 50, 66];
  function sizeLabel(lv) {
    var names = { ar: ["عادي", "كبير", "أكبر", "كبار السن"], en: ["Normal", "Large", "Larger", "Seniors"], ur: ["عام", "بڑا", "بڑا تر", "بزرگوں کے لیے"] };
    var set = names[settings.lang] || names.en;
    return set[lv] || set[0];
  }

  // First visit: Arabic only if the browser's first language is Arabic, English otherwise.
  function detectLang() {
    var first = "";
    try {
      if (navigator.languages && navigator.languages.length) first = navigator.languages[0];
      else first = navigator.language || "";
    } catch (e) {}
    return String(first).toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
  }
  if (!settings.langChosen) settings.lang = detectLang();
  // A reader who left Urdu mode keeps the translation Urdu in storage; put their
  // own translation back unless they picked Urdu themselves.
  if (!settings.pickedTrans && settings.lang !== "ur" && String(settings.trans) === "234") {
    settings.trans = settings.prevTrans || 20;
  }

  function applySettings() {
    var root = document.documentElement;
    if (settings.sizeLevel) root.style.setProperty("--ar-size", SIZES[settings.sizeLevel] + "px");
    else if (settings.size) root.style.setProperty("--ar-size", settings.size + "px");
    else root.style.removeProperty("--ar-size");
    var szb = document.getElementById("sizeBtn");
    if (szb) {
      var lv = settings.sizeLevel || 0;
      szb.setAttribute("aria-pressed", lv ? "true" : "false");
      szb.classList.toggle("on", lv > 0);
      var lbl = szb.querySelector(".sz-lb");
      if (lbl) lbl.textContent = sizeLabel(lv);
    }
    document.body.classList.toggle("no-wbw", !settings.wbw);
    document.body.classList.toggle("no-lit", !settings.lit);
    // translation show/hide (the reader's own switch, kept across visits)
    document.body.classList.toggle("no-tr", !settings.tr);
    var trBox = document.getElementById("setTr"); if (trBox) trBox.checked = !!settings.tr;
    $$(".trEye").forEach(function (b) {
      b.classList.toggle("on", !!settings.tr);
      b.setAttribute("aria-pressed", settings.tr ? "true" : "false");
    });
    var fonts = { "kfgqpc": '"KFGQPC HAFS","Amiri","Scheherazade New",serif', "amiri": '"Amiri","Scheherazade New",serif', "amiri-quran": '"Amiri Quran","Scheherazade New",serif', "scheherazade": '"Scheherazade New",serif' };
    root.style.setProperty("--ar-font", fonts[settings.font] || fonts["kfgqpc"]);
    root.setAttribute("data-theme", settings.night ? "dark" : "light");
    var s = document.getElementById("setSize");
    if (s) s.value = settings.size || 30;
    var fsel = document.getElementById("setFont"); if (fsel) fsel.value = settings.font || "kfgqpc";
    var scr = document.getElementById("setScript"); if (scr) scr.value = settings.script || "uthmani";
    // Urdu interface reads the IndoPak script; Arabic and English keep the Uthmani text.
    // The script is an explicit choice: auto follows the interface language (IndoPak for
    // Urdu), Uthmani and IndoPak force one. English and Arabic stay Uthmani unless the
    // reader picks IndoPak on purpose.
    // IndoPak is shown only when the reader picks it in Settings. The interface
    // language never changes the script, so an Urdu reader still sees Uthmani.
    var wantIp = settings.script === "indopak";
    document.body.classList.toggle("ip", wantIp);
    var scrSel = document.getElementById("setScript"); if (scrSel) scrSel.value = wantIp ? "indopak" : "uthmani";
    var ipb = document.getElementById("ipBadge");
    if (ipb) ipb.hidden = !wantIp;
    var w = document.getElementById("setWbw"); if (w) w.checked = !!settings.wbw;
    var lt = document.getElementById("setLit"); if (lt) lt.checked = !!settings.lit;
    var n = document.getElementById("setNight"); if (n) n.checked = !!settings.night;
    var tj = document.getElementById("setTajweed"); if (tj) tj.checked = !!settings.tajweed;
    document.body.classList.toggle("tajweed", !!settings.tajweed);
    var tjb = document.getElementById("tjToggle");
    if (tjb) { tjb.classList.toggle("on", !!settings.tajweed); tjb.setAttribute("aria-pressed", settings.tajweed ? "true" : "false"); }
    var nb = document.getElementById("nightToggle");
    if (nb) { nb.classList.toggle("on", !!settings.night); nb.setAttribute("aria-pressed", settings.night ? "true" : "false"); }
    document.body.classList.toggle("tr-urdu", translationLang(settings.trans) === "urdu");
    if (typeof applyLang === "function") applyLang();
    var t = document.getElementById("setTrans"); if (t) t.value = String(settings.trans);
    var r = document.getElementById("setReciter"); if (r) r.value = String(settings.reciter);
    var qr = document.getElementById("qreciter"); if (qr) qr.value = String(settings.reciter);
    $$('.tab[data-t="wbw"]').forEach(function (b) {
      b.classList.toggle("on", !!settings.wbw);
      b.setAttribute("aria-pressed", settings.wbw ? "true" : "false");
    });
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
  if (audioEl) audioEl.preload = "auto";   // the file must be ready before the tap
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
      ar: $$(".w i", el).map(function (w) {
        var s = w.querySelector(document.body.classList.contains("ip") ? ".p" : ".u");
        return (s || w).textContent;
      }).join(" "),
      tr: ($(".ay-tr", el) || {}).textContent || "",
      lit: ($(".ay-lit", el) || {}).textContent || ""
    };
  }

  /* ---------------------------------------------------------------- audio */
  var segEnd = 0;        // seconds; end of the current ayah when the reciter serves a full-surah file
  var singleVerse = false; // the reader tapped play on one ayah: stop when it ends
  var continuous = false; // whole-surah play: one file, no seeking between ayat
  var timings = null;     // verse key -> [startMs, endMs] for the current reciter
  var pendingSeek = null;
  /* The reciter serves one file per surah, so an ayah starts with a seek. A
     seek before the file is ready, or a hard cut between ayat, is heard as a
     click: wait for the metadata, then fade in over ~70 ms. */
  var fadeTimer = null;
  function nowMs() { return (window.performance && performance.now) ? performance.now() : Date.now(); }
  function fadeTo(target, ms, done) {
    if (!audioEl) return;
    clearInterval(fadeTimer);
    var from = audioEl.volume, t0 = nowMs();
    fadeTimer = setInterval(function () {
      var k = Math.min(1, (nowMs() - t0) / ms);
      audioEl.volume = Math.max(0, Math.min(1, from + (target - from) * k));
      if (k >= 1) { clearInterval(fadeTimer); if (done) done(); }
    }, 12);
  }
  var startedAt = 0;     // when the current ayah actually began; timeupdate ignores the first half second
  var userTouchAt = 0;   // last time the reader scrolled by hand, so the page does not fight them
  ["touchstart", "wheel", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { userTouchAt = nowMs(); }, { passive: true });
  });
  /* Warm the surah file as soon as the surah's data is known, so a tap never
     has to wait for the network before it can make a sound. */
  function warmAudio() {
    if (!audioEl || !surahData) return;
    var pack = (surahData.audio || {})[String(settings.reciter)] || {};
    if (!pack.url || audioEl.dataset.src === pack.url) return;
    audioEl.dataset.src = pack.url;
    audioEl.src = pack.url;
    try { audioEl.load(); } catch (e) {}
  }
  function seekThenPlay(at) {
    clearInterval(fadeTimer);
    audioEl.muted = false;
    audioEl.volume = 0;
    function fail(e) {
      console.error("quran audio:", (e && e.name) || e);
      toast(t("tapPlay"));
    }
    // The tap is the gesture the browser needs, so play() runs right here,
    // synchronously. Volume stays at 0 until the ayah is in place, so nothing
    // from the wrong position is ever heard, and the play promise is never
    // paused afterwards (that used to cancel the real playback).
    var pr = audioEl.play();
    if (pr && pr.catch) pr.catch(fail);
    function fadeIn() { startedAt = nowMs(); fadeTo(1, 70); }
    function position() {
      if (at == null || Math.abs(audioEl.currentTime - at) < 0.3) { fadeIn(); return; }
      audioEl.addEventListener("seeked", function once() {
        audioEl.removeEventListener("seeked", once);
        fadeIn();
      }, { once: true });
      try { audioEl.currentTime = at; } catch (e) { fadeIn(); }
    }
    if (audioEl.readyState >= 1) position();
    else audioEl.addEventListener("loadedmetadata", function once() {
      audioEl.removeEventListener("loadedmetadata", once);
      position();
    }, { once: true });
  }

  /* ---- the recitation keeps its place across a reload ------------------- */
  function saveAudioState(key, playing) {
    try {
      if (!key) { LS.set("quran-audio", { playing: false, at: Date.now() }); return; }
      var q = String(key).split(":");
      LS.set("quran-audio", { s: +q[0], a: +q[1], reciter: settings.reciter, range: playRange, playing: !!playing, at: Date.now() });
    } catch (e) {}
  }
  function resumeAudio() {
    var main = document.querySelector(".qwrap[data-surah]");
    if (!main) return;
    var st = LS.get("quran-audio", null);
    if (!st || !st.playing || !st.a) return;
    if (+st.s !== +main.dataset.surah) return;
    if (Date.now() - (st.at || 0) > 8 * 3600 * 1000) return;
    if (st.reciter && String(st.reciter) !== String(settings.reciter)) { settings.reciter = st.reciter; saveSettings(); }
    if (st.range && st.range.mode) { playRange = st.range; LS.set("quran-playrange", playRange); try { syncRangeUI(); } catch (e) {} }
    var key = st.s + ":" + st.a;
    var ar = (settings.lang || "ar") !== "en";
    var bar = document.createElement("div");
    bar.className = "resume-audio";
    bar.id = "resumeAudio";
    bar.innerHTML = '<span class="ra-t">' + (ar ? "رجعت التلاوة من حيث وقفت · آية " : "Recitation resumed · ayah ") + num(st.a) + "</span>" +
      '<button type="button" class="ra-go" id="raGo">' + (ar ? "استمر" : "Play") + "</button>" +
      '<button type="button" class="ra-stop" id="raStop">' + (ar ? "إيقاف" : "Stop") + "</button>";
    main.insertBefore(bar, main.firstChild);
    function go() { playVerse(key, { scroll: true }); }
    document.getElementById("raGo").addEventListener("click", go);
    document.getElementById("raStop").addEventListener("click", function () {
      stopAudio(); saveAudioState(null, false); bar.remove();
    });
    setTimeout(function () {
      go();
      setTimeout(function () {
        if (audioEl && audioEl.paused) document.getElementById("raGo").classList.add("ra-wait");
      }, 900);
    }, 350);
    setTimeout(function () { if (audioEl && !audioEl.paused && bar.parentNode) bar.remove(); }, 9000);
  }

  function playVerse(key, opts) {
    opts = opts || {};
    loadSurah().then(function (d) {
      var pack = (d.audio || {})[String(settings.reciter)] || {};
      var entry = pack.v && pack.v[key];
      if (!entry) { toast(t("noAudio")); return; }
      var el = verseByKey(key);
      $$(".ayah.playing").forEach(function (a) { a.classList.remove("playing"); });
      if (el) {
        el.classList.add("playing");
        if (opts.scroll) el.scrollIntoView({ block: "center", behavior: "smooth" });
      }
      playingKey = key;
      saveAudioState(key, true);
      var bar = document.getElementById("playSurah");
      if (bar) bar.classList.add("on");
      mediaSetup();

      timings = pack.v || null;
      // A plain tap on an ayah plays that ayah and stops at its end. Only the
      // "play from this verse" / whole-surah paths carry on.
      singleVerse = !!opts.single;
      if (singleVerse) queue = null;
      if (pack.mode === "surah") {
        // One file per surah: the ayat are slices of it, one after another. Let
        // the file run and move the playhead only when it is not already inside
        // this ayah — that seek is the seam the reader hears as a tick.
        continuous = !singleVerse;
        segEnd = singleVerse && entry[1] ? entry[1] / 1000 : 0;
        var same = audioEl.dataset.src === pack.url;
        if (!same) {
          audioEl.dataset.src = pack.url;
          audioEl.src = pack.url;
        }
        var at0 = (audioEl.currentTime || 0) * 1000;
        var inside = same && !audioEl.paused && at0 >= (entry[0] || 0) - 300 && at0 < ((entry[1] || entry[0]) - 80);
        if (inside) {
          startedAt = nowMs();
          audioEl.muted = false;
          fadeTo(1, 60);
          var pr2 = audioEl.play();
          if (pr2 && pr2.catch) pr2.catch(function () {});
        } else {
          seekThenPlay(entry[0] / 1000);
        }
      } else {
        continuous = false;
        segEnd = 0;   // one file per ayah: the file itself ends at the ayah's end
        if (audioEl.dataset.src !== entry) {
          audioEl.dataset.src = entry;
          audioEl.src = entry;
        }
        seekThenPlay(0);
      }
    });
  }

  /* The recitation does not stop at the end of a surah: it moves on to the
     first ayah of the next one, in mushaf order, in the same page. */
  function goNextSurahAudio() {
    if (repeatState) { repTick(true); return; }
    var lastKey = playingKey || ($$(".ayah")[0] || {}).dataset && ($$(".ayah")[0] || {}).dataset.k;
    var sn = parseInt(String(lastKey || "").split(":")[0], 10);
    if (!sn || sn >= 114) { stopAudio(); return; }
    var next = sn + 1;
    if (window.QuranContinueLoad) { try { window.QuranContinueLoad(); } catch (e) {} }
    fetch(dataUrl(next)).then(function (r) { return r.json(); }).then(function (d) {
      var pack = (d.audio || {})[String(settings.reciter)] || {};
      if (!pack.url) { stopAudio(); return; }
      surahN = next;
      surahData = d;
      timings = pack.v || null;
      continuous = true;
      segEnd = 0;
      queue = null;
      audioEl.dataset.src = pack.url;
      audioEl.src = pack.url;
      var first = "1";
      playingKey = next + ":" + first;
      var seg = pack.v && pack.v[playingKey];
      seekThenPlay(seg ? seg[0] / 1000 : 0);
      var el = verseByKey(playingKey);
      $$(".ayah.playing").forEach(function (a) { a.classList.remove("playing"); });
      if (el) {
        el.classList.add("playing");
        try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {}
      }
      var bar = document.getElementById("playSurah");
      if (bar) bar.classList.add("on");
    }).catch(function () { stopAudio(); });
  }

  function keyAt(t) {
    if (!timings) return null;
    var best = null;
    for (var k in timings) {
      if (!timings.hasOwnProperty(k)) continue;
      var a = timings[k][0] / 1000, b = timings[k][1] ? timings[k][1] / 1000 : a;
      if (t >= a - 0.15 && t <= b + 0.15) { best = k; break; }
      if (t >= a) best = k;
    }
    return best;
  }
  /* iOS Safari only lets a sound start from a real tap. The first tap anywhere
     plays a silent tick, which unlocks the element for the plays that follow a
     network fetch (the ayah data). */
  var audioUnlocked = false;
  function unlockAudio() {
    if (audioUnlocked || !audioEl) return;
    audioUnlocked = true;
    try {
      var keep = audioEl.src;
      audioEl.muted = true;
      var pr = audioEl.play();
      if (pr && pr.then) pr.then(function () { audioEl.pause(); audioEl.muted = false; if (keep) audioEl.src = keep; },
                                 function () { audioEl.muted = false; if (keep) audioEl.src = keep; });
      else { audioEl.pause(); audioEl.muted = false; if (keep) audioEl.src = keep; }
    } catch (e) {}
  }
  document.addEventListener("touchend", unlockAudio, { once: true, passive: true });
  document.addEventListener("click", unlockAudio, { once: true });

  function mediaSetup() {
    if (!("mediaSession" in navigator) || typeof MediaMetadata === "undefined") return;
    try {
      var name = (document.querySelector(".qh-latn") || {}).textContent || document.title;
      var rec = (window.QURAN_RECITERS || []).filter(function (r) {
        return String(r.id) === String(settings.reciter);
      })[0];
      navigator.mediaSession.metadata = new MediaMetadata({
        title: name,
        artist: rec ? (settings.lang === "en" ? rec.en : rec.ar) : "",
        album: "The Quran"
      });
      var set = function (a, fn) { try { navigator.mediaSession.setActionHandler(a, fn); } catch (e) {} };
      set("play", function () { var pr = audioEl.play(); if (pr && pr.catch) pr.catch(function () {}); });
      set("pause", function () { audioEl.pause(); });
      set("seekbackward", function () { audioEl.currentTime = Math.max(0, audioEl.currentTime - 10); });
      set("seekforward", function () { audioEl.currentTime = Math.min(audioEl.duration || 1e9, audioEl.currentTime + 10); });
      set("nexttrack", function () {
        var a = document.querySelector(".pnav.next, a.pnav[rel=next], .pager a:last-child");
        if (a && a.href) location.href = a.href;
      });
      set("previoustrack", function () {
        var a = document.querySelector(".pnav.prev, a.pnav[rel=prev], .pager a:first-child");
        if (a && a.href) location.href = a.href;
      });
    } catch (e) {}
  }

  function stopAudio() {
    if (audioEl) {
      audioEl.volume = 0;
      audioEl.pause();
      setTimeout(function () { if (audioEl.paused) audioEl.volume = 1; }, 90);
    }
    playingKey = null;
    queue = null;
    continuous = false;
    if (repeatState) { repeatState = null; hideRepInd(); stopRepTimer(); }
    saveAudioState(null, false);
    $$(".ayah.playing").forEach(function (a) { a.classList.remove("playing"); });
    var bar = document.getElementById("playSurah");
    if (bar) bar.classList.remove("on");
  }

  if (audioEl) {
    audioEl.addEventListener("loadedmetadata", function () {
      if (pendingSeek != null) {
        try { audioEl.currentTime = pendingSeek; } catch (e) {}
        pendingSeek = null;
      }
    });
    audioEl.addEventListener("timeupdate", function () {
      if (audioEl.paused) return;
      if (!segEnd) {
        // one continuous file: keep the highlight on the ayah being recited
        if (!continuous) return;
        var k = keyAt(audioEl.currentTime);
        if (repeatState && k) {
          if (repeatState.keys.indexOf(k) < 0) {
            if (repeatState.left > 0) {
              repeatState.left--;
              var fk = repeatState.keys[0];
              showRepInd(fk);
              seekToKey(fk);
              return;
            }
            hideRepInd();
            repeatState = null;
            stopAudio();
            return;
          }
        }
        if (k && k !== playingKey) {
          playingKey = k;
          $$(".ayah.playing").forEach(function (a) { a.classList.remove("playing"); });
          var el = verseByKey(k);
          if (el) {
            el.classList.add("playing");
            // the page follows the reciter unless the reader has just scrolled
            if (nowMs() - userTouchAt > 4000) {
              try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { el.scrollIntoView(); }
            }
          }
        }
        return;
      }
      if (startedAt && nowMs() - startedAt < 500) return;   // let the ayah settle first
      if (audioEl.currentTime >= segEnd) {
        segEnd = 0;
        if (!queue || !queue.length) { if (tryRepeat()) return; stopAudio(); return; }
        audioEl.volume = 0;   // silent hand-off: no click between ayat
        playVerse(queue.shift(), { scroll: true, keepContinuous: true });
      }
    });
    audioEl.addEventListener("ended", function () {
      segEnd = 0;
      if (singleVerse) { singleVerse = false; stopAudio(); return; }
      if (repeatState && repeatState.perAyah) { repAdvance(); return; }
      if (repeatState) { repTick(true); return; }
      // one file per surah: the end of the file is the end of the surah, so the
      // recitation carries on with the first ayah of the next surah
      if (continuous) { goNextSurahAudio(); return; }
      if (!queue || !queue.length) { if (tryRepeat()) return; stopAudio(); return; }
      var next = queue.shift();
      playVerse(next, { scroll: true });
    });
  }

  /* ---------------------------------------------------------------- reciters */

  /* ---------------------------------------------------------------- interface languages */
  var I18N = {
    ar: {
      siteTitle: "المصحف الشريف", tafsir: "تفسير", trans: "تراجم", wbw: "كلمة بكلمة", tadabbur: "تدبر الآية", study: "النحو والبلاغة", gharib: "معاني الغريب", asbab: "أسباب النزول", ahkam: "أحكام الآية", nasikh: "الناسخ والمنسوخ", amthal: "الأمثال", topics: "موضوعات السور", more: "لوحات الآية",
      similar: "آيات متشابهة", hadith: "حديث", reciter: "القارئ", settings: "الإعدادات",
      murattal: "مرتل", mujawwad: "مجود", reciters: "القراء",
      playRange: "نطاق التلاوة", juzWord: "الجزء", hizbWord: "الحزب", pagesTitle: "صفحات المصحف", mushafTitle: "المصحف", mushafCard: "اقرأ المصحف صفحة صفحة — ٦٠٤ صفحات", verses: "آية", rAll: "السورة كاملة", rOne: "آية واحدة", rRange: "من آية … لآية …", rAyah: "رقم الآية",
      arSize: "حجم الخط العربي", arFont: "الخط العربي", lit: "النقل الحرفي (لاتيني)",
      night: "الوضع الليلي", tajweed: "ألوان التجويد", readerMode: "وضع القارئ", translation: "الترجمة",
      surahs: "السور", juzs: "الأجزاء", hizbs: "الأحزاب", bookmarks: "المحفوظات", ulum: "علوم القرآن", khatma: "خطة ختمة", muajam: "معجم الألفاظ",
      allPages: "صفحات المصحف كاملة (٦٠٤)", srcNote: "النص العثماني: مصحف المدينة — مجمع الملك فهد، بخط KFGQPC حفص. التلاوات وتوقيتات الآيات من أرشيف التلاوات.",
      search: "ابحث في القرآن — بالعربي أو بالإنجليزي",
      page: "صفحة", juz: "الجزء", hizb: "الحزب", ayah: "آية", meccan: "مكية", medinan: "مدنية",
      playSurah: "تشغيل السورة", noAudio: "التلاوة غير متاحة لهذا القارئ",
      tapPlay: "اضغط تشغيل مرة أخرى لبدء الصوت", saved: "تم الحفظ", removed: "تم حذف الحفظ",
      copied: "تم النسخ", linkCopied: "تم نسخ الرابط", wbwOn: "الترجمة تحت كل كلمة: ظاهرة",
      trHide: "إخفاء الترجمة", trShow: "إظهار الترجمة", trShowLbl: "إظهار الترجمة", scriptLbl: "الرسم", scrAuto: "تلقائي (حسب اللغة)", scrHint: "الرسم الإندوباكي — يظهر في وضع الأردو، أو لو اخترته بنفسك", trHidden: "الترجمة مخفية", trShown: "الترجمة ظاهرة",
      playOne: "تشغيل الآية دي بس", shareVerse: "مشاركة الآية", copyVerse: "نسخ الآية", bmVerse: "حفظ الآية", playVerse: "تشغيل الآية",
      wbwOff: "الترجمة تحت كل كلمة: مخفية", reciterNow: "القارئ: ",
      moreLink: "نسخ رابط الآية", moreCopy: "نسخ الآية مع الترجمة", morePlay: "تشغيل من هذه الآية",
      allTrans: "كل التراجم", loading: "جارٍ التحميل…", noTafsir: "لا يوجد تفسير لهذه الآية في هذا المصدر.",
      tafsirFail: "تعذّر تحميل التفسير الآن. جرّب مرة أخرى بعد قليل.",
      simTitle: "آيات بتشابه في اللفظ", simNone: "لا توجد آيات متشابهة مسجّلة لهذه الآية.",
      simNotYet: "الآيات المتشابهة غير منشورة لهذه السورة بعد."
    },
    en: {
      siteTitle: "The Quran", tafsir: "Tafsir", trans: "Translations", wbw: "Word by word", tadabbur: "Tadabbur", study: "Grammar & rhetoric", gharib: "Difficult words", asbab: "Occasion of revelation", ahkam: "Rulings of the verse", nasikh: "Abrogation", amthal: "Parables", topics: "Surah topics", more: "Verse panels",
      similar: "Similar verses", hadith: "Hadith", reciter: "Reciter", settings: "Settings",
      murattal: "Murattal", mujawwad: "Mujawwad", reciters: "Reciters",
      playRange: "Recitation range", juzWord: "Juz", hizbWord: "Hizb", pagesTitle: "Mushaf pages", mushafTitle: "The Mushaf", mushafCard: "Read the mushaf page by page — 604 pages", verses: "verses", rAll: "Whole surah", rOne: "Single ayah", rRange: "From ayah … to ayah", rAyah: "Ayah number",
      arSize: "Arabic size", arFont: "Arabic font", lit: "Transliteration",
      night: "Night mode", tajweed: "Tajweed colours", readerMode: "Reader mode", translation: "Translation",
      surahs: "Surahs", juzs: "Juz", hizbs: "Hizb", bookmarks: "Bookmarks", ulum: "Quranic sciences", khatma: "Khatma plan", muajam: "Word lexicon",
      allPages: "All 604 mushaf pages", srcNote: "Uthmani text: Madinah Mushaf — King Fahd Complex, KFGQPC Hafs font. Recitations and ayah timings from the Recitations Archive.",
      search: "Search the Quran — Arabic or English",
      page: "Page", juz: "Juz", hizb: "Hizb", ayah: "verses", meccan: "Meccan", medinan: "Medinan",
      playSurah: "Play this surah", noAudio: "No recitation for this reciter",
      tapPlay: "Tap play again to start the audio", saved: "Bookmarked", removed: "Bookmark removed",
      copied: "Copied", linkCopied: "Link copied", wbwOn: "Word by word: on",
      trHide: "Hide the translation", trShow: "Show the translation", trShowLbl: "Show translation", scriptLbl: "Script", scrAuto: "Auto (by language)", scrHint: "IndoPak script — shown in Urdu mode, or when you pick it here", trHidden: "Translation hidden", trShown: "Translation shown",
      playOne: "Play this verse only", shareVerse: "Share", copyVerse: "Copy the verse", bmVerse: "Bookmark", playVerse: "Play from this verse",
      wbwOff: "Word by word: off", reciterNow: "Reciter: ",
      moreLink: "Copy link", moreCopy: "Copy with translation", morePlay: "Play from this verse",
      allTrans: "All translations", loading: "Loading…", noTafsir: "No tafsir for this verse in this source.",
      tafsirFail: "Could not load the tafsir right now. Please try again.",
      simTitle: "Verses with similar wording", simNone: "No similar-worded verses listed for this verse.",
      simNotYet: "Similar verses are not published for this surah yet."
    },
    ur: {
      siteTitle: "قرآن کریم", tafsir: "تفسیر", trans: "تراجم", wbw: "لفظ بہ لفظ", tadabbur: "تدبرِ آیت", study: "نحو و بلاغت", gharib: "مشکل الفاظ", asbab: "نزول کا سبب", ahkam: "آیت کے احکام", nasikh: "ناسخ و منسوخ", amthal: "امثال", topics: "سورت کے موضوعات", more: "آیت کے پینل",
      similar: "ملتی جلتی آیات", hadith: "حدیث", reciter: "قاری", settings: "ترتیبات",
      murattal: "مرتل", mujawwad: "مجود", reciters: "قاری",
      playRange: "تلاوت کی حد", juzWord: "پارہ", hizbWord: "حزب", pagesTitle: "مصحف کے صفحات", mushafTitle: "مصحف", mushafCard: "مصحف صفحہ بہ صفحہ پڑھیں — ٦٠٤ صفحات", verses: "آیات", rAll: "پوری سورت", rOne: "ایک آیت", rRange: "آیت … سے آیت … تک", rAyah: "آیت نمبر",
      arSize: "عربی متن کا سائز", arFont: "عربی فونٹ", lit: "ٹرانسلیٹریشن",
      night: "رات کا موڈ", tajweed: "تجوید کی رنگت", readerMode: "ریڈر موڈ", translation: "ترجمہ",
      surahs: "سورتیں", juzs: "پارے", hizbs: "احزاب", bookmarks: "محفوظات", ulum: "قرآنی علوم", khatma: "ختمہ کا منصوبہ", muajam: "الفاظ کا معجم",
      allPages: "مصحف کے تمام 604 صفحات", srcNote: "عثمانی متن: مدینہ مصحف — مجمع الملک فہد، KFGQPC حفص خط۔ تلاوتیں اور آیات کے اوقات تلاوت آرکائیو سے۔",
      search: "قرآن میں تلاش کریں — عربی یا اردو",
      page: "صفحہ", juz: "پارہ", hizb: "حزب", ayah: "آیات", meccan: "مکی", medinan: "مدنی",
      playSurah: "سورت چلائیں", noAudio: "اس قاری کی تلاوت دستیاب نہیں",
      tapPlay: "صوت شروع کرنے کے لیے دوبارہ پلے دبائیں", saved: "محفوظ ہو گیا", removed: "محفوظات سے ہٹا دیا",
      copied: "کاپی ہو گیا", linkCopied: "لنک کاپی ہو گیا", wbwOn: "لفظ بہ لفظ: آن",
      trHide: "ترجمہ چھپائیں", trShow: "ترجمہ دکھائیں", trShowLbl: "ترجمہ دکھائیں", scriptLbl: "رسم الخط", scrAuto: "خودکار (زبان کے مطابق)", scrHint: "انڈوپاک رسم الخط", trHidden: "ترجمہ چھپا ہوا ہے", trShown: "ترجمہ دکھائی ہے",
      playOne: "صرف یہ آیت چلائیں", shareVerse: "آیت شیئر کریں", copyVerse: "آیت کاپی کریں", bmVerse: "آیت محفوظ کریں", playVerse: "آیت چلائیں",
      wbwOff: "لفظ بہ لفظ: آف", reciterNow: "قاری: ",
      moreLink: "آیت کا لنک کاپی کریں", moreCopy: "آیت اور ترجمہ کاپی کریں", morePlay: "اسی آیت سے چلائیں",
      allTrans: "تمام تراجم", loading: "لوڈ ہو رہا ہے…", noTafsir: "اس آیت کا ترجمہ/تفسیر دستیاب نہیں۔",
      tafsirFail: "تفسیر ابھی لوڈ نہیں ہو سکی۔ دوبارہ کوشش کریں۔",
      simTitle: "ملتی جلتی آیات", simNone: "اس آیت کے لیے کوئی ملتی جلتی آیت درج نہیں۔",
      simNotYet: "اس سورت کے لیے ملتی جلتی آیات ابھی شائع نہیں ہوئیں۔"
    }
  };
  /* The tajweed legend and the range labels are interface text, not scripture:
     they follow the interface language like every other label. */
  var TJ = {
    ar: { tjGhunnah: "غنة", tjIkhafa: "إخفاء", tjIkhafaShafawi: "إخفاء شفوي", tjIdghamGhunnah: "إدغام بغنة", tjIdghamWoGhunnah: "إدغام بغير غنة", tjIqlab: "إقلاب", tjQalaqah: "قلقلة", tjMaddaNormal: "مد طبيعي", tjMaddaPermissible: "مد جائز", tjMaddaNecessary: "مد لازم", tjHamWasl: "همزة وصل", tjLaamShamsiyah: "لام شمسية", rFrom: "من", rTo: "إلى" },
    en: { tjGhunnah: "Ghunnah", tjIkhafa: "Ikhfa", tjIkhafaShafawi: "Ikhfa shafawi", tjIdghamGhunnah: "Idgham with ghunnah", tjIdghamWoGhunnah: "Idgham without ghunnah", tjIqlab: "Iqlab", tjQalaqah: "Qalqalah", tjMaddaNormal: "Natural madd", tjMaddaPermissible: "Permissible madd", tjMaddaNecessary: "Necessary madd", tjHamWasl: "Hamzat wasl", tjLaamShamsiyah: "Sun-letter lam", rFrom: "From", rTo: "To" },
    ur: { tjGhunnah: "غنہ", tjIkhafa: "اخفاء", tjIkhafaShafawi: "اخفاء شفوی", tjIdghamGhunnah: "ادغام بغنہ", tjIdghamWoGhunnah: "ادغام بغیر غنہ", tjIqlab: "اقلاب", tjQalaqah: "قلقلہ", tjMaddaNormal: "مد طبعی", tjMaddaPermissible: "مد جائز", tjMaddaNecessary: "مد لازم", tjHamWasl: "ہمزۃ وصل", tjLaamShamsiyah: "لام شمسیہ", rFrom: "سے", rTo: "تک" }
  };
  function t(key) {
    var d = I18N[settings.lang || "ar"] || I18N.ar;
    var j = TJ[settings.lang || "ar"] || TJ.ar;
    return d[key] || j[key] || I18N.ar[key] || "";
  }
  var AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function toAr(n) {
    return String(n).split("").map(function (c) { return AR_DIGITS[+c] || c; }).join("");
  }
  function num(n) { return (settings.lang || "ar") === "ar" ? toAr(n) : String(n); }
  var LAT_DIGITS = "0123456789";
  function toLatinDigits(s) {
    return s.replace(/[\u0660-\u0669]/g, function (c) { return LAT_DIGITS.charAt(c.charCodeAt(0) - 0x0660); });
  }
  /* Typed number boxes cannot show Arabic-Indic digits on their own, so the
     repeat panel uses text boxes with a numeric keypad: the value is shown in
     the interface language and read back as Latin digits. */
  function parseNum(el) {
    var v = toLatinDigits(el.value || "").replace(/[^0-9]/g, "");
    return v ? +v : 0;
  }
  function localizeInput(el) {
    var raw = toLatinDigits(el.value || "").replace(/[^0-9]/g, "");
    var s = raw ? num(+raw) : "";
    if (el.value !== s) el.value = s;
  }
  /* Every number on the page follows the interface language: Arabic-Indic
     digits in Arabic, Latin digits in English and Urdu. The ayah numbers,
     page numbers and list numbering are baked into the page as Arabic-Indic,
     so they are rewritten in place whenever the language changes. */
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1 };
  var AR_WORD = { Juz: "\u0627\u0644\u062c\u0632\u0621 ", Hizb: "\u0627\u0644\u062d\u0632\u0628 ", Surah: "\u0633\u0648\u0631\u0629 " };
  var HAS_DIGIT = /[0-9\u0660-\u0669]/;
  function numLocaleIn(el, latin) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var t = n.nodeValue, u = latin ? toLatinDigits(t)
        : t.replace(/[0-9]/g, function (c) { return AR_DIGITS[+c]; });
      if (u !== t) n.nodeValue = u;
    }
    var lab = el.getAttribute && el.getAttribute("aria-label");
    if (lab) {
      var nl = latin ? toLatinDigits(lab) : lab.replace(/[0-9]/g, function (c) { return AR_DIGITS[+c]; });
      if (nl !== lab) el.setAttribute("aria-label", nl);
    }
  }
  function applyNumLocale() {
    var latin = (settings.lang || "ar") !== "ar";
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, batch = [];
    while ((n = w.nextNode())) {
      var el = n.parentElement;
      if (!el || SKIP_TAGS[el.tagName]) continue;
      var t = n.nodeValue;
      if (!HAS_DIGIT.test(t)) continue;
      var u;
      if (latin) {
        u = toLatinDigits(t);
      } else {
        u = t.replace(/[0-9]/g, function (c) { return AR_DIGITS[+c]; });
        u = u.replace(/\b(Juz|Hizb|Surah)\s+([\u0660-\u0669]+)/g, function (m, wd, nn) {
          return (AR_WORD[wd] || wd) + nn;
        });
      }
      if (u !== t) batch.push([n, u]);
    }
    for (var i = 0; i < batch.length; i++) batch[i][0].nodeValue = batch[i][1];
    ["rpFrom", "rpTo", "rpCount"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) localizeInput(el);
    });
    $$("[aria-label]").forEach(function (el) {
      var lab = el.getAttribute("aria-label");
      if (!lab || !HAS_DIGIT.test(lab)) return;
      var nl = latin ? toLatinDigits(lab) : lab.replace(/[0-9]/g, function (c) { return AR_DIGITS[+c]; });
      if (nl !== lab) el.setAttribute("aria-label", nl);
    });
  }

  /* One short line: juz, hizb, verse count, where it was revealed, and the
     pages last. A range of numbers is kept in one piece so the page order is
     never read backwards in the Arabic line. */
  function range(a, b) {
    return a === b ? String(num(a)) : '<bdi dir="ltr">' + num(a) + "–" + num(b) + "</bdi>";
  }
  function metaText(el) {
    var d = el.dataset;
    var parts = [];
    if (d.juz) parts.push(t("juz") + " " + range(d.juz.split(",")[0], d.juz.split(",").slice(-1)[0]));
    if (d.hizb) parts.push(t("hizb") + " " + range(d.hizb.split(",")[0], d.hizb.split(",").slice(-1)[0]));
    parts.push(num(d.count) + " " + t("ayah"));
    parts.push(d.place === "meccan" ? t("meccan") : t("medinan"));
    if (d.page) parts.push(t("page") + " " + range(d.page, d.pagelast || d.page));
    // one fact per chip: a chip never breaks across lines, so no orphaned "Juz" / "1"
    return parts.map(function (x) { return '<span class="qchip">' + x + "</span>"; }).join("");
  }
  /* Static blocks that were written into the page in Arabic only: the juz and
     hizb tiles, the mushaf-pages link and the source note. They follow the
     interface language too, numbers included. */
  var TILE_WORD = { ar: { juz: "\u0627\u0644\u062c\u0632\u0621 ", hizb: "\u0627\u0644\u062d\u0632\u0628 " },
                    en: { juz: "Juz ", hizb: "Hizb " },
                    ur: { juz: "\u067e\u0627\u0631\u06c1 ", hizb: "\u062d\u0632\u0628 " } };
  function localizeStatic() {
    var lang = settings.lang || "ar";
    var w = TILE_WORD[lang] || TILE_WORD.ar;
    $$(".jtile").forEach(function (el) {
      var m = /\/quran\/(juz|hizb)\/(\d+)\//.exec(el.getAttribute("href") || "");
      if (!m) return;
      var kind = m[1], n = +m[2];
      el.textContent = (kind === "juz" ? w.juz : w.hizb) + (lang === "ar" ? toAr(n) : String(n));
    });
  }
  function applyLang() {
    var lang = settings.lang || "ar";
    var dict = I18N[lang] || I18N.ar;
    document.documentElement.setAttribute("lang", lang === "en" ? "en" : (lang === "ur" ? "ur" : "ar"));
    document.documentElement.setAttribute("dir", "rtl");
    document.body.classList.toggle("lang-ur", lang === "ur");
    document.body.classList.toggle("lang-en", lang === "en");
    var tjd = TJ[lang] || TJ.ar;
    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = dict[k] || tjd[k];
      if (v) el.textContent = v;
    });
    $$("[data-i18n-tab]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-tab");
      if (dict[k]) el.innerHTML = tabFace(k, dict[k] + (k === "more" ? " \u25be" : ""));
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (dict[k]) el.setAttribute("aria-label", dict[k]);
    });
    $$("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (dict[k]) el.setAttribute("placeholder", dict[k]);
    });
    $$(".qh-meta[data-count]").forEach(function (m) { m.innerHTML = metaText(m); });
    localizeStatic();
    applyNumLocale();
    var qi = document.getElementById("q");
    if (qi) { var rtl = lang === "ar" || lang === "ur"; qi.setAttribute("dir", rtl ? "rtl" : "ltr"); }
    var sel = document.getElementById("qlang");
    if (sel) sel.value = lang;
    if (document.getElementById("rcList")) buildReciterPanel();
    var rsel2 = document.getElementById("setReciter");
    if (rsel2) { rsel2.innerHTML = reciterOptions(false); rsel2.value = String(settings.reciter); }
    syncReciters();
  }
  var REFRESH_TR = null;   // set by initSurah: repaints every verse translation
  function wireLang(sel) {
    if (!sel) return;
    sel.value = settings.lang || "ar";
    sel.addEventListener("change", function () {
      var prev = settings.lang;
      settings.lang = sel.value;
      settings.langChosen = true;
      // The translation line follows the chosen interface language: Urdu shows an
      // Urdu translation, any other language puts the reader's own translation back.
      settings.pickedTrans = false;
      if (settings.lang === "ur") {
        if (translationLang(settings.trans) !== "urdu") {
          if (prev !== "ur") settings.prevTrans = settings.trans;
          settings.trans = 234;
        }
      } else if (translationLang(settings.trans) === "urdu") {
        settings.trans = settings.prevTrans || 20;
      }
      saveSettings();
      applySettings();
      applyLang();
      if (REFRESH_TR) REFRESH_TR();
    });
  }
  function translationLang(id) {
    var list = window.QURAN_TRANSLATIONS || [];
    for (var i = 0; i < list.length; i++) if (String(list[i].id) === String(id)) return list[i].lang || "english";
    return "english";
  }
  function translationOptions() {
    var list = window.QURAN_TRANSLATIONS || [];
    var groups = {}, order = [];
    list.forEach(function (t) {
      var l = t.lang || "english";
      if (!groups[l]) { groups[l] = []; order.push(l); }
      groups[l].push(t);
    });
    order.sort(function (a, b) {
      var rank = { english: 0, urdu: 1 };
      return (rank[a] === undefined ? 9 : rank[a]) - (rank[b] === undefined ? 9 : rank[b]);
    });
    return order.map(function (lang) {
      var label = lang === "urdu" ? "اردو" : (lang === "english" ? "English" : lang);
      return '<optgroup label="' + label + '">' + groups[lang].map(function (t) {
        return '<option value="' + t.id + '">' + t.name.replace(/</g, "&lt;") + "</option>";
      }).join("") + "</optgroup>";
    }).join("");
  }
  function reciterLabel(r) {
    var ar = r.ar || r.name;
    var lat = r.ar ? r.name : "";
    return ar + (lat ? "  ·  " + lat : "");
  }
  function reciterGroupLabel(g) {
    return g === "mujawwad" ? t("mujawwad") : t("murattal");
  }
  function reciterOptions(withLatin) {
    var list = window.QURAN_RECITERS || [];
    return ["murattal", "mujawwad"].map(function (g) {
      var items = list.filter(function (r) { return (r.group || "murattal") === g; });
      if (!items.length) return "";
      return '<optgroup label="' + reciterGroupLabel(g) + '">' + items.map(function (r) {
        var label = withLatin ? reciterLabel(r) : reciterDisplay(r);
        return '<option value="' + r.id + '">' + label.replace(/</g, "&lt;") + "</option>";
      }).join("") + "</optgroup>";
    }).join("");
  }
  function ensureReciter() {
    var list = window.QURAN_RECITERS || [];
    if (!list.length) return;
    for (var i = 0; i < list.length; i++) if (String(list[i].id) === String(settings.reciter)) return;
    settings.reciter = list[0].id;
  }
  function buildReciterPanel() {
    var panel = document.getElementById("rcList");
    if (!panel) return;
    var list = window.QURAN_RECITERS || [];
    var html = "";
    ["murattal", "mujawwad"].forEach(function (g) {
      var items = list.filter(function (r) { return (r.group || "murattal") === g; });
      if (!items.length) return;
      html += '<div class="rc-grp">' + reciterGroupLabel(g) + "</div>";
      items.forEach(function (r) {
        html += '<button type="button" class="rc-item" role="option" data-id="' + r.id + '" aria-selected="false">' +
          '<span class="rc-item-n">' + reciterDisplay(r).replace(/</g, "&lt;") + "</span></button>";
      });
    });
    panel.innerHTML = html;
    $$(".rc-item", panel).forEach(function (b) {
      b.addEventListener("click", function () {
        closeReciterPanel();
        pickReciter(parseInt(b.getAttribute("data-id"), 10));
      });
    });
    syncReciters();
  }
  function closeReciterPanel() {
    var panel = document.getElementById("rcList");
    var btn = document.getElementById("rcPick");
    if (panel) panel.hidden = true;
    if (btn) btn.setAttribute("aria-expanded", "false");
  }
  function pickReciter(id) {
    if (!id || id === settings.reciter) return;
    settings.reciter = id;
    saveSettings();
    syncReciters();
    if (playingKey) playVerse(playingKey, { scroll: false });
    toast(t("reciterNow") + reciterName(id));
  }
  function wireReciterPanel() {
    var btn = document.getElementById("rcPick");
    var panel = document.getElementById("rcList");
    if (!btn || !panel) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var on = panel.querySelector(".rc-item.on");
        if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest" });
      }
    });
    document.addEventListener("click", function (e) {
      if (!panel.hidden && !panel.contains(e.target) && e.target !== btn && !btn.contains(e.target)) closeReciterPanel();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeReciterPanel(); });
    buildReciterPanel();
  }
  function enMode() { return (settings.lang || "ar") === "en"; }
  function reciterDisplay(r) {
    if (!r) return "";
    return enMode() ? (r.name || r.ar) : (r.ar || r.name);
  }
  function reciterName(id) {
    var list = window.QURAN_RECITERS || [];
    for (var i = 0; i < list.length; i++) if (String(list[i].id) === String(id)) return reciterDisplay(list[i]);
    return "";
  }
  function syncReciters() {
    var el = document.getElementById("setReciter");
    if (el) el.value = String(settings.reciter);
    var nm = document.getElementById("rcName");
    if (nm) nm.textContent = reciterName(settings.reciter) || "";
    $$("#rcList .rc-item").forEach(function (b) {
      var on = String(b.getAttribute("data-id")) === String(settings.reciter);
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
  }
  function wireReciter(sel, withLatin) {
    if (!sel) return;
    sel.innerHTML = reciterOptions(withLatin);
    sel.value = String(settings.reciter);
    sel.addEventListener("change", function () {
      pickReciter(parseInt(sel.value, 10));   // switch reciter mid-playback, same ayah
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
        if (!t) { body.innerHTML = '<p class="muted">' + t("noTafsir") + '</p>'; return; }
        var arabic = (d.tafsir.language_name === "arabic");
        body.innerHTML = '<div class="' + (arabic ? "ar" : "") + '">' + sanitize(t) + "</div>";
      })
      .catch(function () {
        body.innerHTML = '<p class="muted">' + t("tafsirFail") + '</p>';
      });
  }

  /* Tadabbur: the verse's overall meaning, from the tafsir the site already
     carries, opened from its own button beside Tafsir. */
  function openTadabbur(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    var ar = (settings.lang || "ar") !== "en";
    panel.innerHTML = '<div class="tdb"><h4>' + (ar ? "تدبر الآية" : "Tadabbur") + " · " + ayah.dataset.k + "</h4>" +
      '<div class="tdb-s">' + (ar ? "المعنى الإجمالي" : "Overall meaning") + '</div>' +
      '<div class="tfbody tdb-b"><p class="muted">' + t("loading") + "</p></div></div>";
    var keep = settings.tafsir;
    settings.tafsir = ar ? 16 : 169;
    loadTafsir(ayah.dataset.k, $(".tdb-b", panel));
    settings.tafsir = keep;
  }
  /* Study sections: one panel, one list. A new section is a line in
     STUDY_META and its key in the data file; the panel builds itself. */
  var STUDY_META = {
    irab: { ar: "النحو", en: "Grammar", src: "إعراب الميسر" }
  };
  var studyCache = {};
  function studyLoad(s, a, cb) {
    var chunk = Math.floor(((+a || 1) - 1) / 10) + 1;
    var key = s + "-" + chunk;
    if (studyCache[key]) return cb(studyCache[key]);
    fetch("/quran/data/study/" + s + "-" + ("00" + chunk).slice(-3) + ".json")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { studyCache[key] = d; cb(d); })
      .catch(function () { cb(null); });
  }
  function studyBody(txt) {
    return String(txt).split(/\n{2,}/).map(function (p) {
      return "<p>" + p.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }
  /* Difficult words: the verse's rare words with their meaning, quoted from
     al-Muyassar fi Gharib al-Quran (King Fahd Complex). The English line for
     each word is the site's own word-by-word gloss, so nothing is invented. */
  var gharibCache = {};
  function stripDiac(x) {
    return String(x).replace(/[\u064b-\u0652\u0670\u06e1-\u06ed]/g, "")
      .replace(/[\u0623\u0625\u0622]/g, "\u0627").replace(/\u0649/g, "\u064a");
  }
  /* Occasion of revelation: the report as al-Wahidi recorded it, quoted as it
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
    panel.innerHTML = '<div class="gh"><h4>' + t("asbab") + " · " + kLabel(ayah) + "</h4>" +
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
  /* Legal rulings of the verse: three books of ahkam al-Quran, each quoted as
     it stands, each verse-keyed in its own source. The reader picks the book;
     the source line under the text names it. */
  /* A verse key shown in the interface's own digits. */
  function kLabel(ayah) {
    var q = String(ayah.dataset.k).split(":");
    return num(q[0]) + ":" + num(q[1]);
  }
  var AHKAM_BOOKS = [
    { id: "ibn-al-arabi", ar: "ابن العربي", en: "Ibn al-Arabi", src: "أحكام القرآن — ابن العربي" },
    { id: "al-jassas", ar: "الجصاص", en: "al-Jassas", src: "أحكام القرآن — الجصاص" },
    { id: "ibn-al-faras", ar: "ابن الفرس", en: "Ibn al-Faras", src: "أحكام القرآن — ابن الفرس" }
  ];
  var ahkamPick = "ibn-al-arabi";
  var ahkamCache = {};
  function openAhkam(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    var ar = (settings.lang || "ar") !== "en";
    var q = String(ayah.dataset.k).split(":");
    var s = ("00" + (+q[0])).slice(-3);
    panel.innerHTML = '<div class="gh"><h4>' + t("ahkam") + " · " + kLabel(ayah) + "</h4>" +
      '<div class="gh-i">' + (ar ? "أحكام الآية الفقهية، منقولة من المصادر المذكورة تحت." :
        "The legal rulings of this verse, quoted from the sources named below.") + "</div>" +
      '<div class="gh-bks"></div><div class="gh-b"><p class="muted">' + t("loading") + "</p></div></div>";
    var body = $(".gh-b", panel);
    $(".gh-bks", panel).setAttribute("dir", ar ? "rtl" : "ltr");
    var chips = [];
    AHKAM_BOOKS.forEach(function (bk) {
      var c = document.createElement("button");
      c.type = "button"; c.className = "gh-bk"; c.setAttribute("data-b", bk.id);
      c.textContent = ar ? bk.ar : bk.en;
      c.addEventListener("click", function () { show(bk.id); });
      $(".gh-bks", panel).appendChild(c);
      chips.push(c);
    });
    function show(id) {
      ahkamPick = id;
      chips.forEach(function (c) { c.classList.toggle("on", c.getAttribute("data-b") === id); });
      var bk = AHKAM_BOOKS.filter(function (b) { return b.id === id; })[0] || AHKAM_BOOKS[0];
      var ck = id + s;
      body.innerHTML = '<p class="muted">' + t("loading") + "</p>";
      function paint(d) {
        var txt = d && d.ayahs && (d.ayahs[q[1]] || d.ayahs[String(+q[1])]);
        if (!txt) {
          body.innerHTML = '<p class="muted">' + (ar ? "مفيش حكم مسجل للآية دي في المصدر ده." :
            "No ruling for this verse in this source.") + "</p>";
          return;
        }
        body.innerHTML = '<div class="gh-x">' + studyBody(txt) + "</div>" +
          '<div class="st-src">' + (ar ? "المصدر: " : "Source: ") + bk.src + "</div>";
      }
      if (ahkamCache[ck]) { paint(ahkamCache[ck]); return; }
      fetch("/quran/data/ahkam/" + id + "/" + s + ".json")
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (d) { ahkamCache[ck] = d; paint(d); })
        .catch(function () {
          body.innerHTML = '<p class="muted">' + (ar ? "تعذّر تحميل الأحكام." : "Could not load the rulings.") + "</p>";
        });
    }
    show(ahkamPick);
  }
  /* Abrogation: what Makki ibn Abi Talib recorded in al-Idah about this verse
     being abrogating or abrogated, quoted as it stands. */
  var nasikhCache = {};
  function openNasikh(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    var ar = (settings.lang || "ar") !== "en";
    var q = String(ayah.dataset.k).split(":");
    var s = ("00" + (+q[0])).slice(-3);
    panel.innerHTML = '<div class="gh"><h4>' + t("nasikh") + " · " + kLabel(ayah) + "</h4>" +
      '<div class="gh-i">' + (ar ? "ما قيل في نسخ هذه الآية أو نسخها بغيرها، منقولًا من المصدر المذكور تحت." :
        "What the source named below records about this verse abrogating or being abrogated.") + "</div>" +
      '<div class="gh-b"><p class="muted">' + t("loading") + "</p></div></div>";
    var body = $(".gh-b", panel);
    function paint(d) {
      var txt = d && d.ayahs && (d.ayahs[q[1]] || d.ayahs[String(+q[1])]);
      if (!txt) {
        body.innerHTML = '<p class="muted">' + (ar ? "مفيش كلام في الناسخ والمنسوخ للآية دي." : "No abrogation entry for this verse.") + "</p>";
        return;
      }
      body.innerHTML = '<div class="gh-x">' + studyBody(txt) + "</div>" +
        '<div class="st-src">' + (ar ? "المصدر: " : "Source: ") + "الإيضاح لناسخ القرآن ومنسوخه — مكي بن أبي طالب" + "</div>";
    }
    if (nasikhCache[s]) { paint(nasikhCache[s]); return; }
    fetch("/quran/data/nasikh/" + s + ".json")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { nasikhCache[s] = d; paint(d); })
      .catch(function () {
        body.innerHTML = '<p class="muted">' + (ar ? "تعذّر تحميل الناسخ والمنسوخ." : "Could not load the abrogation entry.") + "</p>";
      });
  }
  /* Parables: the verses whose own wording carries the word mathal, shown with
     Ibn Kathir's commentary on them from the same tafsir source the Tafsir tab
     uses. Nothing is written by the site. */
  var amthalCache = {};
  function openAmthal(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    var ar = (settings.lang || "ar") !== "en";
    var q = String(ayah.dataset.k).split(":");
    var s = ("00" + (+q[0])).slice(-3);
    panel.innerHTML = '<div class="gh"><h4>' + t("amthal") + " · " + kLabel(ayah) + "</h4>" +
      '<div class="gh-i">' + (ar ? "الآيات التي فيها لفظ المثل، ومعها كلام ابن كثير عليها، منقولًا من المصدر المذكور تحت." :
        "The verses whose wording carries the word parable, with Ibn Kathir on them, quoted from the source named below.") + "</div>" +
      '<div class="gh-b"><p class="muted">' + t("loading") + "</p></div></div>";
    var body = $(".gh-b", panel);
    function paint(d) {
      var list = (d && d.verses) || [];
      var here = list.indexOf(+q[1]) >= 0;
      var html = "";
      if (here) {
        html += '<div class="tfbody am-b"><p class="muted">' + t("loading") + "</p></div>";
      } else {
        html += '<p class="muted">' + (ar ? "الآية دي مش من آيات الأمثال. أمثال السورة:" :
          "This verse is not one of the parables. The parables in this surah:") + "</p>";
        html += '<div class="gh-links">' + list.map(function (n) {
          return '<a href="#a' + q[0] + "-" + n + '">' + num(n) + "</a>";
        }).join("") + "</div>";
      }
      html += '<div class="st-src">' + (ar ? "المصدر: " : "Source: ") + "تفسير ابن كثير" + "</div>";
      body.innerHTML = html;
      if (here) {
        var keep = settings.tafsir;
        settings.tafsir = ar ? 14 : 169;
        loadTafsir(ayah.dataset.k, $(".am-b", panel));
        settings.tafsir = keep;
      }
    }
    if (amthalCache[s]) { paint(amthalCache[s]); return; }
    fetch("/quran/data/amthal/" + s + ".json")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var sd = surahData && surahData.n === +q[0] ? surahData : null;
        if (sd && sd.name && !d.name) d.name = sd.name;
        amthalCache[s] = d; paint(d);
      })
      .catch(function () {
        body.innerHTML = '<p class="muted">' + (ar ? "مفيش أمثال مسجلة للسورة دي." : "No parables recorded for this surah.") + "</p>";
      });
  }
  /* Surah topics: the printed topical division that covers this verse, quoted
     with the book it comes from. */
  var topicsCache = {};
  function openTopics(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    var ar = (settings.lang || "ar") !== "en";
    var q = String(ayah.dataset.k).split(":");
    var s = ("00" + (+q[0])).slice(-3);
    panel.innerHTML = '<div class="gh"><h4>' + t("topics") + " · " + kLabel(ayah) + "</h4>" +
      '<div class="gh-i">' + (ar ? "الموضوع الذي وقعت فيه الآية في التقسيم الموضوعي المطبوع، منقولًا كما هو." :
        "The topic this verse falls under in the printed topical division, quoted as it stands.") + "</div>" +
      '<div class="gh-b"><p class="muted">' + t("loading") + "</p></div></div>";
    var body = $(".gh-b", panel);
    function paint(d) {
      var n = +q[1];
      var list = ((d && d.topics) || []).filter(function (x) { return n >= x.from && n <= x.to; });
      if (!list.length) {
        body.innerHTML = '<p class="muted">' + (ar ? "مفيش موضوع مسجل للآية دي." : "No topic recorded for this verse.") + "</p>";
        return;
      }
      var html = list.map(function (x) {
        var range = x.from === x.to ? num(x.from) : num(x.from) + "–" + num(x.to);
        return '<div class="tp-i"><div class="tp-t">' + x.topic + '</div>' +
          '<div class="tp-r">' + (ar ? "الآيات " : "Verses ") + range +
          (x.category ? ' · <span class="tp-c">' + x.category + "</span>" : "") + "</div></div>";
      }).join("");
      body.innerHTML = '<div class="tp-b">' + html + "</div>" +
        '<div class="st-src">' + (ar ? "المصدر: " : "Source: ") +
        "التقسيم الموضوعي لآيات القرآن الكريم — من كتاب «التفسير الموضوعي للحافظ المتقن مع أسباب النزول وشرح المفردات»، دار غار حراء، دمشق (جدول مطبوع أسفل كل صفحة)" + "</div>";
    }
    if (topicsCache[s]) { paint(topicsCache[s]); return; }
    fetch("/quran/data/topics/" + s + ".json")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { topicsCache[s] = d; paint(d); })
      .catch(function () {
        body.innerHTML = '<p class="muted">' + (ar ? "تعذّر تحميل الموضوعات." : "Could not load the topics.") + "</p>";
      });
  }
  function openGharib(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    var ar = (settings.lang || "ar") !== "en";
    var q = String(ayah.dataset.k).split(":");
    var s = ("00" + (+q[0])).slice(-3);
    panel.innerHTML = '<div class="gh"><h4>' + t("gharib") + " · " + kLabel(ayah) + "</h4>" +
      '<div class="gh-i">' + (ar ? "معاني الكلمات الغريبة في هذه الآية، منقولة من المصدر المذكور تحت." :
        "The difficult words of this verse, quoted from the source named below.") + "</div>" +
      '<div class="gh-b"><p class="muted">' + t("loading") + "</p></div></div>";
    var body = $(".gh-b", panel);
    function paint(d) {
      var txt = d && d.ayahs && d.ayahs[q[1]];
      if (!txt) {
        body.innerHTML = '<p class="muted">' + (ar ? "مفيش معاني غريب مسجلة للآية دي." : "No entry for this verse.") + "</p>";
        return;
      }
      var html = '<div class="gh-x">' + studyBody(txt) + "</div>";
      // English gloss per quoted word, from the verse's own word-by-word data
      var words = [];
      var re = /\uFD3F([^\uFD3E]+)\uFD3E/g, m;
      while ((m = re.exec(txt))) words.push(stripDiac(m[1]).trim());
      loadSurah().then(function (sd) {
        var v = null;
        for (var i = 0; i < sd.verses.length; i++) if (sd.verses[i].k === ayah.dataset.k) { v = sd.verses[i]; break; }
        var map = {};
        if (v && v.w) v.w.forEach(function (w) { if (w && w[0]) map[stripDiac(w[0]).trim()] = w[1] || ""; });
        var rows = [];
        words.forEach(function (w) {
          var g = map[w];
          if (!g) {
            var k2 = Object.keys(map).filter(function (k) { return k.indexOf(w) >= 0 || w.indexOf(k) >= 0; })[0];
            if (k2) g = map[k2];
          }
          if (g && rows.indexOf(w) < 0) rows.push(w);
          if (g && rows.indexOf(w) >= 0) map["#" + w] = g;
        });
        if (rows.length) {
          html += '<div class="gh-en"><div class="gh-t">' + (ar ? "وبالإنجليزي (من كلمة بكلمة)" : "In English (word by word)") + "</div>" +
            rows.map(function (w) { return '<div class="gh-r"><span class="gh-w">' + w + "</span><span class=\"gh-g\">" + map["#" + w] + "</span></div>"; }).join("") + "</div>";
        }
        html += '<div class="st-src">' + (ar ? "المصدر: " : "Source: ") + "الميسر في غريب القرآن — مجمع الملك فهد لطباعة المصحف الشريف" + "</div>";
        body.innerHTML = html;
      });
    }
    if (gharibCache[s]) { paint(gharibCache[s]); return; }
    fetch("/quran/data/gharib/" + s + ".json")
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { gharibCache[s] = d; paint(d); })
      .catch(function () {
        body.innerHTML = '<p class="muted">' + (ar ? "تعذّر تحميل معاني الغريب." : "Could not load the word meanings.") + "</p>";
      });
  }
  function openStudy(ayah, panel, btn) {
    if (btn.classList.contains("on")) { closePanels(ayah, null); return; }
    closePanels(ayah, btn);
    btn.classList.add("on");
    panel.hidden = false;
    var ar = (settings.lang || "ar") !== "en";
    var q = String(ayah.dataset.k).split(":");
    panel.innerHTML = '<div class="st"><h4>' + (ar ? "النحو والبلاغة" : "Grammar and rhetoric") + " · " + ayah.dataset.k +
      '</h4><div class="st-body"><p class="muted">' + t("loading") + "</p></div></div>";
    var body = $(".st-body", panel);
    studyLoad(+q[0], +q[1], function (d) {
      var rec = d && d.ayahs && d.ayahs[q[1]];
      if (!rec) {
        body.innerHTML = '<p class="muted">' + (ar ? "مفيش نص لهذه الآية في المصدر." : "No entry for this verse in the source.") + "</p>";
        return;
      }
      var html = "";
      var meta = (d && d.sections) || {};
      var order = Object.keys(STUDY_META).concat(Object.keys(meta).filter(function (k) { return !STUDY_META[k]; }));
      order.forEach(function (k) {
        if (!rec[k]) return;
        var m = meta[k] || STUDY_META[k] || {};
        var title = ar ? (m.ar || m.en || k) : (m.en || m.ar || k);
        var src = m.src || "";
        html += '<div class="st-sec"><div class="st-t">' + title + '</div><div class="st-x">' +
          studyBody(rec[k]) + '</div>' + (src ? '<div class="st-src">' + (ar ? "المصدر: " : "Source: ") + src + "</div>" : "") + '</div>';
      });
      body.innerHTML = html || '<p class="muted">' + (ar ? "مفيش نص لهذه الآية." : "No entry for this verse.") + "</p>";
    });
  }

  /* The verse actions bar is two rows: one row that is always on screen and a
     "more" list behind a single button. A tab shows in the visible row only if
     its key is listed in VISIBLE_TABS; every other tab, including any added
     later, falls into the "more" list by default. */
  var VISIBLE_TABS = [];   // every tab lives in the ⋯ menu; the row under the ayah stays empty
  /* Order of the "more" list. Every section is listed here in the order the
     sheikh set; a section only appears once it is actually built. */
  var MORE_ORDER = ["tafsir", "trans", "wbw", "similar", "tadabbur", "study", "asbab", "ahkam", "nasikh", "amthal", "topics", "waqf", "gharib", "similar", "card", "plan"];
  var TAB_ICON = {
    study: '<path d="M4 19.5l1.6-4.6L15.8 4.7a1.8 1.8 0 0 1 2.5 0l1 1a1.8 1.8 0 0 1 0 2.5L9.1 18.4z"/><path d="M14.6 6.1l3.3 3.3"/>',
    asbab: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 1.8"/>',
    ahkam: '<path d="M12 4v16M6 8h12M8 8l-3 6h6zM16 8l-3 6h6z"/>',
    nasikh: '<path d="M6 9h11M14 6l3 3-3 3"/><path d="M18 15H7M10 12l-3 3 3 3"/>',
    amthal: '<path d="M12 4.5 20 19H4z"/><path d="M12 10v4M12 16.5v.5"/>',
    topics: '<path d="M4 6h16M4 12h10M4 18h13"/>',
    waqf: '<path d="M9 5v14M15 5v14"/>',
    gharib: '<circle cx="12" cy="12" r="8"/><path d="M9.8 9.6a2.3 2.3 0 1 1 3.2 2.1c-.7.3-1 .9-1 1.6v.4"/><circle cx="12" cy="17" r=".9" fill="currentColor" stroke="none"/>',
    similar: '<rect x="4" y="6" width="11" height="12" rx="2"/><path d="M9 6V4h11v12h-2"/>',
    card: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M7 10.5h5M7 14h3"/>',
    plan: '<path d="M4.5 7l2 2 3.5-3.5M4.5 15l2 2 3.5-3.5M13 8h6M13 16h6"/>',
    trans: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.2 2.4 2.2 13.6 0 16M12 4c-2.2 2.4-2.2 13.6 0 16"/>'
  };
  function tabIcon(key) {
    var d = TAB_ICON[key];
    if (!d) return "";
    return '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>";
  }
  function tabFace(key, label) {
    return tabIcon(key) + '<span class="tab-t">' + label + "</span>";
  }
  function addTab(tabs, key) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "tab";
    b.setAttribute("data-t", key); b.setAttribute("data-i18n-tab", key);
    b.innerHTML = tabFace(key, t(key));
    return b;
  }
  function initTadabbur() {
    Array.prototype.forEach.call(document.querySelectorAll(".ay-tabs"), function (tabs) {
      if (tabs.dataset.built === "1") return;
      tabs.dataset.built = "1";
      if (!tabs.querySelector('[data-t="tadabbur"]')) {
        var b = addTab(tabs, "tadabbur");
        b.addEventListener("click", function () {
          var ayah = b.closest(".ayah");
          if (ayah) openTadabbur(ayah, ayah.querySelector(".ay-panel"), b);
        });
        var tf = tabs.querySelector('[data-t="tafsir"]');
        if (tf && tf.nextSibling) tabs.insertBefore(b, tf.nextSibling); else tabs.appendChild(b);
      }
      if (!tabs.querySelector('[data-t="study"]')) {
        var g = addTab(tabs, "study");
        g.addEventListener("click", function () {
          var ayah = g.closest(".ayah");
          if (ayah) openStudy(ayah, ayah.querySelector(".ay-panel"), g);
        });
        tabs.appendChild(g);
      }
      if (!tabs.querySelector('[data-t="gharib"]')) {
        var gh = addTab(tabs, "gharib");
        gh.addEventListener("click", function () {
          var ayah = gh.closest(".ayah");
          if (ayah) openGharib(ayah, ayah.querySelector(".ay-panel"), gh);
        });
        tabs.appendChild(gh);
      }
      if (!tabs.querySelector('[data-t="asbab"]')) {
        var ab = addTab(tabs, "asbab");
        ab.addEventListener("click", function () {
          var ayah = ab.closest(".ayah");
          if (ayah) openAsbab(ayah, ayah.querySelector(".ay-panel"), ab);
        });
        tabs.appendChild(ab);
      }
      if (!tabs.querySelector('[data-t="ahkam"]')) {
        var hk = addTab(tabs, "ahkam");
        hk.addEventListener("click", function () {
          var ayah = hk.closest(".ayah");
          if (ayah) openAhkam(ayah, ayah.querySelector(".ay-panel"), hk);
        });
        tabs.appendChild(hk);
      }
      if (!tabs.querySelector('[data-t="nasikh"]')) {
        var ns = addTab(tabs, "nasikh");
        ns.addEventListener("click", function () {
          var ayah = ns.closest(".ayah");
          if (ayah) openNasikh(ayah, ayah.querySelector(".ay-panel"), ns);
        });
        tabs.appendChild(ns);
      }
      if (!tabs.querySelector('[data-t="amthal"]')) {
        var am = addTab(tabs, "amthal");
        am.addEventListener("click", function () {
          var ayah = am.closest(".ayah");
          if (ayah) openAmthal(ayah, ayah.querySelector(".ay-panel"), am);
        });
        tabs.appendChild(am);
      }
      if (!tabs.querySelector('[data-t="topics"]')) {
        var tp = addTab(tabs, "topics");
        tp.addEventListener("click", function () {
          var ayah = tp.closest(".ayah");
          if (ayah) openTopics(ayah, ayah.querySelector(".ay-panel"), tp);
        });
        tabs.appendChild(tp);
      }
      var more = document.createElement("div");
      more.className = "ay-more"; more.hidden = true;
      // the tab row itself is gone: its buttons now live in the ⋯ menu
      tabs.hidden = true;
      tabs.parentNode.insertBefore(more, tabs.nextSibling);
      var hidden = Array.prototype.slice.call(tabs.querySelectorAll(".tab[data-t]")).filter(function (t) {
        return VISIBLE_TABS.indexOf(t.getAttribute("data-t")) < 0;
      });
      hidden.sort(function (a, b) {
        var ia = MORE_ORDER.indexOf(a.getAttribute("data-t")), ib = MORE_ORDER.indexOf(b.getAttribute("data-t"));
        if (ia < 0) ia = 99;
        if (ib < 0) ib = 99;
        return ia - ib;
      });
      var ayahEl = tabs.closest(".ayah");
      var toolsEl = ayahEl && ayahEl.querySelector(".ay-tools");
      var panelEl = ayahEl && ayahEl.querySelector(".ay-panel");
      if (toolsEl && panelEl && toolsEl.nextElementSibling !== panelEl) ayahEl.insertBefore(toolsEl, panelEl);
      var moreBtn = ayahEl && ayahEl.querySelector(".ay-tools .tool.more");
      // only ⋯ stays on the verse row; every action lives inside its menu
      if (toolsEl) toolsEl.classList.add("compact");
      if (moreBtn && !moreBtn.dataset.panels) {
        moreBtn.dataset.panels = "1";
        moreBtn.setAttribute("aria-haspopup", "true");
        moreBtn.setAttribute("aria-expanded", "false");
        moreBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          var opening = more.hidden;
          Array.prototype.forEach.call(document.querySelectorAll(".ay-more.open"), function (m) {
            if (m !== more) { m.classList.remove("open"); m.hidden = true; }
          });
          Array.prototype.forEach.call(document.querySelectorAll(".ay-tools .tool.more.on"), function (b2) {
            if (b2 !== moreBtn) { b2.classList.remove("on"); b2.setAttribute("aria-expanded", "false"); }
          });
          more.hidden = !opening;
          more.classList.toggle("open", opening);
          moreBtn.classList.toggle("on", opening);
          moreBtn.setAttribute("aria-expanded", opening ? "true" : "false");
          if (opening) placePanel();
        });
        function placePanel() {
          if (!ayahEl) return;
          // anchor its bottom edge just above the tool row, whatever its height
          var above = Math.max(0, toolsEl.offsetTop - 6);
          var hgt = more.offsetHeight || 0;
          more.style.right = Math.max(6, ayahEl.clientWidth - (toolsEl.offsetLeft + toolsEl.offsetWidth)) + "px";
          // open towards whichever side of the tool row has room in the window
          var vr = toolsEl.getBoundingClientRect();
          var roomUp = Math.max(160, vr.top - 14);
          var roomDown = Math.max(160, window.innerHeight - vr.bottom - 14);
          var goUp = roomUp >= roomDown;
          more.style.maxHeight = Math.min(hgt || roomUp, goUp ? roomUp : roomDown) + "px";
          if (!goUp) {
            // not enough room above: open downwards so the list stays on screen
            more.style.top = (toolsEl.offsetTop + toolsEl.offsetHeight + 6) + "px";
            more.style.transform = "none";
          } else {
            more.style.top = above + "px";
            more.style.transform = "translateY(-100%)";
          }
        }
        document.addEventListener("click", function (e) {
          if (more.hidden) return;
          if (moreBtn.contains(e.target)) return;
          if (more.contains(e.target)) {
            // choosing a panel closes the list, so the panel itself is not hidden behind it
            if (e.target.closest && e.target.closest(".tab")) {
              more.hidden = true; more.classList.remove("open");
              moreBtn.classList.remove("on"); moreBtn.setAttribute("aria-expanded", "false");
            }
            return;
          }
          more.hidden = true; more.classList.remove("open");
          moreBtn.classList.remove("on"); moreBtn.setAttribute("aria-expanded", "false");
        });
      }
      hidden.forEach(function (t) {
        var k = t.getAttribute("data-t");
        if (t.getAttribute("data-i18n") && !t.querySelector(".tab-t")) {
          t.removeAttribute("data-i18n");
          t.setAttribute("data-i18n-tab", k);
          t.innerHTML = tabFace(k, t.textContent.trim());
        }
        more.appendChild(t);
      });
      if (!more.querySelector('[data-act="link"]')) {
      var ACT_ICON = {
        link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13.5a4 4 0 0 0 5.7 0l2.6-2.6a4 4 0 0 0-5.7-5.7L11.3 6.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M14 10.5a4 4 0 0 0-5.7 0l-2.6 2.6a4 4 0 0 0 5.7 5.7l1.3-1.3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
        all: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M15.5 5.5h-9a2 2 0 0 0-2 2v9" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
        from: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z" fill="currentColor"/></svg>',
        share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4m0 0L8 8m4-4 4 4M5 14v4.5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        bm: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'
      };
        var sep = document.createElement("div");
        sep.className = "ay-more-sep";
        more.appendChild(sep);
        [["link", "moreLink"], ["all", "moreCopy"], ["from", "morePlay"]].forEach(function (pair) {
          var ab = document.createElement("button");
          ab.type = "button"; ab.className = "tab ay-act"; ab.setAttribute("data-act", pair[0]);
          ab.innerHTML = (ACT_ICON[pair[0]] || "") + '<span class="ay-act-t">' + t(pair[1]) + '</span>';
          ab.addEventListener("click", function () {
            var vt = verseText(ayahEl);
            var key = ayahEl.dataset.k;
            if (pair[0] === "link") copyText(verseLink(key)).then(function () { toast(t("linkCopied")); });
            if (pair[0] === "all") copyText(vt.ar + "\n\n" + vt.tr + "\n\n— Quran " + key + " (" + sourceName(settings.trans) + ")\n" + verseLink(key)).then(function () { toast(t("copied")); });
            if (pair[0] === "from") startQueue(key);
            more.hidden = true; more.classList.remove("open");
            var mb2 = ayahEl.querySelector(".ay-tools .tool.more");
            if (mb2) { mb2.classList.remove("on"); mb2.setAttribute("aria-expanded", "false"); }
          });
          more.appendChild(ab);
        });
        var playOne = document.createElement("button");
        playOne.type = "button"; playOne.className = "tab ay-act"; playOne.setAttribute("data-act", "playone");
        playOne.innerHTML = (ACT_ICON.from || "") + '<span class="ay-act-t">' + t("playOne") + '</span>';
        playOne.addEventListener("click", function () {
          more.hidden = true; more.classList.remove("open");
          var mbp = ayahEl.querySelector(".ay-tools .tool.more");
          if (mbp) { mbp.classList.remove("on"); mbp.setAttribute("aria-expanded", "false"); }
          if (audioEl) { audioEl.muted = false; var up = audioEl.play(); if (up && up.catch) up.catch(function () {}); }
          playVerse(ayahEl.dataset.k, { scroll: true, single: true });
        });
        more.insertBefore(playOne, more.querySelector('[data-act="share"]') || null);
        [["share", "shareVerse", ".tool.share"], ["bm", "bmVerse", ".tool.bm"]].forEach(function (pair) {
          var tb = ayahEl.querySelector(".ay-tools " + pair[2]);
          if (!tb) return;
          var ab = document.createElement("button");
          ab.type = "button"; ab.className = "tab ay-act"; ab.setAttribute("data-act", pair[0]);
          ab.innerHTML = (ACT_ICON[pair[0]] || "") + '<span class="ay-act-t">' + t(pair[1]) + '</span>';
          ab.addEventListener("click", function () {
            tb.click();
            more.hidden = true; more.classList.remove("open");
            var mb = ayahEl.querySelector(".ay-tools .tool.more");
            if (mb) { mb.classList.remove("on"); mb.setAttribute("aria-expanded", "false"); }
          });
          more.appendChild(ab);
        });
      }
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
        return '<div class="tr-item' + ((t.lang === "urdu") ? " urdu" : "") + '"><b>' + t.name.replace(/</g, "&lt;") + '</b><div>' + v.tr[String(t.id)] + "</div></div>";
      }).join("");
      panel.innerHTML = '<h4>' + t("allTrans") + '</h4>' + (html || '<p class="muted">' + t("noTafsir") + '</p>');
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
      '<button class="tab" data-act="link">' + t("moreLink") + '</button>' +
      '<button class="tab" data-act="all">' + t("moreCopy") + '</button>' +
      '<button class="tab" data-act="from">' + t("morePlay") + '</button>' +

      "</div>";
    $$("[data-act]", panel).forEach(function (b) {
      b.addEventListener("click", function () {
        var act = b.dataset.act;
        var vt = verseText(ayah);
        if (act === "link") copyText(verseLink(key)).then(function () { toast(t("linkCopied")); });
        if (act === "all") copyText(vt.ar + "\n\n" + vt.tr + "\n\n— Quran " + key + " (" + sourceName(settings.trans) + ")\n" + verseLink(key)).then(function () { toast(t("copied")); });
        if (act === "from") { startQueue(key); }
      });
    });
  }

  var playRange = LS.get("quran-playrange", { mode: "all", from: 1, to: 1 });

  function ayahCount() { return $$(".ayah").length; }

  function clampRange() {
    var n = ayahCount() || 1;
    playRange.from = Math.min(Math.max(1, parseInt(playRange.from, 10) || 1), n);
    playRange.to = Math.min(Math.max(1, parseInt(playRange.to, 10) || playRange.from), n);
    if (playRange.to < playRange.from) { var t = playRange.from; playRange.from = playRange.to; playRange.to = t; }
    if (playRange.mode === "one") playRange.to = playRange.from;
    return playRange;
  }

  function rangeKeys() {
    var keys = $$(".ayah").map(function (a) { return a.dataset.k; });
    if (playRange.mode === "all") return keys;
    clampRange();
    return keys.filter(function (k) {
      var n = parseInt(k.split(":")[1], 10);
      return n >= playRange.from && n <= playRange.to;
    });
  }

  function startQueue(fromKey) {
    singleVerse = false;
    var keys = rangeKeys();
    var i = keys.indexOf(fromKey);
    if (i < 0) { keys = $$(".ayah").map(function (a) { return a.dataset.k; }); i = keys.indexOf(fromKey); }
    queue = keys.slice(i + 1);
    // Whole surah: let the one file run end to end. Any JS between ayat stops
    // when the phone locks, so nothing may depend on it to keep the sound going.
    continuous = (playRange.mode === "all" && i === 0);
    playVerse(fromKey, { scroll: true });
  }

  /* Repeat plays one file per ayah instead of moving a playhead inside the
     surah file: no seeking, so it behaves the same on every device. Only the
     reciters below publish a file per ayah; the rest fall back to the seek. */
  var AYAH_AUDIO = {
    123: "Alafasy_128kbps",
    53: "Abdul_Basit_Murattal_192kbps",
    51: "Abdul_Basit_Mujawwad_128kbps",
    112: "Minshawy_Murattal_128kbps",
    113: "Minshawy_Mujawwad_192kbps",
    118: "Husary_128kbps",
    74: "Hudhaify_128kbps",
    92: "Yasser_Ad-Dussary_128kbps",
    109: "Muhammad_Ayyoub_128kbps",
    30: "Ghamadi_40kbps",
    4: "Abu_Bakr_Ash-Shaatree_128kbps",
    54: "Abdurrahmaan_As-Sudais_192kbps"
  };
  /* The teaching mushaf (al-Husary al-Mu'allim) is a reciter of its own: it has
     a file per ayah and nothing else, so it is offered through the children's
     repeat and never silently swapped in for another reciter. */
  /* Two teaching recitations, both streamed from everyayah's CDN: al-Husary
     al-Mu'allim and al-Minshawi's teaching mushaf, where a child repeats each
     ayah after the sheikh. The children's repeat offers the choice; the default
     stays al-Husary. */
  var KIDS_SETS = {
    husary: { folder: "Husary_Muallim_128kbps" },
    minshawi: { folder: "Minshawy_Teacher_128kbps" }
  };
  var kidsSet = (function () {
    var v = null;
    try { v = LS.get("quran-kids-set", "husary"); } catch (e) {}
    return KIDS_SETS[v] ? v : "husary";
  })();
  function kidsFolder() { return (KIDS_SETS[kidsSet] || KIDS_SETS.husary).folder; }
  var kidsMode = false;
  function ayahAudioUrl(key) {
    var folder = kidsMode ? kidsFolder() : AYAH_AUDIO[settings.reciter];
    if (!folder) return null;
    var q = String(key).split(":");
    if (!q[0] || !q[1]) return null;
    return "https://everyayah.com/data/" + folder + "/" +
      ("00" + q[0]).slice(-3) + ("00" + q[1]).slice(-3) + ".mp3";
  }
  function kidsAudioUrl(key) {
    var q = String(key).split(":");
    if (!q[0] || !q[1]) return null;
    return "https://everyayah.com/data/" + kidsFolder() + "/" +
      ("00" + q[0]).slice(-3) + ("00" + q[1]).slice(-3) + ".mp3";
  }
  /* A cross-origin audio element reports a missing file through its error
     event, which a plain fetch cannot do without CORS headers. */
  function probeAudio(url, ok, fail) {
    var a = new Audio(), done = false;
    a.preload = "metadata";
    a.addEventListener("loadedmetadata", function () { if (!done) { done = true; ok(); } });
    a.addEventListener("error", function () { if (!done) { done = true; fail(); } });
    a.src = url;
    setTimeout(function () { if (!done) { done = true; ok(); } }, 5000);
  }
  /* ------------------------------------------------------------- repeat --- */
  var repCfg = LS.get("quran-repeat", { mode: "one", from: 1, to: 1, count: 3 });
  var repeatState = null;
  function repKeys(cfg) {
    cfg = cfg || repCfg;
    var n = ayahCount();
    var f = Math.min(Math.max(1, +cfg.from || 1), n);
    var t = Math.min(Math.max(f, +cfg.to || f), n);
    var keys = $$(".ayah").map(function (a) { return a.dataset.k; });
    if (cfg.mode === "all") return keys;
    if (cfg.mode === "one") return keys.slice(f - 1, f);
    return keys.slice(f - 1, t);
  }
  function repInd() {
    var el = document.getElementById("repInd");
    if (!el) {
      el = document.createElement("div");
      el.id = "repInd"; el.className = "rep-ind";
      var host = document.getElementById("rrange") || document.querySelector(".rcbar");
      (host || document.body).appendChild(el);
    }
    return el;
  }
  function showRepInd(key) {
    if (!repeatState) return;
    var ar = (settings.lang || "ar") !== "en";
    var done = repeatState.pass || (repeatState.total - repeatState.left);
    var el = repInd();
    el.textContent = (ar ? "تكرار " : "Repeat ") + num(done) + (ar ? " من " : " of ") + num(repeatState.total) +
      (key ? (ar ? " · آية " : " · ayah ") + num(String(key).split(":")[1]) : "");
    el.hidden = false;
  }
  function hideRepInd() { var el = document.getElementById("repInd"); if (el) el.hidden = true; }
  function seekToKey(k) {
    var entry = timings && timings[k];
    if (!entry) return;
    var at = (entry[0] || 0) / 1000;
    function place() {
      try { audioEl.currentTime = at; } catch (e) {}
      startedAt = nowMs();
      playingKey = k;
      $$(".ayah.playing").forEach(function (a) { a.classList.remove("playing"); });
      var el = verseByKey(k);
      if (el) {
        el.classList.add("playing");
        try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {}
      }
      var pr = audioEl.play();
      if (pr && pr.catch) pr.catch(function () {});
    }
    if (audioEl.readyState >= 2) { place(); return; }
    audioEl.addEventListener("canplay", function once() {
      audioEl.removeEventListener("canplay", once);
      place();
    });
    try { audioEl.load(); } catch (e) {}
  }
  /* iOS sends timeupdate far less often than a desktop browser, so the repeat
     watches the playhead on its own clock as well. */
  var repTimer = null;
  function stopRepTimer() { if (repTimer) { clearInterval(repTimer); repTimer = null; } }
  function startRepTimer() { stopRepTimer(); repTimer = setInterval(repTick, 120); }
  var repLockUntil = 0;
  function repTick(force) {
    if (!repeatState || !audioEl) { stopRepTimer(); return; }
    if (nowMs() < repLockUntil) return;
    if (!force && (audioEl.paused || !audioEl.duration)) return;
    var k = keyAt(audioEl.currentTime);
    // the last ayah of the range has a known end in the file: stop there, not
    // where the next ayah happens to begin, so nothing spills past the choice
    var first = repeatState.keys[0];
    var last = repeatState.keys[repeatState.keys.length - 1];
    var firstMs = timings && timings[first] ? timings[first][0] : 0;
    var endMs = timings && timings[last] ? timings[last][1] : 0;
    // only trust the end mark once the playhead is at or past the start of the
    // range; before the seek lands it can still sit anywhere in the file
    var afterStart = !firstMs || audioEl.currentTime >= (firstMs / 1000) - 0.35;
    var atEnd = endMs && afterStart ? (audioEl.currentTime >= (endMs / 1000) - 0.12) : false;
    var inside = k && repeatState.keys.indexOf(k) >= 0;
    // force = the file has ended or it is about to move to the next surah
    if (!force && inside && !atEnd) return;
    if (repeatState.left > 0) {
      repLockUntil = nowMs() + 900;
      repeatState.left--;
      showRepInd(repeatState.keys[0]);
      seekToKey(repeatState.keys[0]);
      return;
    }
    hideRepInd();
    repeatState = null;
    stopRepTimer();
    stopAudio();
  }
  function tryRepeat() {
    if (!repeatState) return false;
    if (repeatState.left <= 0) { hideRepInd(); repeatState = null; return false; }
    repeatState.left--;
    var first = repeatState.keys[0];
    queue = repeatState.keys.slice(1);
    continuous = false;
    showRepInd(first);
    playVerse(first, { scroll: true });
    return true;
  }
  function playRepeatAyah() {
    var st = repeatState;
    if (!st) return;
    var key = st.keys[st.idx];
    showRepInd(key);
    var url = st.perAyah ? ayahAudioUrl(key) : null;
    if (!url) { playVerse(key, { scroll: true }); return; }
    $$(".ayah.playing").forEach(function (a) { a.classList.remove("playing"); });
    var el = verseByKey(key);
    if (el) {
      el.classList.add("playing");
      try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {}
    }
    playingKey = key;
    continuous = false;
    segEnd = 0;
    audioEl.dataset.src = url;
    audioEl.src = url;
    var pr = audioEl.play();
    if (pr && pr.catch) pr.catch(function () { toast(t("tapPlay")); });
  }
  function repAdvance() {
    var st = repeatState;
    if (!st) return;
    st.idx++;
    if (st.idx >= st.keys.length) { st.idx = 0; st.pass++; }
    if (st.pass > st.total) { hideRepInd(); repeatState = null; stopRepTimer(); stopAudio(); return; }
    repLockUntil = nowMs() + 300;
    playRepeatAyah();
  }
  function startRepeat(cfgIn, kids) {
    var cfg = cfgIn || repCfg;
    kidsMode = !!kids;
    var keys = repKeys(cfg);
    if (!keys.length) return;
    if (!cfgIn) LS.set("quran-repeat", repCfg);
    var total = Math.max(2, Math.min(50, +cfg.count || 3));
    repeatState = { keys: keys, total: total, left: total - 1, pass: 1, idx: 0,
                    perAyah: !!ayahAudioUrl(keys[0]) };
    // a pending resume from the last visit would drag the playhead back to the
    // old place the moment the file loads, so drop it here
    pendingSeek = null;
    try { LS.set("quran-audio", { playing: false, at: Date.now() }); } catch (e) {}
    // the per-ayah engine follows the ended event, so the seek watch is not used
    if (!repeatState.perAyah) startRepTimer();
    // the tap itself is the gesture iOS needs: start the element here, before
    // any network wait, so the later play calls are allowed
    if (audioEl) { audioEl.muted = false; var pr0 = audioEl.play(); if (pr0 && pr0.catch) pr0.catch(function () {}); }
    queue = keys.slice(1);
    continuous = false;
    if (repeatState.perAyah) { playRepeatAyah(); return; }
    showRepInd(keys[0]);
    playVerse(keys[0], { scroll: true });
  }
  function initRepeat() {
    var box = document.getElementById("rrange");
    if (!box || document.getElementById("repBtn")) return;
    var ar = (settings.lang || "ar") !== "en";
    var b = document.createElement("button");
    b.type = "button"; b.className = "rr-b rr-rep"; b.id = "repBtn";
    b.textContent = ar ? "التكرار" : "Repeat";
    box.appendChild(b);
    var p = document.createElement("div");
    p.id = "repPanel"; p.className = "rep-panel"; p.hidden = true;
    function chip(v, t, cur) { return '<button type="button" class="rp-b' + (cur === v ? " on" : "") + '" data-v="' + v + '">' + t + "</button>"; }
    p.innerHTML =
      '<div class="rp-row"><span class="rp-l">' + (ar ? "الآيات" : "Verses") + "</span>" +
        chip("one", ar ? "آية واحدة" : "One verse", repCfg.mode) +
        chip("range", ar ? "نطاق الآيات" : "Verse range", repCfg.mode) +
        chip("all", ar ? "السورة كاملة" : "Whole surah", repCfg.mode) + "</div>" +
      '<div class="rp-row" id="rpNums"><span class="rp-l">' + (ar ? "من" : "From") + '</span><input id="rpFrom" type="text" inputmode="numeric" value="' + num(repCfg.from || 1) + '">' +
        '<span class="rp-l">' + (ar ? "إلى" : "to") + '</span><input id="rpTo" type="text" inputmode="numeric" value="' + num(repCfg.to || 1) + '"></div>' +
      '<div class="rp-row"><span class="rp-l">' + (ar ? "عدد المرات" : "Times") + "</span>" +
        chip("2", num(2), String(repCfg.count)) + chip("3", num(3), String(repCfg.count)) +
        chip("5", num(5), String(repCfg.count)) + chip("10", num(10), String(repCfg.count)) +
        '<input id="rpCount" type="text" inputmode="numeric" value="' + num(repCfg.count || 3) + '"></div>' +
      '<div class="rp-row rp-actions"><button type="button" class="rp-go" id="rpStart">' + (ar ? "ابدأ التكرار" : "Start repeating") + "</button>" +
        '<button type="button" class="rp-x" id="rpCancel">' + (ar ? "إلغاء" : "Cancel") + "</button></div>";
    box.appendChild(p);
    b.addEventListener("click", function () { p.hidden = !p.hidden; b.classList.toggle("is-open", !p.hidden); document.body.classList.toggle("rep-open", !p.hidden); });
    Array.prototype.forEach.call(p.querySelectorAll(".rp-b"), function (c) {
      c.addEventListener("click", function () {
        var v = c.getAttribute("data-v");
        if (v === "one" || v === "range" || v === "all") {
          repCfg.mode = v;
          LS.set("quran-repeat", repCfg);
          Array.prototype.forEach.call(p.querySelectorAll(".rp-b"), function (x) {
            if (["one", "range", "all"].indexOf(x.getAttribute("data-v")) >= 0) x.classList.toggle("on", x === c);
          });
          document.getElementById("rpNums").hidden = (v === "all");
        } else {
          repCfg.count = +v;
          LS.set("quran-repeat", repCfg);
          Array.prototype.forEach.call(p.querySelectorAll(".rp-b"), function (x) {
            if (["2", "3", "5", "10"].indexOf(x.getAttribute("data-v")) >= 0) x.classList.toggle("on", x === c);
          });
          document.getElementById("rpCount").value = num(v);
        }
      });
    });
    ["rpFrom", "rpTo", "rpCount"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", function () { localizeInput(this); });
    });
    document.getElementById("rpFrom").addEventListener("change", function () { localizeInput(this); repCfg.from = Math.min(Math.max(1, parseNum(this) || 1), ayahCount()); LS.set("quran-repeat", repCfg); });
    document.getElementById("rpTo").addEventListener("change", function () { localizeInput(this); repCfg.to = Math.min(Math.max(repCfg.from || 1, parseNum(this) || 1), ayahCount()); LS.set("quran-repeat", repCfg); });
    document.getElementById("rpCount").addEventListener("change", function () { localizeInput(this); repCfg.count = Math.max(2, Math.min(50, parseNum(this) || 3)); LS.set("quran-repeat", repCfg); });
    document.getElementById("rpCancel").addEventListener("click", function () {
      p.hidden = true; b.classList.remove("is-open"); document.body.classList.remove("rep-open");
      if (repeatState) { repeatState = null; hideRepInd(); }
    });
    document.getElementById("rpStart").addEventListener("click", function () { p.hidden = true; b.classList.remove("is-open"); document.body.classList.remove("rep-open"); startRepeat(); });
    document.getElementById("rpNums").hidden = repCfg.mode === "all";

    /* Children's repeat: the teaching mushaf only, its own range and count. */
    var kidsCfg = LS.get("quran-kids-repeat", { mode: "range", from: 1, to: 1, count: 3 });
    var kb = document.createElement("button");
    kb.type = "button"; kb.className = "rr-b rr-kids"; kb.id = "repKidsBtn";
    kb.textContent = ar ? "التكرار للأطفال" : "Kids' repeat";
    box.appendChild(kb);
    var kp = document.createElement("div");
    kp.id = "repKidsPanel"; kp.className = "rep-panel"; kp.hidden = true;
    function kchip(v, t, cur) { return '<button type="button" class="kp-b' + (cur === v ? " on" : "") + '" data-v="' + v + '">' + t + "</button>"; }
    function kset(v, t) { return '<button type="button" class="rp-b kp-s' + (kidsSet === v ? " on" : "") + '" data-s="' + v + '">' + t + "</button>"; }
    function syncKidsSet() {
      Array.prototype.forEach.call(kp.querySelectorAll(".kp-s"), function (x) {
        x.classList.toggle("on", x.getAttribute("data-s") === kidsSet);
      });
    }
    /* a teaching recitation that is not reachable never stops the panel: say so
       once and carry on with al-Husary, which is the set every surah has */
    function kidsFallback(first) {
      if (kidsSet !== "husary") {
        kidsSet = "husary"; LS.set("quran-kids-set", "husary"); syncKidsSet();
        toast(ar ? "تلاوة المنشاوي مش متاحة دلوقتي — بنكمل بالحصري المعلّم" : "al-Minshawi is not available right now — continuing with al-Husary");
        probeAudio(kidsAudioUrl(first), function () { startRepeat(kidsCfg, true); }, function () {
          toast(ar ? "التلاوة المعلّمة مش متاحة دلوقتي" : "The teaching recitation is not available right now");
        });
        return;
      }
      toast(ar ? "التلاوة المعلّمة مش متاحة دلوقتي" : "The teaching recitation is not available right now");
    }
    kp.innerHTML =
      '<div class="rp-row"><span class="rp-l">' + (ar ? "الآيات" : "Verses") + "</span>" +
        kchip("one", ar ? "آية واحدة" : "One verse", kidsCfg.mode) +
        kchip("range", ar ? "نطاق الآيات" : "Verse range", kidsCfg.mode) + "</div>" +
      '<div class="rp-row" id="kpNums"><span class="rp-l">' + (ar ? "من" : "From") + '</span><input id="kpFrom" type="text" inputmode="numeric" value="' + num(kidsCfg.from || 1) + '">' +
        '<span class="rp-l">' + (ar ? "إلى" : "to") + '</span><input id="kpTo" type="text" inputmode="numeric" value="' + num(kidsCfg.to || 1) + '"></div>' +
      '<div class="rp-row"><span class="rp-l">' + (ar ? "عدد المرات" : "Times") + "</span>" +
        kchip("2", num(2), String(kidsCfg.count)) + kchip("3", num(3), String(kidsCfg.count)) +
        kchip("5", num(5), String(kidsCfg.count)) + kchip("10", num(10), String(kidsCfg.count)) +
        '<input id="kpCount" type="text" inputmode="numeric" value="' + num(kidsCfg.count || 3) + '"></div>' +
      '<div class="rp-row"><span class="rp-l">' + (ar ? "التلاوة" : "Recitation") + "</span>" +
        kset("husary", ar ? "الحصري المعلّم" : "al-Husary al-Mu'allim") +
        kset("minshawi", ar ? "المنشاوي مع ترديد الأطفال" : "al-Minshawi with children repeating") + "</div>" +
      '<div class="rp-row rp-actions"><button type="button" class="rp-go" id="kpStart">' + (ar ? "ابدأ التكرار" : "Start repeating") + "</button>" +
        '<button type="button" class="rp-x" id="kpCancel">' + (ar ? "إلغاء" : "Cancel") + "</button></div>";
    box.appendChild(kp);
    kb.addEventListener("click", function () {
      kp.hidden = !kp.hidden; kb.classList.toggle("is-open", !kp.hidden);
      if (!kp.hidden) { p.hidden = true; b.classList.remove("is-open"); }
      document.body.classList.toggle("rep-open", !kp.hidden);
    });
    Array.prototype.forEach.call(kp.querySelectorAll(".kp-s"), function (c) {
      c.addEventListener("click", function () {
        var v = c.getAttribute("data-s");
        if (!KIDS_SETS[v] || v === kidsSet) return;
        kidsSet = v; LS.set("quran-kids-set", v);
        Array.prototype.forEach.call(kp.querySelectorAll(".kp-s"), function (x) { x.classList.toggle("on", x === c); });
        if (repeatState) startRepeat(kidsCfg, true);   /* switch mid-run, same range */
      });
    });
    Array.prototype.forEach.call(kp.querySelectorAll(".kp-b"), function (c) {
      c.addEventListener("click", function () {
        var v = c.getAttribute("data-v");
        if (v === "one" || v === "range") {
          kidsCfg.mode = v; LS.set("quran-kids-repeat", kidsCfg);
          Array.prototype.forEach.call(kp.querySelectorAll(".kp-b"), function (x) {
            if (["one", "range"].indexOf(x.getAttribute("data-v")) >= 0) x.classList.toggle("on", x === c);
          });
          document.getElementById("kpNums").hidden = (v === "one");
        } else {
          kidsCfg.count = +v; LS.set("quran-kids-repeat", kidsCfg);
          Array.prototype.forEach.call(kp.querySelectorAll(".kp-b"), function (x) {
            if (["2", "3", "5", "10"].indexOf(x.getAttribute("data-v")) >= 0) x.classList.toggle("on", x === c);
          });
          document.getElementById("kpCount").value = num(v);
        }
      });
    });
    ["kpFrom", "kpTo", "kpCount"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", function () { localizeInput(this); });
    });
    document.getElementById("kpFrom").addEventListener("change", function () { localizeInput(this); kidsCfg.from = Math.min(Math.max(1, parseNum(this) || 1), ayahCount()); LS.set("quran-kids-repeat", kidsCfg); });
    document.getElementById("kpTo").addEventListener("change", function () { localizeInput(this); kidsCfg.to = Math.min(Math.max(kidsCfg.from || 1, parseNum(this) || 1), ayahCount()); LS.set("quran-kids-repeat", kidsCfg); });
    document.getElementById("kpCount").addEventListener("change", function () { localizeInput(this); kidsCfg.count = Math.max(2, Math.min(50, parseNum(this) || 3)); LS.set("quran-kids-repeat", kidsCfg); });
    document.getElementById("kpCancel").addEventListener("click", function () {
      kp.hidden = true; kb.classList.remove("is-open"); document.body.classList.remove("rep-open");
      if (repeatState) { repeatState = null; hideRepInd(); }
    });
    document.getElementById("kpStart").addEventListener("click", function () {
      kp.hidden = true; kb.classList.remove("is-open"); document.body.classList.remove("rep-open");
      var keys = repKeys(kidsCfg);
      if (!keys.length) return;
      var first = keys[0];
      probeAudio(kidsAudioUrl(first), function () { startRepeat(kidsCfg, true); }, function () { kidsFallback(first); });
    });
    document.getElementById("kpNums").hidden = kidsCfg.mode === "one";
    /* if the file disappears mid-run, say so instead of falling back to another reciter */
    if (audioEl && !audioEl.dataset.kidsErr) {
      audioEl.dataset.kidsErr = "1";
      audioEl.addEventListener("error", function () {
        if (!kidsMode || !repeatState) return;
        repeatState = null; hideRepInd(); stopRepTimer();
        var ks = repKeys(kidsCfg);
        kidsFallback(ks[0] || repKeys({ mode: "one", from: 1, to: 1 })[0]);
      });
    }
  }

  function syncRangeUI() {
    var box = document.getElementById("rrange");
    if (!box) return;
    clampRange();
    $$(".rr-b", box).forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-r") === playRange.mode); });
    var wrap = document.getElementById("rrIn");
    if (wrap) wrap.hidden = playRange.mode === "all";
    var oneWrap = document.getElementById("rrOneWrap");
    var fromWrap = document.getElementById("rrFromWrap");
    var toWrap = document.getElementById("rrToWrap");
    if (oneWrap) oneWrap.hidden = playRange.mode !== "one";
    if (fromWrap) fromWrap.hidden = playRange.mode !== "range";
    if (toWrap) toWrap.hidden = playRange.mode !== "range";
    var one = document.getElementById("rrOne");
    var from = document.getElementById("rrFrom");
    var to = document.getElementById("rrTo");
    var n = ayahCount();
    if (one) { one.max = n; one.value = playRange.from; }
    if (from) { from.max = n; from.value = playRange.from; }
    if (to) { to.max = n; to.value = playRange.to; }
  }

  function wireRange() {
    var box = document.getElementById("rrange");
    if (!box) return;
    $$(".rr-b", box).forEach(function (b) {
      b.addEventListener("click", function () {
        playRange.mode = b.getAttribute("data-r");
        if (playRange.mode === "one" && !playRange.from) playRange.from = 1;
        if (playRange.mode === "range" && playRange.to < playRange.from) playRange.to = Math.min(playRange.from + 4, ayahCount());
        LS.set("quran-playrange", playRange);
        syncRangeUI();
        if (playingKey) { stopAudio(); startRangeFromBeginning(); }
      });
    });
    ["rrOne", "rrFrom", "rrTo"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("change", function () {
        var v = parseInt(el.value, 10) || 1;
        if (id === "rrOne" || id === "rrFrom") playRange.from = v;
        if (id === "rrTo") playRange.to = v;
        if (playRange.mode === "one") playRange.to = playRange.from;
        if (playRange.mode === "range" && playRange.to < playRange.from) playRange.to = playRange.from;
        LS.set("quran-playrange", playRange);
        syncRangeUI();
      });
    });
    syncRangeUI();
  }

  function startRangeFromBeginning() {
    var keys = rangeKeys();
    if (keys.length) startQueue(keys[0]);
  }

  /* ---------------------------------------------------------------- bookmarks */
  function bookmarks() { return LS.get("quran-bm", []); }
  function isBookmarked(key) { return bookmarks().some(function (b) { return b.k === key; }); }

  /* ------------------------------------------------------ saved places --- */
  function placeLast() { return LS.get("quran-last", null); }
  function surahTitle() {
    var ar = document.querySelector(".qh-ar-name");
    var la = document.querySelector(".qh-latn");
    var arabic = (settings.lang || "ar") === "ar";
    var a = ar ? ar.textContent.trim() : "";
    var l = la ? la.textContent.trim() : "";
    return arabic ? (a || l) : (l || a);
  }
  function setLast(key) {
    var q = String(key).split(":");
    LS.set("quran-last", { s: +q[0], a: +q[1], name: surahTitle(), at: Date.now() });
  }
  /* The bookmark is a place, not an icon: it remembers the ayah the reader
     stopped at, shows a bar to carry on from there, keeps every mark by name
     with the date, and puts a floating arrow at the foot of the page that goes
     to the top of the surah and then back to the last place. */
  function initPlaces() {
    var main = document.querySelector(".qwrap");
    var first = document.querySelector(".ayah");
    if (!main || !first) return;
    var surah = +(main.dataset.surah || 0);
    function L(ar, en) { return (settings.lang || "ar") === "en" ? en : ar; }
    var bar = document.createElement("div");
    bar.className = "places";
    bar.id = "placesBar";
    main.insertBefore(bar, first);
    var jump = document.createElement("button");
    jump.type = "button";
    jump.className = "jump";
    jump.id = "jumpBtn";
    document.body.appendChild(jump);
    document.body.classList.add("has-jump");
    var dir = "last";
    function lastHere() { var p = placeLast(); return p && p.s === surah ? p : null; }
    function goAyah(n) {
      var el = document.getElementById("a" + surah + "-" + n);
      if (!el) return;
      el.scrollIntoView({ block: "center", behavior: "smooth" });
      el.classList.add("mk-flash");
      setTimeout(function () { el.classList.remove("mk-flash"); }, 1800);
    }
    function render() {
      var p = lastHere(), marks = bookmarks(), html = "";
      if (p) html += '<button type="button" class="pl-go" id="plGo"><span class="pl-k">' +
        L("كمّل من حيث وقفت", "Continue where you left off") + '</span><span class="pl-v">' +
        (p.name || "") + " · " + L("آية ", "ayah ") + num(p.a) + "</span></button>";
      if (marks.length) {
        html += '<button type="button" class="pl-tog" id="plTog">' + L("علاماتي", "My marks") +
          " (" + num(marks.length) + ')</button><div class="pl-list" id="plList" hidden>' +
          marks.map(function (m, i) {
            var q = String(m.k).split(":");
            return '<div class="pl-row"><button type="button" class="pl-open" data-i="' + i + '">' +
              (m.sn || "") + " · " + L("آية ", "ayah ") + num(q[1]) +
              '</button><button type="button" class="pl-del" data-i="' + i + '" aria-label="' +
              L("حذف العلامة", "Remove mark") + '">✕</button></div>';
          }).join("") + "</div>";
      }
      bar.innerHTML = html;
      var row = document.getElementById("rrange"), tg0 = document.getElementById("plTog");
      if (row && tg0) {
        tg0.className = "pl-tog rr-b";
        row.appendChild(tg0);
        var l0 = document.getElementById("plList");
        if (l0) row.appendChild(l0);
      }
      bar.hidden = !bar.querySelector(".pl-go");
      var g = document.getElementById("plGo");
      if (g && p) g.addEventListener("click", function () { goAyah(p.a); });
      var tg = document.getElementById("plTog");
      if (tg) tg.addEventListener("click", function () {
        var l = document.getElementById("plList");
        if (l) l.hidden = !l.hidden;
      });
      Array.prototype.forEach.call((document.getElementById("plList")||bar).querySelectorAll(".pl-open"), function (b) {
        b.addEventListener("click", function () {
          var m = bookmarks()[+b.dataset.i];
          if (!m) return;
          var q = String(m.k).split(":");
          if (+q[0] === surah) goAyah(+q[1]);
          else location.href = "/quran/surah/" + q[0] + "/#a" + q[0] + "-" + q[1];
        });
      });
      Array.prototype.forEach.call((document.getElementById("plList")||bar).querySelectorAll(".pl-del"), function (b) {
        b.addEventListener("click", function () {
          var list = bookmarks(), m = list[+b.dataset.i];
          if (!m) return;
          list.splice(+b.dataset.i, 1);
          LS.set("quran-bm", list);
          var old = document.getElementById("a" + String(m.k).replace(":", "-"));
          if (old) { var bb = old.querySelector(".tool.bm"); if (bb) bb.classList.remove("on"); }
          render();
        });
      });
      var back = dir === "last" && p;
      jump.textContent = back ? "▼" : "▲";
      jump.setAttribute("aria-label", back ? L("آخر مكان وقفت عنده", "Back to where you stopped") : L("أول السورة", "Top of the surah"));
      jump.hidden = false;
    }
    jump.addEventListener("click", function () {
      var p = lastHere();
      if (dir === "last" && p) { goAyah(p.a); dir = "top"; }
      else { window.scrollTo({ top: 0, behavior: "smooth" }); dir = "last"; }
      render();
    });
    Array.prototype.forEach.call(document.querySelectorAll(".tool.bm"), function (b) {
      b.addEventListener("click", function () {
        var ay = b.closest(".ayah");
        if (!ay) return;
        var k = ay.dataset.k;
        var list = bookmarks();
        list.forEach(function (m) { if (m.k === k) m.sn = surahTitle(); });
        LS.set("quran-bm", list);
        setLast(k);
        dir = "last";
        render();
      });
    });
    render();
  }

  function toggleBookmark(ayah, btn) {
    var key = ayah.dataset.k;
    var list = bookmarks();
    var idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].k === key) { idx = i; break; }
    if (idx >= 0) { list.splice(idx, 1); toast(t("removed")); }
    else {
      var vt = verseText(ayah);
      list.push({ k: key, ar: vt.ar, tr: vt.tr, at: Date.now() });
      toast(t("saved"));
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
    if (tsel) { tsel.innerHTML = translationOptions(); tsel.value = String(settings.trans); }
    ensureReciter();
    var rsel = document.getElementById("setReciter");
    if (rsel) { rsel.innerHTML = reciterOptions(false); rsel.value = String(settings.reciter); }

    applySettings();
    loadSurah().then(warmAudio).catch(function () {});

    function wireAyah(ayah) {
      var panel = $(".ay-panel", ayah);
      $$(".tab[data-t]", ayah).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var t = btn.dataset.t;
          if (t === "tafsir") openTafsir(ayah, panel, btn);
          else if (t === "trans") openTranslations(ayah, panel, btn);
          else if (t === "wbw") {
            settings.wbw = !settings.wbw;
            saveSettings();
            applySettings();
            toast(settings.wbw ? t("wbwOn") : t("wbwOff"));
          }
          else if (t === "similar") openSimilar(ayah, panel, btn);
        });
      });
      $(".tool.play", ayah).addEventListener("click", function () {
        if (audioEl) { audioEl.muted = false; var u = audioEl.play(); if (u && u.catch) u.catch(function () {}); }
        playVerse(ayah.dataset.k, { scroll: false, single: true });
      });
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
        else copyText(data.text + "\n" + data.url).then(function () { toast(t("linkCopied")); });
      });
      // the ... tool opens the verse panels list itself (initTadabbur binds it);
      // the copy/share/play actions it used to hold now sit at the foot of that list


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
    }
    $$(".ayah").forEach(wireAyah);
    // the surah pages hand each new ayah back to the same wiring when the reader
    // keeps going into the next surah
    window.QuranWireAyah = function (a) { try { wireAyah(a); } catch (e) {} };
    window.QuranApplySettings = applySettings;

    // toolbar
    var playSurah = document.getElementById("playSurah");
    if (playSurah) playSurah.addEventListener("click", function () {
      if (audioEl) { audioEl.muted = false; var u = audioEl.play(); if (u && u.catch) u.catch(function () {}); }
      if (playingKey) { stopAudio(); return; }
      startRangeFromBeginning();
    });
    var openS = document.getElementById("openSettings");
    if (openS) openS.addEventListener("click", function () { document.getElementById("settings").hidden = false; });
    var closeS = document.getElementById("closeSettings");
    if (closeS) closeS.addEventListener("click", function () { document.getElementById("settings").hidden = true; });
    var sheet = document.getElementById("settings");
    if (sheet) sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.hidden = true; });
    var size = document.getElementById("setSize");
    if (size) size.addEventListener("input", function () { settings.size = parseInt(size.value, 10); settings.sizeLevel = 0; applySettings(); saveSettings(); });
    [["setWbw", "wbw"], ["setLit", "lit"], ["setNight", "night"], ["setTajweed", "tajweed"]].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.addEventListener("change", function () {
        settings[pair[1]] = el.checked;
        applySettings(); saveSettings();
      });
    });
    var fsel = document.getElementById("setFont");
    if (fsel) fsel.addEventListener("change", function () { settings.font = fsel.value; applySettings(); saveSettings(); });
    var scr2 = document.getElementById("setScript");
    if (scr2) scr2.addEventListener("change", function () { settings.script = scr2.value; applySettings(); saveSettings(); });
    if (tsel) tsel.addEventListener("change", function () { settings.pickedTrans = true; settings.trans = parseInt(tsel.value, 10); saveSettings(); applySettings(); showTranslation(); });
    var szBtn = document.getElementById("sizeBtn");
    if (szBtn) szBtn.addEventListener("click", function () {
      settings.sizeLevel = ((settings.sizeLevel || 0) + 1) % 4;
      settings.size = 0;
      saveSettings();
      applySettings();
    });
    var nbt = document.getElementById("nightToggle");
    if (nbt) nbt.addEventListener("click", function () {
      settings.night = !settings.night;
      saveSettings();
      applySettings();
    });
    var tjb = document.getElementById("tjToggle");
    if (tjb) tjb.addEventListener("click", function () {
      settings.tajweed = !settings.tajweed;
      saveSettings();
      applySettings();
    });
    wireReciter(rsel, false); wireReciterPanel(); wireRange();
    wireLang(document.getElementById("qlang"));

    // translation switching
    function showTranslation() {
      var want = String(settings.trans);
      loadSurah().then(function (d) {
        d.verses.forEach(function (v) {
          var el = verseByKey(v.k);
          if (!el) return;
          var line = $(".ay-tr", el);
          if (!line) return;
          var txt = v.tr[want];
          if (!settings.tr || !txt || (settings.lang === "ar" && !settings.pickedTrans)) {
            line.textContent = ""; line.hidden = true; return;
          }
          line.hidden = false;
          line.textContent = txt;
          var tl = translationLang(want);
          var rtl = tl === "urdu" || tl === "arabic";
          line.setAttribute("dir", rtl ? "rtl" : "ltr");
          line.classList.toggle("tr-ur", tl === "urdu");
        });
      });
    }
    REFRESH_TR = showTranslation;
    showTranslation();

    // ---- translation show / hide -------------------------------------------
    function toggleTr(force) {
      settings.tr = (typeof force === "boolean") ? force : !settings.tr;
      saveSettings(); applySettings(); showTranslation();
      toast(settings.tr ? t("trShown") : t("trHidden"));
    }
    (function buildTrUI() {
      var gear = document.getElementById("openSettings");
      var bar = gear && gear.parentNode;
      if (bar && !document.getElementById("trToggle")) {
        var eb = document.createElement("button");
        eb.type = "button"; eb.className = "qbtn trEye on"; eb.id = "trToggle";
        eb.setAttribute("aria-pressed", "true");
        eb.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.6 12S6.2 5.9 12 5.9 21.4 12 21.4 12 17.8 18.1 12 18.1 2.6 12 2.6 12z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="2.7" fill="none" stroke="currentColor" stroke-width="1.7"/><path class="slash" d="M4.2 19.8 19.8 4.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
        eb.addEventListener("click", function () { toggleTr(); });
        bar.insertBefore(eb, gear);
      }
      var frow = document.getElementById("setFont");
      if (frow && !document.getElementById("setScript")) {
        var srow = document.createElement("label");
        srow.className = "row";
        srow.innerHTML = '<span data-i18n="scriptLbl">' + t("scriptLbl") + '</span><select id="setScript"><option value="uthmani">Uthmani</option><option value="indopak">IndoPak</option></select>';
        frow.parentNode.parentNode.insertBefore(srow, frow.parentNode.nextSibling);
        var sel = document.getElementById("setScript");
        sel.value = settings.script === "indopak" ? "indopak" : "uthmani";
        sel.addEventListener("change", function () { settings.script = sel.value; saveSettings(); applySettings(); });
      }
      var qbarEl = document.getElementById("qbar");
      if (qbarEl && !document.getElementById("ipBadge")) {
        var bdg = document.createElement("span");
        bdg.id = "ipBadge"; bdg.className = "ip-badge"; bdg.hidden = true;
        bdg.textContent = "IndoPak";
        bdg.title = t("scrHint");
        var gear0 = document.getElementById("openSettings");
        qbarEl.insertBefore(bdg, gear0 || null);
      }
      var tsel = document.getElementById("setTrans");
      if (tsel && tsel.parentNode && !document.getElementById("setTr")) {
        var lab = document.createElement("label");
        lab.className = "row";
        lab.innerHTML = '<span data-i18n="trShowLbl">' + t("trShowLbl") + '</span><input type="checkbox" id="setTr">';
        tsel.parentNode.parentNode.insertBefore(lab, tsel.parentNode);
        var box = document.getElementById("setTr");
        box.checked = !!settings.tr;
        box.addEventListener("change", function () { toggleTr(!!box.checked); });
      }
      applySettings();
    })();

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
      if (!rows || !rows.length) { panel.innerHTML = '<p class="muted">' + t("simNone") + '</p>'; return; }
      panel.innerHTML = "<h4>" + t("simTitle") + "</h4>" + rows.map(function (s) {
        return '<div class="tr-item"><a href="' + verseLink(s.k) + '">Quran ' + s.k + "</a><div class=\"ar\">" + s.t + "</div></div>";
      }).join("");
    }
    if (similarMap) { render(similarMap); return; }
    panel.innerHTML = '<p class="muted">' + t("loading") + '</p>';
    fetch("/quran/data/similar/" + surahN + ".json")
      .then(function (r) { if (!r.ok) throw new Error("none"); return r.json(); })
      .then(function (d) { similarMap = d; render(d); })
      .catch(function () { panel.innerHTML = '<p class="muted">' + t("simNotYet") + '</p>'; });
  }

  /* ---------------------------------------------------------------- index page */
  function initIndex() {
    var main = $(".qwrap");
    window.QURAN_TRANSLATIONS = JSON.parse(main.dataset.translations || "[]");
    window.QURAN_RECITERS = JSON.parse(main.dataset.reciters || "[]");
    applySettings();
    var tsel = document.getElementById("setTrans");
    if (tsel) { tsel.innerHTML = translationOptions(); tsel.value = String(settings.trans); }
    ensureReciter();
    var rsel = document.getElementById("setReciter");
    if (rsel) { rsel.innerHTML = reciterOptions(false); rsel.value = String(settings.reciter); }
    var sheet = document.getElementById("settings");
    var openS = document.getElementById("openSettings");
    if (openS) openS.addEventListener("click", function () { sheet.hidden = false; });
    var closeS = document.getElementById("closeSettings");
    if (closeS) closeS.addEventListener("click", function () { sheet.hidden = true; });
    if (sheet) sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.hidden = true; });
    var size = document.getElementById("setSize");
    if (size) size.addEventListener("input", function () { settings.size = parseInt(size.value, 10); applySettings(); saveSettings(); });
    [["setWbw", "wbw"], ["setLit", "lit"], ["setNight", "night"], ["setTajweed", "tajweed"]].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.addEventListener("change", function () { settings[pair[1]] = el.checked; applySettings(); saveSettings(); });
    });
    var fsel2 = document.getElementById("setFont");
    if (fsel2) fsel2.addEventListener("change", function () { settings.font = fsel2.value; applySettings(); saveSettings(); });
    var scr3 = document.getElementById("setScript");
    if (scr3) scr3.addEventListener("change", function () { settings.script = scr3.value; applySettings(); saveSettings(); });
    if (tsel) tsel.addEventListener("change", function () { settings.trans = parseInt(tsel.value, 10); saveSettings(); });
    wireReciter(rsel, false); wireReciterPanel();
    wireLang(document.getElementById("qlang"));

    // bookmarks
    var bm = bookmarks();
    var sec = document.getElementById("bookmarks");
    var box = document.getElementById("bmkList");
    if (bm.length && sec && box) {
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

  /* -------------------------------------------------- reading on into the next surah
     The mushaf runs surah into surah with nothing in between, and the reader
     asked for the same here: the last ayah of a surah is followed straight away
     by the first ayah of the next one, basmala and all. */
  function initContinue() {
    var wrap = document.querySelector(".qwrap[data-surah]");
    if (!wrap || document.body.dataset.page !== "surah") return;
    var at = parseInt(wrap.dataset.surah, 10) || 0;
    if (!at) return;
    var sentinel = document.createElement("div");
    sentinel.className = "qnext";
    sentinel.setAttribute("aria-hidden", "true");
    wrap.appendChild(sentinel);
    var busy = false;
    function loadNext() {
      if (busy || at >= 114) return;
      busy = true;
      var next = at + 1;
      fetch("/quran/surah/" + next + "/").then(function (r) {
        if (!r.ok) throw new Error("http " + r.status);
        return r.text();
      }).then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        var src = doc.querySelector(".qwrap");
        if (!src) return;
        var added = [];
        Array.prototype.forEach.call(src.children, function (el) {
          if (el.classList.contains("pager")) return;      // no card, no stop
          if (el.classList.contains("qnext")) return;
          added.push(el.cloneNode(true));
        });
        added.forEach(function (n) { wrap.insertBefore(n, sentinel); });
        Array.prototype.forEach.call(added, function (n) {
          if (n.classList && n.classList.contains("ayah") && window.QuranWireAyah) window.QuranWireAyah(n);
        });
        if (window.QuranApplySettings) { try { window.QuranApplySettings(); } catch (e) {} }
        at = next;
        busy = false;
        if (at < 114) observe();
      }).catch(function () { busy = false; });
    }
    var io = null;
    function observe() {
      if (!("IntersectionObserver" in window)) return;
      if (!io) {
        io = new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) loadNext(); });
        }, { rootMargin: "1400px 0px" });
      }
      io.disconnect();
      io.observe(sentinel);
    }
    // the audio player asks for this when it carries on into the next surah,
    // so the ayat are on the page before the first one is highlighted
    window.QuranContinueLoad = function () { try { loadNext(); } catch (e) {} };
    function nearEnd() {
      var r = sentinel.getBoundingClientRect();
      return r.top < window.innerHeight + 1400;
    }
    var tick = false;
    window.addEventListener("scroll", function () {
      if (tick) return;
      tick = true;
      setTimeout(function () { tick = false; if (nearEnd()) loadNext(); }, 150);
    }, { passive: true });
    if ("IntersectionObserver" in window) observe();
    setTimeout(function () { if (nearEnd()) loadNext(); }, 400);
  }

  /* ---------------------------------------------------------------- boot */
  function boot() {
    // theme + interface language apply on every Quran page, including the lists
    try { applySettings(); applyLang(); } catch (e) {}
    var page = document.body.dataset.page;
    if (page === "surah") { initSurah(); try { initContinue(); } catch (e) {} try { initPlaces(); } catch (e) {} try { resumeAudio(); } catch (e) {} try { initRepeat(); } catch (e) {} try { initTadabbur(); } catch (e) {} }
    else if (page === "index") initIndex();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
