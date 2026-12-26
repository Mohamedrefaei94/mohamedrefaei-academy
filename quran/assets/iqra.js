/* «اقرأ وسمّع» — listen to a reciter, then recite aloud and get word-by-word checking. */
(function () {
  "use strict";
  var STORE = "quran-iqra";
  var chs = [], cur = null, verses = [], audio = {}, reciters = [];
  var scope = "surah", playing = false, player = null;
  var rec = null, listening = false, seenTokens = 0, autoRestart = true;
  var ptr = { v: 0, w: 0 };          // reading position: verse index, word index
  var score = { ok: 0, total: 0 };   // words correct in the current verse
  var lastKnock = 0, knockVerse = -1;
  var actx = null;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function ar(n) { return String(n).split("").map(function (c) { return "٠١٢٣٤٥٦٧٨٩"[+c] || c; }).join(""); }
  function num(n) { return lang() === "en" ? String(n) : ar(n); }

  var state = load(STORE, {});
  if (!state.surah) state = { surah: 1, from: 1, to: 1, reciter: 123, scope: "surah", mute: false };

  var I18N = {
    ar: {
      title: "اقرأ وسمّع",
      sub: "اختر السورة، اسمع التلاوة، ثم سمّع بصوتك ليصحّح لك كلمة بكلمة.",
      pickSurah: "اختر السورة", searchPh: "ابحث باسم السورة أو رقمها",
      listen: "اسمع التلاوة", stop: "إيقاف", scopeSurah: "السورة كاملة", scopeAyah: "آية واحدة", scopeRange: "من آية لآية",
      from: "من", to: "إلى",
      rec: "سمّع بصوتك", recStop: "أوقف التسميع", again: "إعادة",
      score: "{d} من {t} صح", ready: "اضغط «سمّع بصوتك» وابدأ القراءة",
      listening: "بيسمعك… اقرأ بصوت واضح", noMic: "محتاج إذن الميكروفون عشان التسميع",
      noSpeech: "المتصفح ده مش بيدعم التعرّف على الصوت. جرّب Chrome أو Safari.",
      ayah: "آية", loading: "جارٍ التحميل…", loadFail: "تعذّر تحميل السورة. جرّب مرة أخرى.",
      noMatch: "لا توجد سورة بهذا الاسم", next: "كمّل في الآية اللي بعدها",
      muteOn: "كتم صوت التنبيه", muteOff: "تشغيل صوت التنبيه"
    },
    en: {
      title: "Recite & Check",
      sub: "Pick a surah, listen to the reciter, then recite aloud and get word-by-word checking.",
      pickSurah: "Choose a surah", searchPh: "Search by surah name or number",
      listen: "Play recitation", stop: "Stop", scopeSurah: "Whole surah", scopeAyah: "Single ayah", scopeRange: "Ayah range",
      from: "From", to: "To",
      rec: "Recite aloud", recStop: "Stop reciting", again: "Restart",
      score: "{d} of {t} correct", ready: "Tap “Recite aloud” and start reading",
      listening: "Listening… read clearly", noMic: "Microphone permission is needed to check your recitation",
      noSpeech: "This browser does not support speech recognition. Try Chrome or Safari.",
      ayah: "verses", loading: "Loading…", loadFail: "Could not load this surah. Please try again.",
      noMatch: "No surah with that name", next: "Carry on with the next ayah",
      muteOn: "Mute the alert sound", muteOff: "Unmute the alert sound"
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

  /* ------------------------------------------------------------ sounds */
  function ctx() {
    if (!actx) {
      var A = window.AudioContext || window.webkitAudioContext;
      if (!A) return null;
      actx = new A();
    }
    if (actx.state === "suspended") actx.resume();
    return actx;
  }
  function knock() {
    if (state.mute) return;
    var a = ctx(); if (!a) return;
    var now = a.currentTime;
    var o = a.createOscillator(), g = a.createGain();
    o.type = "square"; o.frequency.setValueAtTime(196, now);
    o.frequency.exponentialRampToValueAtTime(96, now + 0.12);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.22, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    o.connect(g).connect(a.destination);
    o.start(now); o.stop(now + 0.18);
    var len = Math.floor(a.sampleRate * 0.05), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) * 0.35;
    var n = a.createBufferSource(), ng = a.createGain();
    n.buffer = buf; ng.gain.value = 0.5;
    n.connect(ng).connect(a.destination); n.start(now);
  }
  function chime() {
    if (state.mute) return;
    var a = ctx(); if (!a) return;
    var now = a.currentTime;
    [880, 1318.5].forEach(function (f, i) {
      var o = a.createOscillator(), g = a.createGain();
      o.type = "sine"; o.frequency.value = f;
      var st = now + i * 0.09;
      g.gain.setValueAtTime(0.0001, st);
      g.gain.exponentialRampToValueAtTime(0.09, st + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, st + 0.32);
      o.connect(g).connect(a.destination); o.start(st); o.stop(st + 0.34);
    });
  }

  /* ------------------------------------------------------------ text matching */
  function norm(s) {
    return String(s || "")
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "")
      .replace(/[\u0622\u0623\u0625\u0671\u0627]/g, "\u0627")
      .replace(/[\u0649\u064A\u0626]/g, "\u0649")
      .replace(/\u0624/g, "\u0648")
      .replace(/\u0629/g, "\u0647")
      .replace(/[^\u0621-\u064A]/g, "")
      .trim();
  }
  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m || !n) return Math.max(m, n);
    var prev = new Array(n + 1), cur = new Array(n + 1), i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      }
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[n];
  }
  function same(a, b) {
    if (!a || !b) return false;
    if (a === b) return true;
    var d = lev(a, b);
    return d <= Math.floor(Math.max(a.length, b.length) * 0.34);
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
  var loadToken = 0;
  function pickSurah(n) {
    var ch = chs.filter(function (c) { return c.n === n; })[0];
    if (!ch) return;
    closeList();
    stopPlayback();
    stopRec();
    state.surah = n;
    state.from = 1;
    state.to = 1;
    save(STORE, state);
    $("#iqSurahName").textContent = lang() === "en" ? ("Surah " + (ch.en || ch.ar)) : (ch.ar_full || ("سورة " + ch.ar));
    $("#iqFrom").value = 1;
    $("#iqTo").value = ch.count;
    $("#iqFrom").max = ch.count;
    $("#iqTo").max = ch.count;
    $("#iqBody").innerHTML = '<p class="iq-load">' + t("loading") + "</p>";
    cur = ch;
    // A fast second pick must win: a slower earlier response would otherwise
    // paint its verses under the new surah's name.
    var token = ++loadToken;
    fetch("/quran/data/text/" + n + ".json")
      .then(function (r) { if (!r.ok) throw new Error("no"); return r.json(); })
      .then(function (d) {
        if (token !== loadToken) return null;
        verses = d.v || [];
        return fetch("/quran/data/surahs/" + n + ".json").then(function (r) { return r.ok ? r.json() : {}; });
      })
      .then(function (sd) {
        if (sd === null || token !== loadToken) return;
        audio = (sd && sd.audio) || {};
        renderVerses();
      })
      .catch(function () {
        if (token !== loadToken) return;
        $("#iqBody").innerHTML = '<p class="iq-load">' + t("loadFail") + "</p>";
      });
  }

  function renderVerses() {
    var bism = cur && cur.bismillah ? '<p class="iq-bism">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</p>' : "";
    var html = verses.map(function (v, vi) {
      var words = v.w.map(function (w, wi) {
        return '<span class="iw" data-v="' + vi + '" data-w="' + wi + '">' + w + "</span>";
      }).join(" ");
      return '<div class="iv" data-n="' + v.n + '"><span class="ivtext">' + words + "</span>" +
        '<span class="ivnum" aria-hidden="true">' + ar(v.n) + "</span></div>";
    }).join("");
    $("#iqBody").innerHTML = bism + html;
    resetCheck();
  }

  /* ------------------------------------------------------------ audio */
  function fillReciters() {
    var sel = $("#iqReciter");
    if (!sel) return;
    var L = lang();
    // One script per option: a Latin name with an Arabic style word renders
    // blank or jumbled inside <option> on Android.
    sel.setAttribute("dir", L === "en" ? "ltr" : "rtl");
    sel.innerHTML = reciters.map(function (r) {
      var name = L === "en" ? (r.en || r.ar) : (r.ar || r.en);
      var label = L === "en" ? name : name + (r.style ? " — " + r.style : "");
      return '<option value="' + r.id + '" dir="' + (L === "en" ? "ltr" : "rtl") + '">' + label + "</option>";
    }).join("");
    sel.value = String(state.reciter);
  }
  function stopPlayback() {
    if (player) { player.pause(); }
    playing = false;
    var b = $("#iqPlay");
    if (b) { b.classList.remove("on"); b.querySelector("span").textContent = t("listen"); }
  }
  function playRange() {
    var id = String(state.reciter);
    var pack = audio[id];
    if (!pack || !pack.url) return;
    if (!player) {
      player = new Audio();
      player.preload = "auto";
      player.addEventListener("timeupdate", onTime);
      player.addEventListener("ended", function () { stopPlayback(); });
    }
    var from = state.scope === "surah" ? 1 : parseInt(state.from, 10) || 1;
    var to = state.scope === "surah" ? (cur ? cur.count : from) : (state.scope === "ayah" ? from : parseInt(state.to, 10) || from);
    var key = state.surah + ":" + from, key2 = state.surah + ":" + to;
    var times = pack.v || {};
    if (player.src !== pack.url) player.src = pack.url;
    var start = (pack.mode === "surah" && times[key]) ? times[key][0] / 1000 : 0;
    player._end = (pack.mode === "surah" && times[key2]) ? times[key2][1] / 1000 : null;
    player.muted = false;
    player.volume = 0;
    // the tap is the gesture: start playback now, then place it
    var unlock = player.play();
    if (unlock && unlock.then) unlock.then(function () { player.pause(); }).catch(function (e) { console.error("quran audio:", (e && e.name) || e); });
    function go() {
      if (Math.abs(player.currentTime - start) > 0.02) {
        player.addEventListener("seeked", function once() {
          player.removeEventListener("seeked", once);
          var pr = player.play();
          if (pr && pr.then) pr.then(function () { player.volume = 1; }).catch(function () {});
          else player.volume = 1;
        }, { once: true });
        try { player.currentTime = start; } catch (e) { player.play(); player.volume = 1; }
      } else {
        var pr2 = player.play();
        if (pr2 && pr2.then) pr2.then(function () { player.volume = 1; }).catch(function () {});
        else player.volume = 1;
      }
    }
    if (player.readyState >= 1) go();
    else player.addEventListener("loadedmetadata", function once() {
      player.removeEventListener("loadedmetadata", once);
      go();
    }, { once: true });
    playing = true;
    var b = $("#iqPlay");
    b.classList.add("on");
    b.querySelector("span").textContent = t("stop");
  }
  function onTime() {
    if (!player) return;
    if (player._end && player.currentTime >= player._end) {
      player.pause();
      stopPlayback();
    }
  }
  function wireAudio() {
    $("#iqPlay").addEventListener("click", function () {
      ctx();
      if (playing) stopPlayback(); else playRange();
    });
    $("#iqReciter").addEventListener("change", function () {
      state.reciter = parseInt($("#iqReciter").value, 10) || 123;
      save(STORE, state);
      stopPlayback();
    });
    $$(".iq-sc").forEach(function (b) {
      b.addEventListener("click", function () {
        state.scope = b.getAttribute("data-scope");
        save(STORE, state);
        syncScope();
        stopPlayback();
      });
    });
    $("#iqFrom").addEventListener("change", function () {
      state.from = parseInt($("#iqFrom").value, 10) || 1;
      if (state.scope === "ayah") state.to = state.from;
      save(STORE, state);
      stopPlayback();
    });
    $("#iqTo").addEventListener("change", function () {
      state.to = parseInt($("#iqTo").value, 10) || 1;
      save(STORE, state);
      stopPlayback();
    });
  }
  function syncScope() {
    $$(".iq-sc").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-scope") === state.scope); });
    $("#iqRangeWrap").hidden = state.scope !== "range";
  }

  /* ------------------------------------------------------------ checking */
  function wordEl(vi, wi) { return $('.iw[data-v="' + vi + '"][data-w="' + wi + '"]'); }
  function resetCheck() {
    ptr = { v: 0, w: 0 };
    score = { ok: 0, total: 0 };
    seenTokens = 0;
    knockVerse = -1;
    $$(".iw").forEach(function (el) { el.classList.remove("ok", "bad"); });
    updateScore();
  }
  function verseWords(vi) { return (verses[vi] && verses[vi].w) || []; }
  function updateScore() {
    var el = $("#iqScore");
    if (!el) return;
    var total = verseWords(ptr.v).length || 0;
    el.textContent = t("score").replace("{d}", num(score.ok)).replace("{t}", num(total));
  }
  function markOk(vi, wi) {
    var el = wordEl(vi, wi);
    if (!el) return;
    el.classList.remove("bad");
    el.classList.add("ok");
    setTimeout(function () { el.classList.remove("ok"); }, 1000);
  }
  function markBad(vi, wi) {
    var el = wordEl(vi, wi);
    if (!el) return;
    el.classList.add("bad");
  }
  function nextVerse() {
    chime();
    ptr.v += 1;
    ptr.w = 0;
    score = { ok: 0, total: 0 };
    if (ptr.v >= verses.length) {
      $("#iqState").textContent = t("next");
      stopRec();
      return;
    }
    var v = $('.iv[data-n="' + verses[ptr.v].n + '"]');
    if (v && v.scrollIntoView) v.scrollIntoView({ block: "center", behavior: "smooth" });
    updateScore();
  }
  function feed(token) {
    if (ptr.v >= verses.length) return;
    var words = verseWords(ptr.v);
    if (!words.length) { ptr.v += 1; return; }
    var target = words[ptr.w];
    if (target && same(token, norm(target))) {
      markOk(ptr.v, ptr.w);
      score.ok += 1;
      ptr.w += 1;
      updateScore();
      if (ptr.w >= words.length) nextVerse();
      return;
    }
    // a word marked wrong earlier clears once it is read correctly
    for (var i = 0; i < words.length; i++) {
      var el = wordEl(ptr.v, i);
      if (el && el.classList.contains("bad") && same(token, norm(words[i]))) {
        markOk(ptr.v, i);
        score.ok += 1;
        updateScore();
        return;
      }
    }
    // the reader jumped a word
    var next = words[ptr.w + 1];
    if (next && same(token, norm(next))) {
      markBad(ptr.v, ptr.w);
      markOk(ptr.v, ptr.w + 1);
      ptr.w += 2;
      knockOnce();
      updateScore();
      if (ptr.w >= words.length) nextVerse();
      return;
    }
    markBad(ptr.v, ptr.w);
    knockOnce();
    ptr.w += 1;
    if (ptr.w >= words.length) nextVerse();
  }
  function knockOnce() {
    var now = Date.now();
    if (knockVerse === ptr.v && now - lastKnock < 3000) return;
    if (now - lastKnock < 3000) return;
    lastKnock = now;
    knockVerse = ptr.v;
    knock();
  }

  /* ------------------------------------------------------------ speech */
  function SR() { return window.SpeechRecognition || window.webkitSpeechRecognition; }
  function stopRec() {
    listening = false;
    autoRestart = false;
    if (rec) { try { rec.stop(); } catch (e) {} }
    var b = $("#iqRec");
    if (b) { b.classList.remove("on"); b.querySelector("span").textContent = t("rec"); }
    if ($("#iqState")) $("#iqState").textContent = t("ready");
  }
  function startRec() {
    var S = SR();
    if (!S) { $("#iqState").textContent = t("noSpeech"); return; }
    ctx();
    resetCheck();
    rec = new S();
    rec.lang = "ar-SA";
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.onstart = function () {
      listening = true;
      $("#iqState").textContent = t("listening");
      var b = $("#iqRec");
      b.classList.add("on");
      b.querySelector("span").textContent = t("recStop");
    };
    rec.onresult = function (e) {
      var full = "";
      for (var i = 0; i < e.results.length; i++) full += " " + e.results[i][0].transcript;
      var toks = full.split(/\s+/).filter(Boolean).map(norm).filter(Boolean);
      if (toks.length < seenTokens) seenTokens = 0;
      for (var j = seenTokens; j < toks.length; j++) feed(toks[j]);
      seenTokens = toks.length;
    };
    rec.onerror = function (ev) {
      if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
        autoRestart = false;
        $("#iqState").textContent = t("noMic");
        stopRec();
      }
    };
    rec.onend = function () {
      listening = false;
      if (autoRestart && $("#iqRec").classList.contains("on")) {
        try { rec.start(); } catch (e) {}
      }
    };
    autoRestart = true;
    try { rec.start(); } catch (e) { $("#iqState").textContent = t("noSpeech"); }
  }
  function wireRec() {
    $("#iqRec").addEventListener("click", function () {
      if (listening || $("#iqRec").classList.contains("on")) stopRec();
      else { stopPlayback(); startRec(); }
    });
    $("#iqReset").addEventListener("click", function () {
      resetCheck();
      if (listening) { seenTokens = 0; }
      $("#iqState").textContent = listening ? t("listening") : t("ready");
    });
    var m = $("#iqMute");
    function paintMute() {
      m.classList.toggle("off", !!state.mute);
      m.setAttribute("aria-label", state.mute ? t("muteOff") : t("muteOn"));
    }
    m.addEventListener("click", function () { state.mute = !state.mute; save(STORE, state); paintMute(); });
    paintMute();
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
    var b = $("#iqRec");
    if (b && !listening) b.querySelector("span").textContent = t("rec");
    var p = $("#iqPlay");
    if (p && !playing) p.querySelector("span").textContent = t("listen");
    if (cur) $("#iqSurahName").textContent = lang() === "en" ? ("Surah " + (cur.en || cur.ar)) : (cur.ar_full || ("سورة " + cur.ar));
    fillReciters();
    updateScore();
  }
  function wireLang() {
    var sel = $("#iqLang");
    if (!sel) return;
    sel.addEventListener("change", function () {
      setLang(sel.value);
      applyLang();
      if (!$("#iqList").hidden) renderList($("#iqSearch").value);
    });
  }

  /* ------------------------------------------------------------ boot */
  function boot() {
    fetch("/quran/data/chapters.json").then(function (r) { return r.json(); }).then(function (d) {
      chs = d;
      reciters = window.QURAN_RECITERS || [];
      wirePicker();
      wireAudio();
      wireRec();
      wireLang();
      syncScope();
      applyLang();
      pickSurah(state.surah || 1);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
