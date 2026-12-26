/* «اقرأ وسمّع» — stage 1: a mushaf page to recite from.
   Same 604 pages and the same rosette digits as the reader, dark by default,
   with the top strip (surah · page/juz/hizb) and the bottom bar (session,
   words counter, mic, page arrows, hide, pen). The microphone itself comes in
   stage 2; the button is here so the shape is final. */
(function () {
  "use strict";
  var BUILD = "v129";        // shown in the settings sheet, bumped with each deploy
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
  function pad3(n) { n = String(n); while (n.length < 3) n = "0" + n; return n; }
  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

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
        if (w.n) return '<span class="iqn" data-k="' + w.k + '">&#1741;' + arNum(w.n) + "</span>";
        return '<span class="iqw" data-k="' + w.k + '">' + w.t + "</span>";
      }).join(" ");
      return '<div class="iqp-line">' + parts + "</div>";
    }).join("");
    // the printed Madinah page itself, with the same words kept underneath for
    // the microphone: the reader sees the mushaf, the matcher sees plain text
    body.classList.add("img-mode");
    body.innerHTML = '<img class="iqp-img" src="/quran/pages/hafs/' + pad3(d.p) + '.webp" ' +
      'alt="" width="654" height="960" decoding="async" fetchpriority="high">' +
      '<div class="iqp-words" aria-hidden="true">' + html + '</div>';
    $("#iqpPageNo").textContent = arNum(d.p);
    var meta = idx && idx.pages ? idx.pages[String(d.p)] : null;
    var surahs = meta && meta.s ? meta.s : [];
    var names = surahs.map(function (n) {
      var c = chs[n] || {};
      return st.lang === "en" ? (c.en || c.ar || "") : st.lang === "ur" ? (c.ur || c.ar || "") : (c.ar || "");
    }).filter(Boolean);
    var arNames = surahs.map(function (n) { return (chs[n] || {}).ar || ""; }).filter(Boolean);
    $("#iqpSurah").textContent = arNames.join(" · ") || names.join(" · ") || "";
    $("#iqpSurah").style.color = "#d6ad58";
    $("#iqpMeta").textContent = t("page") + " " + arNum(d.p) + " · " + t("juz") + " " + arNum(d.j) + " · " + t("hizb") + " " + arNum(d.h);
    body.classList.toggle("hidden-text", !!st.hide);
    fit();
    indexPage();
    theme();
    var total = 0;
    d.l.forEach(function (line) { if (line.w) line.w.forEach(function (w) { if (!w.n) total++; }); });
    var pw = $("#iqpPageWords");
    if (pw) pw.textContent = arNum(total);
  }

  /* The whole page has to sit above the bar, like a printed mushaf: fit the
     type to the width of the longest line and to the height of the page, then
     take the smaller of the two. */
  var SIZE_STEPS = [1, 1.15, 1.32, 1.5];
  function fit() {
    var box = $("#iqpPage");
    if (!box) return;
    if (box.querySelector(".iqp-img")) return;   // a page image needs no typesetting
    var lines = box.querySelectorAll(".iqp-line");
    if (!lines.length) return;
    var manual = SIZE_STEPS[st.sizeLevel || 0] || 1;
    box.classList.toggle("scrolls", manual > 1);
    var base = 64;
    // measure the natural width of every line first: a justified line always
    // fills the page, so its width can no longer tell us how big the type can be
    lines.forEach(function (l) { l.style.fontSize = base + "px"; l.style.justifyContent = "flex-start"; });
    var availW = box.clientWidth - 20;
    var availH = box.clientHeight - 16;
    var wRatio = 1;
    lines.forEach(function (l) {
      var w = l.scrollWidth;
      if (w > 0) wRatio = Math.min(wRatio, availW / w);
    });
    var hTotal = 0;
    lines.forEach(function (l) { hTotal += l.getBoundingClientRect().height || 0; });
    var hRatio = hTotal > 0 ? availH / hTotal : 1;
    var ratio = Math.min(wRatio, hRatio);
    var fs = Math.max(8, Math.floor(Math.min(base, base * ratio * 0.999) * manual));
    // measure, then correct: line gaps and padding are not part of the ratio
    for (var pass = 0; pass < 4; pass++) {
      lines.forEach(function (l) { l.style.fontSize = fs.toFixed(2) + "px"; });
      var sh = box.scrollHeight, ch = box.clientHeight;
      if (sh <= ch + 1 || manual > 1) break;
      fs = Math.max(8, Math.floor(fs * (ch / sh) * 0.995));
    }
    // the printed page fills its height with generous leading: spread the lines
    // so the fifteen of them cover the page exactly, with no blank strip at the bottom
    var availH2 = box.clientHeight - 14;
    if (lines.length && availH2 > 0 && manual <= 1) {
      var pitch = Math.floor(availH2 / lines.length);
      lines.forEach(function (l) { l.style.lineHeight = pitch + "px"; });
      var over = box.scrollHeight - box.clientHeight;
      if (over > 0) {
        pitch = Math.max(8, pitch - Math.ceil(over / lines.length));
        lines.forEach(function (l) { l.style.lineHeight = pitch + "px"; });
      }
    }
    justify(box, lines);
  }

  /* Stretch every line to the page width the way a printed mushaf does: the
     words spread out, the right edge starts at the margin and the left edge
     ends at it. A line too short to fill (end of a surah) stays on the right. */
  function justify() {}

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
    var ver = $("#iqpVer");
    if (ver) ver.textContent = "إصدار الموقع: " + BUILD;
    if (cur) render(cur);
  }

  /* ------------------------------------------------------------- microphone */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var rec = null, listening = false, retry = null, fatal = false;

  function say(msg, kind) {
    var el = $("#iqpState");
    if (el) {
      el.className = "iqp-state " + (kind || "");
      el.textContent = msg || "";
      if (kind === "err") {
        // never leave the reader stuck: offer the retry and the quiet mode
        var b1 = document.createElement("button");
        b1.type = "button"; b1.className = "iqp-fix"; b1.textContent = "إعادة المحاولة";
        b1.addEventListener("click", function () { say(""); startMic(); });
        var b2 = document.createElement("button");
        b2.type = "button"; b2.className = "iqp-fix"; b2.textContent = "سمّع لنفسك";
        b2.addEventListener("click", function () {
          st.hide = !st.hide; LS.set("quran-iqra", st);
          $("#iqpPage").classList.toggle("hidden-text", st.hide);
          say(st.hide ? "النص متخفي — سمّع من حفظك، واضغط تاني لإظهاره" : "");
        });
        el.appendChild(document.createTextNode(" "));
        el.appendChild(b1);
        el.appendChild(document.createTextNode(" "));
        el.appendChild(b2);
      }
    }
    if (kind === "err") console.error("[iqra mic]", msg);
  }
  function micMsg(code) {
    var m = {
      "not-allowed": "الإذن مرفوض — اسمح بالميكروفون من إعدادات الموقع ثم اضغط إعادة المحاولة",
      "service-not-allowed": "المتصفح مش سامح باستخدام الميكروفون",
      "no-speech": "مسمعتش صوت — قرّب الميكروفون واضغط تاني",
      "audio-capture": "مفيش ميكروفون متاح على الجهاز",
      "network": "مشكلة شبكة في خدمة التعرّف",
      "aborted": "اتوقف التسجيل",
      "language-not-supported": "لغة التعرّف مش مدعومة"
    };
    return m[code] || ("خطأ في الميكروفون: " + code);
  }
  /* The mushaf text is fully vowelled Uthmani; the recogniser returns plain
     modern Arabic with no marks at all, so both sides are reduced to bare
     letters before anything is compared. */
  function norm(s) {
    return (s || "")
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u08F0-\u08F2]/g, "")
      .replace(/[\u0622\u0623\u0625\u0671\u0672\u0673]/g, "\u0627")
      .replace(/[\u0649\u064A\u0626]/g, "\u064A")
      .replace(/\u0624/g, "\u0648")
      .replace(/\u0629/g, "\u0647")
      .replace(/\u0621/g, "")
      .replace(/[^\u0621-\u064A\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function lev(a, b, max) {
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var prev = [], i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      var cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }
  function close(a, b) {
    if (!a || !b) return false;
    if (a === b) return true;
    var max = b.length <= 3 ? 1 : 2;
    return lev(a, b, max) <= max;
  }
  var pos = 0;          // next word of the page we expect to hear
  var ayahHit = {};     // verse_key -> how many of its words were recognised
  var ayahAll = {};

  function indexPage() {
    pos = 0; ayahHit = {}; ayahAll = {};
    $$("#iqpPage .iqw").forEach(function (w) {
      var k = w.getAttribute("data-k") || "";
      ayahAll[k] = (ayahAll[k] || 0) + 1;
    });
    markCursor();
  }
  function flatWords() { return $$("#iqpPage .iqw"); }
  function markCursor() {
    var ws = flatWords();
    ws.forEach(function (w, i) { w.classList.toggle("cur", i === pos); });
    var cur = ws[pos];
    if (cur) {
      var k = cur.getAttribute("data-k");
      var rest = ws.slice(pos).filter(function (w) { return w.getAttribute("data-k") === k; }).length;
      var tot = ayahAll[k] || rest;
      say("الآية " + (k || "").replace(":", " : ") + " — فاضل " + arNum(rest) + " من " + arNum(tot), "");
    }
  }
  function diag(msg) {
    console.info("[iqra mic]", msg);
    var el = $("#iqpDiag");
    if (el) el.textContent = msg;
  }
  function onResult(ev) {
    var txt = "";
    if (typeof ev === "string") txt = ev;
    else for (var i = ev.resultIndex; i < ev.results.length; i++) txt += ev.results[i][0].transcript + " ";
    var heard = norm(txt).split(" ").filter(Boolean);
    diag((listening ? "بيسمع" : "واقف") + " · رجع " + arNum(heard.length) + " كلمة · " + (txt.trim() || "—"));
    if (!heard.length) return;
    var ws = flatWords();
    var matched = 0;
    heard.forEach(function (h) {
      var upto = Math.min(pos + 8, ws.length);
      for (var j = pos; j < upto; j++) {
        var w = norm(ws[j].textContent);
        if (close(h, w) || (w.length > 2 && w.indexOf(h) === 0) || (h.length > 2 && h.indexOf(w) === 0)) {
          ws[j].classList.add("ok");
          var k = ws[j].getAttribute("data-k") || "";
          ayahHit[k] = (ayahHit[k] || 0) + 1;
          pos = j + 1;
          matched++;
          if (ayahHit[k] >= Math.ceil((ayahAll[k] || 1) * 0.7)) {
            ws.forEach(function (x) { if (x.getAttribute("data-k") === k) x.classList.add("done"); });
          }
          return;
        }
      }
    });
    st.words = (st.words || 0) + matched;
    LS.set("quran-iqra", st);
    $("#iqpCount").textContent = arNum(st.words || 0);
    markCursor();
    if (!matched) say("مسمعتش كلمة من الآية — قرّب الميكروفون واقرأ أوضح", "err");
  }
  // a test hook: the same path the recogniser uses, so the matching can be
  // checked without a microphone
  window.__iqraFeed = onResult;

  function stopMic() {
    listening = false;
    document.body.classList.remove("listening");
    if (rec) { try { rec.stop(); } catch (e) {} }
    say("");
  }
  function startMic() {
    if (listening) { stopMic(); return; }
    if (!SR) {
      diag("التعرّف غير مدعوم في المتصفح ده (مفيش SpeechRecognition)");
      say("التعرّف الصوتي مش مدعوم في المتصفح ده — استخدم وضع «إخفاء النص» وسمّع لنفسك", "err");
      return;
    }
    say("بيطلب إذن الميكروفون…");
    fatal = false;
    diag("بيطلب إذن الميكروفون…");
    var begin = function () {
      try {
        rec = new SR();
        diag("التعرّف: " + (window.SpeechRecognition ? "SpeechRecognition" : "webkitSpeechRecognition") + " · بيبدأ…");
        rec.lang = "ar-SA";
        rec.continuous = true;
        rec.interimResults = true;
        rec.maxAlternatives = 1;
        rec.onstart = function () {
          listening = true;
          document.body.classList.add("listening");
          say("بيسمع… اقرأ من الصفحة", "ok");
          diag("التعرّف بدأ · مستني نتيجة…");
        };
        rec.onerror = function (e) {
          console.error("[iqra mic] error:", e.error, e.message || "");
          diag("خطأ التعرّف: " + (e.error || "?") + (e.message ? " · " + e.message : ""));
          if (e.error === "no-speech") { say(micMsg("no-speech"), "err"); return; }
          if (e.error === "not-allowed" || e.error === "service-not-allowed" || e.error === "audio-capture") fatal = true;
          listening = false;
          document.body.classList.remove("listening");
          say(micMsg(e.error), "err");
        };
        rec.onend = function () {
          // Chrome on Android ends the session about every minute: start again,
          // but never in a loop when the microphone was refused for good
          if (listening && !fatal) {
            diag("الجلسة وقفت · بيعيد التشغيل…");
            try { rec.start(); return; } catch (e) {}
          }
          listening = false;
          document.body.classList.remove("listening");
          diag("التعرّف وقف" + (fatal ? " · الإذن مرفوض" : ""));
        };
        rec.onresult = onResult;
        rec.start();
      } catch (e) {
        console.error("[iqra mic] start failed:", e.name, e.message);
        say("مش قادر أبدأ الميكروفون (" + e.name + ")", "err");
      }
    };
    // ask the device itself: Chrome on Android has no permissions.query for the
    // microphone, and a refusal has to be shown with its real reason
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { begin(); return; }
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
      .then(function (stream) {
        stream.getTracks().forEach(function (t) { t.stop(); });
        diag("المايك اتفتح ✓");
        begin();
      })
      .catch(function (e) {
        var name = (e && e.name) || "";
        console.error("[iqra mic] getUserMedia:", name, (e && e.message) || "");
        var m = {
          NotAllowedError: "الإذن مرفوض — دوس على القفل جنب عنوان الموقع، سماح للميكروفون، وبعدين «إعادة المحاولة»",
          PermissionDeniedError: "الإذن مرفوض — اسمح بالميكروفون من إعدادات الموقع ثم «إعادة المحاولة»",
          NotFoundError: "مفيش ميكروفون في الجهاز ده",
          DevicesNotFoundError: "مفيش ميكروفون في الجهاز ده",
          NotReadableError: "الميكروفون مشغول بتطبيق تاني — اقفله وجرّب تاني",
          TrackStartError: "الميكروفون مشغول بتطبيق تاني — اقفله وجرّب تاني",
          SecurityError: "الميكروفون محتاج الصفحة تتفتح بـhttps"
        }[name];
        say(m || ("مش قادر أفتح الميكروفون (" + name + ")"), "err");
      });
  }

  /* Two papers for the recite page: near-black (default, like a printed
     mushaf app) and warm cream. The choice stays for the next visit. */
  function theme() {
    document.body.classList.toggle("night", !!st.night);
    document.body.classList.toggle("iqp-gold", !st.night);
  }

  function boot() {
    var qs = new URLSearchParams(location.search);
    if (qs.get("p")) st.page = parseInt(qs.get("p"), 10) || 1;
    var s = LS.get("quran-settings", {});
    st.lang = s.langChosen ? (s.lang || "ar") : (document.documentElement.lang === "en" ? "en" : "ar");
    document.documentElement.setAttribute("lang", st.lang === "en" ? "en" : st.lang);
    document.documentElement.setAttribute("dir", "rtl");
    theme();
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
    $("#iqpMic").addEventListener("click", startMic);
    // the app: same service worker as the rest of the site, so a visited page
    // opens offline, and an install button only when the browser offers one
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(function () {});
    }
    var ib = $("#iqpInstall");
    if (ib) {
      window.addEventListener("beforeinstallprompt", function (e) {
        e.preventDefault();
        window.__iqpInstall = e;
        ib.hidden = false;
      });
      ib.addEventListener("click", function () {
        var ev = window.__iqpInstall;
        if (ev && ev.prompt) { ev.prompt(); window.__iqpInstall = null; ib.hidden = true; }
      });
      window.addEventListener("appinstalled", function () { ib.hidden = true; });
    }
    // the microphone opens by itself only when the browser already granted it;
    // a "prompt" state is left to the button (Chrome treats a silent ask as spam)
    function autoMic() {
      if (st.autoStart === false) return;
      // Chrome on Android has no permissions.query for the microphone, so ask the
      // device itself: a granted permission resolves at once, a refusal is caught
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.info("[iqra mic] autostart: no getUserMedia");
        return;
      }
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
        .then(function (stream) {
          console.info("[iqra mic] autostart: granted");
          stream.getTracks().forEach(function (t) { t.stop(); });
          startMic();
        })
        .catch(function (e) {
          console.info("[iqra mic] autostart:", e && e.name);
        });
    }
    var setBtn = $("#iqpSet"), sheet = $("#iqpSheet"), sheetX = $("#iqpSheetX"), auto = $("#setAutoMic");
    if (setBtn && sheet) setBtn.addEventListener("click", function () {
      if (auto) auto.checked = st.autoStart !== false;
      sheet.hidden = false;
    });
    if (sheetX && sheet) sheetX.addEventListener("click", function () { sheet.hidden = true; });
    if (sheet) sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.hidden = true; });
    if (auto) auto.addEventListener("change", function () {
      st.autoStart = !!auto.checked;
      LS.set("quran-iqra", st);
    });
    setTimeout(autoMic, 800);
    var th = $("#iqpTheme");
    if (th) th.addEventListener("click", function () {
      st.night = !st.night;
      LS.set("quran-iqra", st);
      theme();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(st.page + 1);
      if (e.key === "ArrowRight") go(st.page - 1);
    });
    window.addEventListener("resize", fit);
    // the footer grows when the microphone line changes, so the page has to be
    // measured again then, or the type ends up sized for a page that is not there
    if (window.ResizeObserver) {
      try {
        new ResizeObserver(function () { fit(); }).observe(document.querySelector(".iqp-bar"));
      } catch (e) {}
    }
    window.addEventListener("orientationchange", fit);
    var sz = $("#iqpSize");
    if (sz) sz.addEventListener("click", function () {
      st.sizeLevel = ((st.sizeLevel || 0) + 1) % 4;
      LS.set("quran-iqra", st);
      sz.classList.toggle("on", st.sizeLevel > 0);
      fit();
    });
    window.addEventListener("popstate", function () {
      var p = new URLSearchParams(location.search).get("p");
      if (p) go(parseInt(p, 10), false);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
