/* ELREFAEI ACADEMY: games and Islamic questions engine
   Shared by /games, /questions and the board. Interface text is English only;
   Arabic appears only as lesson content (a letter, a word, an ayah) and always
   with its English meaning beside it. */
(function () {
  var D = window.AG_DATA || { letters: [], words: [], surahs: [], famous: [], surahOrder: [] };
  var QB = window.AG_QUESTIONS || { beginner: [], intermediate: [], advanced: [] };
  /* English clips; the Sheikh's Arabic recordings are kept beside them as *-ar.mp3 and are not used.
     If a clip is missing the game plays a soft two-note tone instead. */
  /* a correct answer gets a neutral chime, never speech; the only spoken
     praise on the site is «ما شاء الله», and it plays on a win only */
  var SOUND = { no: "/assets/audio/games-try-again.mp3" };
  var PRAISE_WIN = "/assets/audio/masha-allah-ar.mp3";
  var praisedAt = 0;
  function mashaAllah() {
    var now = Date.now();
    if (now - praisedAt < 2500) return;      /* once per result, never twice */
    praisedAt = now;
    try {
      var a = clips[PRAISE_WIN];
      if (!a) { a = clips[PRAISE_WIN] = new Audio(PRAISE_WIN); a.preload = "auto"; }
      a.currentTime = 0; a.volume = 1;
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function () {});
    } catch (e) {}
  }
  /* a catalogue game = one engine + one content pack + a difficulty */
  var PACK = null, GID = "";
  function bank(kind, full) { return (PACK && PACK[kind]) ? PACK[kind] : full; }
  function roundsFor(n) { return (PACK && PACK.rounds) ? PACK.rounds : n; }

  /* ---------- small helpers ---------- */
  function h(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function clear(n) { while (n && n.firstChild) n.removeChild(n.firstChild); }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pick(a, n) { return shuffle(a).slice(0, n); }
  function sig(x) { return (typeof x === "string") ? x : String((x && (x.ar || x.en || x.n || x.t || x.id)) || ""); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function marks(s) { return String(s).replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u0653-\u0655]/g, ""); }

  /* ---------- sound: the Sheikh's own clips, a soft tone if a clip is missing ---------- */
  var clips = {}, actx = null, lastAt = 0;
  function tone(f0, f1, dur, gain) {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(f0, actx.currentTime);
      if (f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), actx.currentTime + dur);
      g.gain.setValueAtTime(gain || 0.12, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0008, actx.currentTime + dur);
      o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + dur + 0.02);
    } catch (e) {}
  }
  function cue(kind) {
    var now = Date.now();
    if (now - lastAt < 500) return;
    lastAt = now;
    if (kind === "ok") { tone(660, 990, 0.25, 0.1); return; }
    var src = SOUND[kind] || SOUND.no;
    try {
      var a = clips[src];
      if (!a) { a = clips[src] = new Audio(src); a.preload = "auto"; }
      a.currentTime = 0;
      a.volume = kind === "ok" ? 0.95 : 0.8;
      var p = a.play();
      if (p && p.catch) p.catch(function () { tone(kind === "ok" ? 660 : 300, kind === "ok" ? 990 : 200, 0.25, 0.1); });
    } catch (e) {
      tone(kind === "ok" ? 660 : 300, kind === "ok" ? 990 : 200, 0.25, 0.1);
    }
  }

  /* the content first (the letter or the word being learned), then the praise, never together */
  function praise(src) {
    if (!src) { cue("ok"); return; }
    var a = clips[src];
    if (!a) { a = clips[src] = new Audio(src); a.preload = "auto"; }
    var started = false;
    try {
      a.currentTime = 0; a.volume = 1;
      var p = a.play(); started = true;
      if (p && p.catch) p.catch(function () {});
    } catch (e) { cue("ok"); return; }
    if (!started) { cue("ok"); return; }
    var done = false;
    function then() {
      if (done) return;
      done = true;
      lastAt = 0;
      setTimeout(function () { cue("ok"); }, 260);
    }
    a.onended = then;
    var wait = (a.duration && isFinite(a.duration)) ? a.duration * 1000 + 450 : 2200;
    setTimeout(then, wait);
  }

  /* a letter round walks the whole alphabet, remembers where it stopped on this device,
     and never repeats the same order twice in a row */
  function varyOrder(list, key) {
    var last = "";
    try { last = localStorage.getItem(key) || ""; } catch (e) {}
    var out = shuffle(list);
    for (var tries = 0; tries < 6 && out.map(sig).join("|") === last; tries++) {
      out = shuffle(list);
    }
    try { localStorage.setItem(key, out.map(sig).join("|")); } catch (e) {}
    return out;
  }
  /* every game remembers the order it showed last time, so a new round never
     repeats the order of the round before, and the options never land the same way twice */
  function ordered(list, tag) { return varyOrder(list, "ag-ord-" + (tag || GID || "x")); }
  function orderedPick(list, n, tag) {
    var o = ordered(list, tag);
    return o.slice(0, Math.min(n, o.length));
  }
  function rotatedLetters(n) {
    var base = D.letters, cur = 0;
    try { cur = parseInt(localStorage.getItem("ag-letter-cursor") || "0", 10) || 0; } catch (e) {}
    if (cur < 0 || cur >= base.length) cur = 0;
    var out = [];
    for (var i = 0; i < base.length; i++) out.push(base[(cur + i) % base.length]);
    var take = out.slice(0, Math.min(n, base.length));
    try { localStorage.setItem("ag-letter-cursor", String((cur + take.length) % base.length)); } catch (e) {}
    return varyOrder(take, "ag-letter-order");
  }


  /* ---------- stars (kept on the device only) ---------- */
  function starsGet() { try { return parseInt(localStorage.getItem("ag-stars") || "0", 10) || 0; } catch (e) { return 0; } }
  function starsAdd(n) {
    var v = starsGet() + n;
    try { localStorage.setItem("ag-stars", String(v)); } catch (e) {}
    return v;
  }

  /* ---------- pictures (drawn by /assets/games/art.js) ---------- */
  function artHTML(word) {
    var A = window.AG_ART;
    if (!A || !word) return "";
    try { return A.forWord(typeof word === "string" ? word : word.ar); } catch (e) { return ""; }
  }
  function artBlock(word, cls) {
    var html = artHTML(word);
    if (!html) return null;
    var d = h("div", cls || "ag-art");
    d.innerHTML = html;
    return d;
  }
  function addArt(host, word, cls) {
    var d = artBlock(word, cls);
    if (d && host) host.appendChild(d);
    return d;
  }

  /* ---------- icons ---------- */
  var I = {
    letters: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 18V9m4 9V6m4 12v-7m4 7V7m4 11v-5"/></svg>',
    word: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h10M4 18h13"/></svg>',
    quran: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M8 7h7M8 11h7"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1 1-1.1 1.8v.3"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/></svg>',
    fun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 9.5h.01M15.5 9.5h.01M8.5 14.5a4.5 4.5 0 0 0 7 0"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
    xo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l5 5M9 4L4 9M14 17a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4"/><path d="M15 4l5 5M20 4l-5 5M4 15a3.2 3.2 0 1 0 6.4 0"/></svg>',
    maze: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 3h18v18H3z"/><path d="M7 3v10h6V7h8M3 17h8v-4"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.6l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/></svg>'
  };

  /* ---------- registry ---------- */
  var GROUPS = [
    { id: "letters", title: "Letters", sub: "The Arabic letters, their shapes and their sounds." },
    { id: "words", title: "Words", sub: "Build words and match them to their English meaning." },
    { id: "quran", title: "Quran", sub: "Short surahs: order the ayahs, complete an ayah, name the surah." },
    { id: "islamic", title: "Islamic Quiz", sub: "The Islamic questions section, with a source for every answer." },
    { id: "fun", title: "Fun", sub: "Two calm games for the end of the lesson." }
  ];

  var GAMES = [];
  function game(def) { GAMES.push(def); }
  function byId(id) { for (var i = 0; i < GAMES.length; i++) if (GAMES[i].id === id) return GAMES[i]; return null; }

  /* ---------- shared pieces ---------- */
  function arBlock(ar, en, size) {
    var p = h("div", "ag-pair");
    p.appendChild(h("div", "ag-ar" + (size ? " " + size : ""), esc(ar)));
    if (en) p.appendChild(h("div", "ag-en", esc(en)));
    return p;
  }
  function optionBtn(label, sub, onPick, arabic) {
    var b = h("button", "ag-opt");
    b.type = "button";
    if (arabic) {
      b.appendChild(h("span", "ag-opt-ar", esc(label)));
      if (sub) b.appendChild(h("span", "ag-opt-en", esc(sub)));
    } else {
      var t = h("span", "", esc(label));
      t.style.fontSize = "18px";
      b.appendChild(t);
      if (sub) b.appendChild(h("span", "ag-opt-en", esc(sub)));
    }
    b.onclick = function () { onPick(b); };
    return b;
  }
  function progressBar(total) {
    var p = h("div", "ag-progress"), i = h("i");
    i.style.width = "0%"; p.appendChild(i);
    return { el: p, set: function (n) { i.style.width = Math.round((100 * n) / total) + "%"; } };
  }
  function fbBox() { return h("div", "ag-fb"); }
  function setFb(box, ok, text, extra) {
    box.className = "ag-fb on " + (ok ? "ok" : "no");
    box.innerHTML = esc(text) + (extra ? "<small>" + extra + "</small>" : "");
  }
  function showResult(stage, api, o) {
    clear(stage);
    var r = h("div", "ag-result");
    r.appendChild(h("div", "ag-big", esc(o.title)));
    if (o.sub) r.appendChild(h("p", "", esc(o.sub)));
    if (o.stars) {
      var s = h("div", "ag-stars");
      for (var i = 0; i < o.stars; i++) s.appendChild(h("span", "", "\u2605"));
      r.appendChild(s);
    }
    var acts = h("div", "ag-actions");
    var again = h("button", "ag-btn", "Play again");
    again.onclick = function () { api.replay(); };
    var all = h("button", "ag-btn ghost", "All games");
    all.onclick = function () { api.back(); };
    acts.appendChild(again); acts.appendChild(all);
    if (o.extra) acts.appendChild(o.extra);
    r.appendChild(acts);
    stage.appendChild(r);
    if (o.win) { mashaAllah(); starsAdd(o.stars || 1); }
  }

  /* ---------- the runner ---------- */
  function play(id, root, opts) {
    opts = opts || {};
    var g = byId(id);
    if (!g) return;
    PACK = g.pack || null; GID = id;
    clear(root);
    var wrap = h("div", "ag" + (opts.inSheet ? " in-sheet" : ""));
    root.appendChild(wrap);
    var bar = h("div", "ag-bar");
    var back = h("button", "ag-back", "\u2190 Games");
    back.onclick = function () { mountHub(root, opts); };
    var meta = h("div", "ag-meta", "");
    bar.appendChild(back); bar.appendChild(meta);
    if (g.lesson) {
      var ls = h("a", "ag-btn ghost", "Lesson");
      ls.href = "/read/#" + g.lesson;
      ls.title = "The lesson that explains this game";
      ls.style.textDecoration = "none";
      bar.appendChild(ls);
    }
    wrap.appendChild(bar);
    var stage = h("div", "ag-stage");
    wrap.appendChild(stage);
    var api = {
      stage: stage, wrap: wrap, opts: opts, root: root,
      meta: function (t) { meta.textContent = t || ""; },
      back: function () { mountHub(root, opts); },
      replay: function () { play(id, root, opts); },
      win: function (title, sub, stars) { showResult(stage, api, { title: title, sub: sub, stars: stars || 1, win: true }); }
    };
    g.start(stage, api);
    if (opts.scroll !== false) { try { wrap.scrollIntoView({ block: "start", behavior: "smooth" }); } catch (e) {} }
  }

  /* ---------- hub ---------- */
  function card(title, sub, icon, onClick, badge) {
    var b = h("button", "ag-card" + (badge ? " tag" : ""));
    b.type = "button";
    b.appendChild(h("span", "ag-ico", icon));
    var tx = h("span");
    tx.appendChild(h("span", "ag-card-t", esc(title) + (badge ? '<span class="ag-badge">' + esc(badge) + "</span>" : "")));
    tx.appendChild(h("span", "ag-card-s", esc(sub)));
    b.appendChild(tx);
    b.onclick = onClick;
    return b;
  }
  var syllablesProbed = false;
  function mountHub(root, opts) {
    if (!syllablesProbed) { syllablesProbed = true; detectSyllables(function () {}); }
    opts = opts || {};
    PACK = null;
    clear(root);
    var wrap = h("div", "ag" + (opts.inSheet ? " in-sheet" : ""));
    root.appendChild(wrap);

    var head = h("div", "ag-head");
    var left = h("div");
    if (!opts.hideTitle) {
      left.appendChild(h("div", "ag-title", esc(opts.title || "Academy Games")));
      left.appendChild(h("div", "ag-sub", esc(opts.sub || "Pick a game and play. Every Arabic word comes with its English meaning.")));
    }
    head.appendChild(left);
    var score = h("div", "ag-score");
    score.innerHTML = "Stars <b>" + starsGet() + "</b>";
    head.appendChild(score);
    wrap.appendChild(head);

    /* search + level filter */
    var controls = h("div", "ag-controls");
    var search = h("input", "ag-search");
    search.type = "search";
    search.placeholder = "Search the games";
    search.setAttribute("aria-label", "Search the games");
    var levels = h("div", "ag-levels-row");
    var curLevel = "all";
    var curQ = "";
    ["all", "beginner", "intermediate", "advanced"].forEach(function (lv) {
      var b = h("button", "ag-chip", lv === "all" ? "All levels" : lv.charAt(0).toUpperCase() + lv.slice(1));
      b.type = "button";
      b.setAttribute("data-lv", lv);
      b.onclick = function () {
        curLevel = lv;
        [].forEach.call(levels.children, function (c) { c.classList.toggle("on", c.getAttribute("data-lv") === lv); });
        draw(current);
      };
      levels.appendChild(b);
    });
    controls.appendChild(search);
    controls.appendChild(levels);
    var count = h("div", "ag-count", "");
    wrap.appendChild(controls);
    wrap.appendChild(count);

    var tabs = h("div", "ag-tabs");
    tabs.setAttribute("role", "tablist");
    var body = h("div");
    wrap.appendChild(tabs);
    wrap.appendChild(body);

    var panels = {}, lists = {}, grids = {}, current = GROUPS[0].id;

    function match(g) {
      if (curLevel !== "all" && g.level && g.level !== curLevel) return false;
      if (curQ && (g.title + " " + (g.sub || "") + " " + (g.kind || "")).toLowerCase().indexOf(curQ) < 0) return false;
      return true;
    }
    function openQuestions(sci) {
      if (typeof opts.onQuestions === "function") { opts.onQuestions(root, opts, sci || ""); return; }
      if (opts.questionsInline) { mountQuestions(root, { science: sci || "" }); return; }
      window.location.href = "/questions" + (sci ? "#" + sci : "");
    }
    function draw(grpId) {
      current = grpId;
      var grid = grids[grpId];
      if (!grid) return;
      clear(grid);
      var list = lists[grpId].filter(match);
      list.forEach(function (g) {
        if (g.section) {
          var sci = g.science || "";
          var el = card(g.title, g.sub, I.quiz, function () { if (!g.off) openQuestions(sci); }, g.science ? "" : "Section");
          if (g.off) { el.disabled = true; el.classList.add("off"); }
          grid.appendChild(el);
          return;
        }
        grid.appendChild(card(g.title, g.sub, g.icon, function () { play(g.id, root, opts); }, curLevel === "all" && g.level ? g.level.charAt(0).toUpperCase() + g.level.slice(1) : ""));
      });
      if (!list.length) grid.appendChild(h("div", "ag-empty", "No game matches. Try another word or level."));
      count.textContent = list.length + (list.length === 1 ? " game" : " games");
    }
    function select(i) {
      for (var k = 0; k < tabs.children.length; k++) tabs.children[k].setAttribute("aria-selected", k === i ? "true" : "false");
      for (var id in panels) panels[id].classList.remove("on");
      panels[GROUPS[i].id].classList.add("on");
      draw(GROUPS[i].id);
    }

    var SECTION_CARD = {
      id: "__questions", group: "islamic", section: true, icon: I.quiz, level: null,
      title: "Islamic Questions",
      sub: "Beginner, Intermediate and Advanced. 10 questions a round, every answer with its source.",
      kind: "Islamic Questions"
    };
    /* one card per science, so the tab counts exactly what it shows and every science keeps its own games */
    function scienceCards() {
      var S = window.AG_ISLAMIC_INDEX || window.AG_SCIENCES;
      if (!S || !S.order || !S.order.length) return [SECTION_CARD];
      return S.order.map(function (id) {
        var m = (S.meta && S.meta[id]) || {};
        var secs = (m.sections || []).length;
        var ready = m.available !== false && m.items > 0;
        return {
          id: "__sci_" + id, group: "islamic", section: true, science: id, icon: I.quiz, level: null,
          title: m.title || id,
          sub: ready
            ? (m.items || 0) + (m.items === 1 ? " question" : " questions") + ", " + (m.games || 0) + (m.games === 1 ? " game" : " games") + ". Every answer with its source."
            : "Coming soon.",
          kind: "Islamic Questions", off: !ready
        };
      });
    }
    GROUPS.forEach(function (grp, gi) {
      var list = GAMES.filter(function (g) { return g.group === grp.id; });
      if (grp.id === "islamic") list = scienceCards().concat(list);
      var tab = h("button", "ag-tab", esc(grp.title));
      tab.type = "button";
      tab.setAttribute("role", "tab");
      tab.setAttribute("data-grp", grp.id);
      tab.appendChild(h("span", "ag-n", String(list.length)));
      tab.onclick = function () { select(gi); };
      tabs.appendChild(tab);

      var panel = h("div", "ag-group");
      var grid = h("div", "ag-grid");
      panel.appendChild(grid);
      panels[grp.id] = panel;
      grids[grp.id] = grid;
      lists[grp.id] = list;
      body.appendChild(panel);
    });

    search.addEventListener("input", function () { curQ = this.value.trim().toLowerCase(); draw(current); });
    levels.children[0].classList.add("on");
    select(0);
  }

  /* ================= LETTER GAMES: the 28 letters, short and long vowels ================= */
  /* Every letter game walks the whole alphabet once: 28 rounds, one letter each.
     A round asks the letter with a short vowel (fatha, kasra, damma) or a long one
     (alif, ya or waw madd). The level decides how many of the six are mixed in. */
  var LETTER28 = (D.letters || []).slice(0, 28);
  /* the Sheikh sent two recordings for every letter: the short one
     /assets/audio/letters/letter-NN.mp3 and the long one with madd
     /assets/audio/letters-long/letter-NN.mp3, same number in both banks. */
  function letterAudioLong(l) {
    var i = D.letters.indexOf(l) + 1;
    if (i < 1 || i > 28) return null;
    return "/assets/audio/letters-long/letter-" + (i < 10 ? "0" : "") + i + ".mp3";
  }
  function levelIs() {
    var lv = (PACK && PACK.level) || "";
    if (lv) return lv;
    var r = (PACK && PACK.rounds) || 10;
    return r <= 6 ? "beginner" : (r <= 8 ? "intermediate" : "advanced");
  }
  function formText(l, long) {
    if (!long) return l.ar + "\u064E";
    if (l.ar === "\u0627") return "\u0622";
    return l.ar + "\u064E\u0627";
  }
  function formOffset() {
    var n = 0;
    try { n = parseInt(localStorage.getItem("ag-form-cursor") || "0", 10) || 0; } catch (e) {}
    return n;
  }
  function bumpForm() {
    try { localStorage.setItem("ag-form-cursor", String((formOffset() + 1) % 2)); } catch (e) {}
  }
  var VOWELS = [
    { id: "fatha", mark: "\u064E", say: "a", label: "short a" },
    { id: "kasra", mark: "\u0650", say: "i", label: "short i" },
    { id: "damma", mark: "\u064F", say: "u", label: "short u" },
    { id: "madd-alif", mark: "\u064E", add: "\u0627", say: "aa", label: "long aa" },
    { id: "madd-ya", mark: "\u0650", add: "\u064A", say: "ii", label: "long ii" },
    { id: "madd-waw", mark: "\u064F", add: "\u0648", say: "uu", label: "long uu" }
  ];
  function pad2(n) { return n < 10 ? "0" + n : "" + n; }
  /* every level asks short vowels and long ones; the higher the level, the more
     of the six forms are mixed in. Beginner: three short + alif madd.
     Intermediate: those + ya madd. Advanced: all six. */
  function vowelMix() {
    var r = (PACK && PACK.rounds) || 10;
    if (r <= 6) return [VOWELS[0], VOWELS[1], VOWELS[2], VOWELS[3]];
    if (r <= 8) return [VOWELS[0], VOWELS[1], VOWELS[2], VOWELS[3], VOWELS[4]];
    return VOWELS.slice(0, 6);
  }
  function vowelOffset() {
    var n = 0;
    try { n = parseInt(localStorage.getItem("ag-letter-vowel") || "0", 10) || 0; } catch (e) {}
    return n;
  }
  function bumpVowel() {
    var n = (vowelOffset() + 1) % 6;
    try { localStorage.setItem("ag-letter-vowel", String(n)); } catch (e) {}
  }
  var MADD_SELF = { "\u0627": "madd-alif", "\u0648": "madd-waw", "\u064A": "madd-ya" };
  var NON_JOIN = { "\u0627": 1, "\u062F": 1, "\u0630": 1, "\u0631": 1, "\u0632": 1, "\u0648": 1 };
  /* The Sheikh recorded the 29 letters again, short and without madd, so the
     sound a child hears is the letter on its own. Until he sends the separate
     madd recordings, no round adds a long vowel: the letter is shown alone and
     the recording is played as it is, once, with nothing added between the
     letter and its vowel. Set MARK_ON to true (and put the vowel sets in
     /assets/audio/syllables/) to ask the short and long forms again. */
  var MARK_ON = false;
  function roundFor(i, withLength) {
    var letter = LETTER28[i % LETTER28.length];
    var long = !!withLength && levelIs() === "advanced" && ((i + formOffset()) % 2 === 1);
    var clip = long ? (letterAudioLong(letter) || letterAudio(letter)) : letterAudio(letter);
    if (!MARK_ON) {
      return { letter: letter, vowel: null, syllable: letter.ar, reading: letter.sound, long: long, audio: clip, nameAudio: clip };
    }
    var mix = vowelMix().filter(function (v) { return MADD_SELF[letter.ar] !== v.id; });
    if (!mix.length) mix = VOWELS.slice(0, 3);
    var vowel = mix[(i + vowelOffset()) % mix.length];
    return {
      letter: letter,
      vowel: vowel,
      syllable: letter.ar + vowel.mark + (vowel.add || ""),
      reading: letter.sound + vowel.say,
      audio: "/assets/audio/syllables/l" + pad2(i % LETTER28.length + 1) + "-" + vowel.id + ".mp3",
      nameAudio: clip
    };
  }
  /* the Sheikh's short-vowel and madd recordings, once they are in the repo:
     /assets/audio/syllables/l01-fatha.mp3 ... l28-madd-waw.mp3.
     Until they exist the game says the letter name instead, and the reading is
     always written on the screen, so the child is never asked to guess. */
  var SYLLABLE_AUDIO = false;
  function playClip(src) {
    try {
      var a = clips[src];
      if (!a) { a = clips[src] = new Audio(src); a.preload = "auto"; }
      a.currentTime = 0; a.volume = 1;
      var p = a.play(); if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }
  function sayRound(r) {
    if (!SYLLABLE_AUDIO) { playClip(r.nameAudio); return; }
    try {
      var a = new Audio();
      a.onerror = function () { playClip(r.nameAudio); };
      a.src = r.audio;
      var p = a.play();
      if (p && p.catch) p.catch(function () { playClip(r.nameAudio); });
    } catch (e) { playClip(r.nameAudio); }
  }
  function praiseRound(r) { praise(SYLLABLE_AUDIO ? r.audio : r.nameAudio); }
  /* is the syllable set in the repo? one probe at start-up decides it */
  function detectSyllables(done) {
    try {
      var probe = new Audio();
      probe.oncanplaythrough = function () { SYLLABLE_AUDIO = true; done(); };
      probe.onerror = function () { SYLLABLE_AUDIO = false; done(); };
      probe.src = "/assets/audio/syllables/l01-fatha.mp3";
      probe.load();
      setTimeout(done, 1200);
    } catch (e) { done(); }
  }
  function listenRoundBtn(r) {
    var b = h("button", "ag-btn ag-listen-big", "\u25B6 Listen");
    b.type = "button";
    b.onclick = function () { sayRound(r); };
    return b;
  }
  function pickForm(r, onPick) {
    if (levelIs() !== "advanced") {
      return letterGrid("", function (btn, l) { onPick(btn, l.ar === r.letter.ar); });
    }
    var idx = LETTER28.indexOf(r.letter);
    var other = LETTER28[(idx + 7) % LETTER28.length];
    var items = [
      { l: r.letter, long: false }, { l: r.letter, long: true },
      { l: other, long: false }, { l: other, long: true }
    ];
    var wrap = h("div", "ag-opts ag-forms");
    ordered(items, "forms").forEach(function (it) {
      var b = h("button", "ag-opt ag-form", esc(formText(it.l, it.long)));
      b.type = "button";
      b.onclick = function () { onPick(b, it.l.ar === r.letter.ar && it.long === r.long); };
      wrap.appendChild(b);
    });
    return wrap;
  }
  function letterGrid(marked, onPick) {
    var grid = h("div", "ag-letters ag-grid28");
    LETTER28.forEach(function (l) {
      var b = h("button", "ag-letter", esc(marked ? l.ar + marked : l.ar));
      b.type = "button";
      b.onclick = function () { onPick(b, l); };
      grid.appendChild(b);
    });
    return grid;
  }

  /* 1. the letter with its vowel, and how it is read */
  game({
    id: "sound-match", group: "letters", title: "Letter and Sound", icon: I.letters,
    sub: "See the letter with its vowel, then pick how it is read.",
    start: function (stage, api) {
      var TOTAL = LETTER28.length, i = 0, right = 0;
      bumpVowel();
      var bar = progressBar(TOTAL);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= TOTAL) { api.win("Well done: " + right + " of " + TOTAL, "You read every letter with its vowel.", right === TOTAL ? 3 : 2); return; }
        bar.set(i); api.meta("Letter " + (i + 1) + " of " + TOTAL);
        var r = roundFor(i);
        body.appendChild(arBlock(r.syllable, r.vowel ? r.vowel.label : "", "huge"));
        body.appendChild(h("div", "ag-hint ag-center", "How do you read this?"));
        var opts = h("div", "ag-opts");
        var all;
        if (r.vowel) {
          var wrongs = VOWELS.filter(function (v) { return v.id !== r.vowel.id; }).slice(0, 3).map(function (v) {
            return { t: r.letter.sound + v.say, sub: v.label, ok: false };
          });
          all = ordered([{ t: r.reading, sub: r.vowel.label, ok: true }].concat(wrongs), "opts");
        } else {
          /* two letters can share a sound in English (Ta and Ta heavy, Sin and Sad),
             so a wrong option is never another letter with the same reading */
          var seen = {};
          seen[r.letter.sound] = 1;
          var others = ordered(LETTER28.filter(function (x) { return x.ar !== r.letter.ar && !seen[x.sound]; }), "distr")
            .filter(function (x) { if (seen[x.sound]) return false; seen[x.sound] = 1; return true; })
            .slice(0, 3).map(function (x) { return { t: x.sound, sub: x.name, ok: false }; });
          all = ordered([{ t: r.letter.sound, sub: r.letter.name, ok: true }].concat(others), "opts");
        }
        all.forEach(function (o) {
          opts.appendChild(optionBtn(o.t, o.sub, function (btn) {
            if (o.ok) {
              btn.classList.add("correct"); right++; praiseRound(r); i++;
              setFb(fb, true, "Correct: " + r.letter.name + " makes the sound \"" + r.reading + "\".");
              setTimeout(step, 700);
            } else {
              btn.classList.add("wrong"); cue("no");
              setFb(fb, false, "Try again. Look at the mark on the letter: short or long?");
            }
          }));
        });
        body.appendChild(opts);
      }
      step();
    }
  });

  /* 2. one letter missing from the alphabet row */
  game({
    id: "missing-letter", group: "letters", title: "Missing Letter", icon: I.letters,
    sub: "One letter is missing from the alphabet row.",
    start: function (stage, api) {
      var TOTAL = LETTER28.length, i = 0, right = 0;
      var bar = progressBar(TOTAL);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= TOTAL) { api.win("Well done: " + right + " of " + TOTAL, "You know the order of the letters.", right === TOTAL ? 3 : 2); return; }
        bar.set(i); api.meta("Letter " + (i + 1) + " of " + TOTAL);
        var answer = LETTER28[i];
        body.appendChild(h("div", "ag-prompt ag-center", "Which letter is missing?"));
        var row = h("div", "ag-letters ag-row28");
        LETTER28.forEach(function (l, k) {
          if (k === i) {
            var q = h("div", "ag-letter gap", "?");
            row.appendChild(q);
          } else {
            row.appendChild(h("div", "ag-letter", esc(l.ar)));
          }
        });
        body.appendChild(row);
        var opts = h("div", "ag-opts");
        var others = ordered(LETTER28.filter(function (x) { return x.ar !== answer.ar; }), "distr").slice(0, 3);
        ordered([answer].concat(others), "opts").forEach(function (o) {
          opts.appendChild(optionBtn(o.ar, o.name, function (btn) {
            if (o.ar === answer.ar) {
              btn.classList.add("correct"); right++; praise(letterAudio(answer));
              setFb(fb, true, "Correct: " + answer.name + ".");
              i++; setTimeout(step, 650);
            } else {
              btn.classList.add("wrong"); cue("no");
              setFb(fb, false, "Try again. Say the letters in order.");
            }
          }, true));
        });
        body.appendChild(opts);
      }
      step();
    }
  });

  /* 3. find the letter in the whole alphabet */
  game({
    id: "find-letter", group: "letters", title: "Find the Letter", icon: I.grid,
    sub: "Tap the letter you are asked for, in the whole alphabet.",
    start: function (stage, api) {
      var TOTAL = LETTER28.length, i = 0, right = 0;
      var bar = progressBar(TOTAL);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= TOTAL) { api.win("Well done: " + right + " of " + TOTAL, "You can find any letter in the alphabet.", right === TOTAL ? 3 : 2); return; }
        bar.set(i); api.meta("Letter " + (i + 1) + " of " + TOTAL);
        var r = roundFor(i);
        body.appendChild(h("div", "ag-prompt ag-center", "Find this letter"));
        body.appendChild(arBlock(r.syllable, "", "huge"));
        var grid = letterGrid("", function (btn, l) {
          if (l.ar === r.letter.ar) {
            btn.classList.add("correct"); right++; praiseRound(r); i++;
            setFb(fb, true, "Correct: " + r.letter.name + ".");
            setTimeout(step, 650);
          } else {
            btn.classList.add("wrong"); cue("no");
            setFb(fb, false, "Try again. Look for the shape of " + r.letter.name + ".");
          }
        });
        body.appendChild(grid);
      }
      step();
    }
  });

  /* 4. the same letter at the start, in the middle and at the end */
  game({
    id: "letter-shapes", group: "letters", title: "Letter Shapes", icon: I.letters,
    sub: "The same letter at the start, in the middle and at the end.",
    start: function (stage, api) {
      var TOTAL = LETTER28.length, i = 0, right = 0;
      var bar = progressBar(TOTAL);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= TOTAL) { api.win("Well done: " + right + " of " + TOTAL, "You know how a letter changes its shape.", right === TOTAL ? 3 : 2); return; }
        bar.set(i); api.meta("Letter " + (i + 1) + " of " + TOTAL);
        var r = roundFor(i);
        body.appendChild(h("div", "ag-prompt ag-center", "Which letter is this?"));
        var shapes = h("div", "ag-shapes");
        if (NON_JOIN[r.letter.ar]) {
          shapes.appendChild(h("span", "ag-shape", esc(r.letter.ar)));
          shapes.appendChild(h("span", "ag-shape", esc(r.letter.ar)));
          shapes.appendChild(h("span", "ag-shape", esc(r.letter.ar)));
          body.appendChild(shapes);
          body.appendChild(h("div", "ag-hint ag-center", "This letter keeps its shape wherever it sits."));
        } else {
          shapes.appendChild(h("span", "ag-shape", esc(r.letter.ar + "\u0640")));
          shapes.appendChild(h("span", "ag-shape", esc("\u0640" + r.letter.ar + "\u0640")));
          shapes.appendChild(h("span", "ag-shape", esc("\u0640" + r.letter.ar)));
          body.appendChild(shapes);
        }
        var grid = letterGrid("", function (btn, l) {
          if (l.ar === r.letter.ar) {
            btn.classList.add("correct"); right++; praise(letterAudio(l)); i++;
            setFb(fb, true, "Correct: " + r.letter.name + ".");
            setTimeout(step, 650);
          } else {
            btn.classList.add("wrong"); cue("no");
            setFb(fb, false, "Try again. Compare the dots and the shape.");
          }
        });
        body.appendChild(grid);
      }
      step();
    }
  });

  /* 5. hear the letter with its vowel, tap it in the alphabet */
  game({
    id: "listen-pick", group: "letters", title: "Hear and Pick", icon: I.letters,
    sub: "Listen to the letter, then tap it: short or long on the advanced level.",
    start: function (stage, api) {
      var TOTAL = LETTER28.length, i = 0, right = 0;
      bumpVowel(); bumpForm();
      var bar = progressBar(TOTAL);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= TOTAL) { api.win("Well done: " + right + " of " + TOTAL, "You know every letter by ear.", right === TOTAL ? 3 : 2); return; }
        bar.set(i); api.meta("Letter " + (i + 1) + " of " + TOTAL);
        var r = roundFor(i, true);
        var advanced = levelIs() === "advanced";
        body.appendChild(h("div", "ag-prompt ag-center", advanced ? "Which one do you hear: short or long?" : "Which letter do you hear?"));
        var acts = h("div", "ag-actions");
        acts.appendChild(listenRoundBtn(r));
        body.appendChild(acts);
        sayRound(r);
        body.appendChild(pickForm(r, function (btn, ok) {
          if (ok) {
            btn.classList.add("correct"); right++; praiseRound(r); i++;
            setFb(fb, true, "Correct: " + formText(r.letter, r.long) + " — " + r.letter.name + ", " + (r.long ? "long" : "short") + ".");
            setTimeout(step, 750);
          } else {
            btn.classList.add("wrong"); cue("no");
            setFb(fb, false, advanced ? "Try again. Is the vowel short or long?" : "Try again. Listen for the first sound.");
          }
        }));
      }
      step();
    }
  });

  /* 6. hear the letter, tap it on the plain alphabet */
  game({
    id: "hear-write", group: "letters", title: "Hear and Write", icon: I.grid,
    sub: "Listen to the letter with its vowel, then tap it on the whole alphabet.",
    start: function (stage, api) {
      var TOTAL = LETTER28.length, i = 0, right = 0;
      var bar = progressBar(TOTAL);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= TOTAL) { api.win("Well done: " + right + " of " + TOTAL, "You can hear a letter and find it.", right === TOTAL ? 3 : 2); return; }
        bar.set(i); api.meta("Letter " + (i + 1) + " of " + TOTAL);
        var r = roundFor(i);
        body.appendChild(h("div", "ag-prompt ag-center", "Listen, then tap the letter you heard"));
        var acts = h("div", "ag-actions");
        acts.appendChild(listenRoundBtn(r));
        body.appendChild(acts);
        sayRound(r);
        var grid = letterGrid("", function (btn, l) {
          if (l.ar === r.letter.ar) {
            btn.classList.add("correct"); right++; praiseRound(r); i++;
            setFb(fb, true, "Correct: " + r.syllable + " — " + r.reading + ".");
            setTimeout(step, 700);
          } else {
            btn.classList.add("wrong"); cue("no");
            setFb(fb, false, "Try again. Listen once more, then look at the shapes.");
          }
        });
        body.appendChild(grid);
      }
      step();
    }
  });

  /* ================= WORDS ================= */
  game({
    id: "word-builder", group: "words", title: "Build the Word", icon: I.word,
    sub: "Put the letters in order to make the word.",
    start: function (stage, api) {
      var rounds = roundsFor(8), i = 0, right = 0;
      var bar = progressBar(rounds);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= rounds) {
          api.win("Well done: " + right + " of " + rounds, "You built the words letter by letter.", right === rounds ? 3 : 2);
          return;
        }
        bar.set(i); api.meta("Round " + (i + 1) + " of " + rounds);
        var pool = bank("words", D.words).filter(function (w) { return marks(w.ar).length >= 3 && marks(w.ar).length <= 4; });
        var w = orderedPick(pool, 1, "word")[0];
        var letters = marks(w.ar).split("");
        var built = [];
        body.appendChild(h("div", "ag-prompt ag-center", "Build the word that means: " + w.en));
        addArt(body, w, "ag-art");
        var shown = h("div", "ag-built", "");
        body.appendChild(shown);
        var tiles = h("div", "ag-tiles");
        var btns = [];
        ordered(letters.map(function (ch, k) { return { ch: ch, k: k }; }), "tiles").forEach(function (o) {
          var b = h("button", "ag-tile", esc(o.ch));
          b.type = "button";
          b.onclick = function () {
            if (o.ch === letters[built.length]) {
              built.push(o.k); b.classList.add("used");
              shown.textContent = built.map(function (k2) { return letters[k2]; }).join("");
              if (built.length === letters.length) {
                right++; praise(wordAudio(w)); i++;
                setFb(fb, true, "Yes: " + w.ar + " means " + w.en + ".");
                setTimeout(step, 900);
              }
            } else {
              cue("no");
              setFb(fb, false, "Not yet. The next letter is not that one.");
            }
          };
          btns.push(b); tiles.appendChild(b);
        });
        body.appendChild(tiles);
      }
      step();
    }
  });

  game({
    id: "meaning-match", group: "words", title: "Word and Meaning", icon: I.word,
    sub: "Read the Arabic word and pick its English meaning.",
    start: function (stage, api) {
      var rounds = roundsFor(8), i = 0, right = 0;
      var bar = progressBar(rounds);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= rounds) {
          api.win("Well done: " + right + " of " + rounds, "You know these words.", right === rounds ? 3 : 2);
          return;
        }
        bar.set(i); api.meta("Round " + (i + 1) + " of " + rounds);
        var w = orderedPick(bank("words", D.words), 1, "word")[0];
        body.appendChild(h("div", "ag-prompt ag-center", "What does this word mean?"));
        addArt(body, w, "ag-art");
        body.appendChild(arBlock(w.ar, "", "big"));
        var opts = h("div", "ag-opts");
        var others = ordered(bank("words", D.words).filter(function (x) { return x.en !== w.en; }), "distr").slice(0, 3);
        ordered([w].concat(others), "opts").forEach(function (o) {
          opts.appendChild(optionBtn(o.en, null, function (btn) {
            if (o.en === w.en) {
              btn.classList.add("correct"); right++; praise(wordAudio(w)); i++;
              setFb(fb, true, "Correct: " + w.ar + " means " + w.en + ".");
              setTimeout(step, 650);
            } else {
              btn.classList.add("wrong"); cue("no");
              setFb(fb, false, "Try again. Read the letters of the word.");
            }
          }));
        });
        body.appendChild(opts);
      }
      step();
    }
  });

  game({
    id: "quran-memory", group: "words", title: "Quran Word Pairs", icon: I.grid,
    sub: "Open the cards two at a time and pair each Quran word with its meaning.",
    start: function (stage, api) {
      var chosen = orderedPick(bank("words", D.words), roundsFor(6), "cards");
      var cards = [];
      chosen.forEach(function (w, k) { cards.push({ pair: k, kind: "ar", w: w }); cards.push({ pair: k, kind: "en", w: w }); });
      cards = ordered(cards, "grid");
      var open = [], done = 0, moves = 0, lock = false;
      api.meta("0 moves");
      stage.appendChild(h("div", "ag-prompt ag-center", "Pair every word with its meaning"));
      var grid = h("div", "ag-pairs");
      stage.appendChild(grid);
      cards.forEach(function (c) {
        var b = h("button", "ag-pcard");
        b.type = "button";
        b.innerHTML = c.kind === "ar"
          ? '<span class="ag-pcard-ar">' + esc(c.w.ar) + "</span>"
          : '<span class="ag-pcard-en">' + esc(c.w.en) + "</span>";
        b.onclick = function () {
          if (lock || b.classList.contains("up") || b.classList.contains("done")) return;
          b.classList.add("up");
          open.push({ b: b, c: c });
          if (open.length === 2) {
            moves++; api.meta(moves + (moves === 1 ? " move" : " moves"));
            var a = open[0], z = open[1];
            if (a.c.pair === z.c.pair && a.c.kind !== z.c.kind) {
              a.b.classList.add("done"); z.b.classList.add("done");
              a.b.classList.remove("up"); z.b.classList.remove("up");
              done++; open = []; praise(null);
              if (done === 6) setTimeout(function () { api.win("All six pairs found", "You did it in " + moves + " moves.", 3); }, 350);
            } else {
              lock = true; cue("no");
              setTimeout(function () {
                [a, z].forEach(function (x) { x.b.classList.remove("up"); });
                open = []; lock = false;
              }, 800);
            }
          }
        };
        grid.appendChild(b);
      });
    }
  });

  game({
    id: "letter-hunt", group: "words", title: "Hidden Letter", icon: I.word,
    sub: "One letter is missing from the word. Which one?",
    start: function (stage, api) {
      var rounds = roundsFor(8), i = 0, right = 0;
      var bar = progressBar(rounds);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= rounds) {
          api.win("Well done: " + right + " of " + rounds, "You found the hidden letters.", right === rounds ? 3 : 2);
          return;
        }
        bar.set(i); api.meta("Round " + (i + 1) + " of " + rounds);
        var w = orderedPick(bank("words", D.words), 1, "word")[0];
        var letters = marks(w.ar).split("");
        var pos = Math.floor(Math.random() * letters.length);
        var answer = letters[pos];
        body.appendChild(h("div", "ag-prompt ag-center", "Which letter is missing?"));
        body.appendChild(h("div", "ag-hint ag-center", w.en));
        addArt(body, w, "ag-art small");
        var row = h("div", "ag-tiles");
        letters.forEach(function (ch, k) {
          if (k === pos) {
            var q = h("div", "ag-tile");
            q.style.borderStyle = "dashed";
            q.innerHTML = '<span style="font-family:Arial;font-size:26px;color:#b9b2a0">?</span>';
            row.appendChild(q);
          } else {
            row.appendChild(h("div", "ag-tile", esc(ch)));
          }
        });
        body.appendChild(row);
        var opts = h("div", "ag-opts");
        var info = bank("letters", D.letters).filter(function (x) { return x.ar === answer; })[0] || { ar: answer, name: answer };
        var others = ordered(bank("letters", D.letters).filter(function (x) { return x.ar !== answer; }), "distr").slice(0, 3);
        ordered([info].concat(others), "opts").forEach(function (o) {
          opts.appendChild(optionBtn(o.ar, o.name, function (btn) {
            if (o.ar === answer) {
              btn.classList.add("correct"); right++; praise(wordAudio(w)); i++;
              setFb(fb, true, "Correct: " + w.ar + " means " + w.en + ".");
              setTimeout(step, 750);
            } else {
              btn.classList.add("wrong"); cue("no");
              setFb(fb, false, "Try again. Say the word and listen for the missing letter.");
            }
          }, true));
        });
        body.appendChild(opts);
      }
      step();
    }
  });

  /* ================= QURAN ================= */
  game({
    id: "verse-order", group: "quran", title: "Order the Ayahs", icon: I.quran,
    sub: "Put the ayahs of a short surah back in order.",
    start: function (stage, api) {
      var usable = bank("surahs", D.surahs).filter(function (x) { return x.ayahs.length >= 3 && x.ayahs.length <= 6; });
      if (!usable.length) usable = D.surahs.filter(function (x) { return x.ayahs.length >= 3 && x.ayahs.length <= 6; });
      var s = orderedPick(usable, 1, "surah")[0];
      var order = s.ayahs.slice();
      var pool = ordered(order, "ayahs"), placed = 0, misses = 0;
      api.meta(s.name + ": " + order.length + " ayahs");
      stage.appendChild(h("div", "ag-prompt ag-center", "Tap the ayahs in the right order: " + s.name + " (" + s.arName + ")"));
      var list = h("div", "ag-lines");
      stage.appendChild(list);
      var fb = fbBox();
      stage.appendChild(fb);
      pool.forEach(function (a) {
        var row = h("button", "ag-line");
        row.type = "button";
        row.appendChild(h("span", "ag-line-n", "?"));
        row.appendChild(h("span", "ag-line-ar", esc(a.ar)));
        row.onclick = function () {
          if (row.disabled) return;
          if (a.n === order[placed].n) {
            placed++;
            row.querySelector(".ag-line-n").textContent = String(a.n);
            row.classList.add("placed");
            row.disabled = true;
            praise(null);
            setFb(fb, true, "Correct: ayah " + a.n + ". " + a.en);
            api.meta(placed + " of " + order.length + " in place");
            if (placed === order.length) {
              setTimeout(function () { api.win("The surah is in order", s.name + ": " + s.arName + ".", misses === 0 ? 3 : 2); }, 500);
            }
          } else {
            misses++; cue("no");
            row.classList.add("wrongline");
            setTimeout(function () { row.classList.remove("wrongline"); }, 600);
            setFb(fb, false, "Not this one. Which ayah comes next?");
          }
        };
        list.appendChild(row);
      });
    }
  });

  var COMPLETE = [
    { show: "إِنَّ الْإِنْسَانَ لَفِي ____", answer: "خُسْرٍ", gloss: "loss", src: "Al-Asr 103:2",
      opts: [{ w: "خُسْرٍ", g: "loss" }, { w: "نُورٍ", g: "light" }, { w: "عِلْمٍ", g: "knowledge" }, { w: "صَبْرٍ", g: "patience" }] },
    { show: "اللَّهُ ____", answer: "الصَّمَدُ", gloss: "the one everyone needs", src: "Al-Ikhlas 112:2",
      opts: [{ w: "الصَّمَدُ", g: "the one everyone needs" }, { w: "الْعَزِيزُ", g: "the Almighty" }, { w: "الرَّحْمَٰنُ", g: "the Most Merciful" }, { w: "الْخَبِيرُ", g: "the All-Aware" }] },
    { show: "إِنَّا أَعْطَيْنَاكَ ____", answer: "الْكَوْثَرَ", gloss: "the Kawthar river", src: "Al-Kawthar 108:1",
      opts: [{ w: "الْكَوْثَرَ", g: "the Kawthar river" }, { w: "الْكِتَابَ", g: "the Book" }, { w: "الْحِكْمَةَ", g: "wisdom" }, { w: "النُّورَ", g: "light" }] },
    { show: "قُلْ أَعُوذُ بِرَبِّ ____", answer: "الْفَلَقِ", gloss: "the dawn", src: "Al-Falaq 113:1",
      opts: [{ w: "الْفَلَقِ", g: "the dawn" }, { w: "النَّاسِ", g: "people" }, { w: "الْعَالَمِينَ", g: "the worlds" }, { w: "الْمَلَائِكَةِ", g: "the angels" }] },
    { show: "لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ ____ شَهْرٍ", answer: "أَلْفِ", gloss: "a thousand", src: "Al-Qadr 97:3",
      opts: [{ w: "أَلْفِ", g: "a thousand" }, { w: "مِائَةِ", g: "a hundred" }, { w: "عَشَرَةِ", g: "ten" }, { w: "خَمْسِينَ", g: "fifty" }] },
    { show: "فَإِنَّ مَعَ ____ يُسْرًا", answer: "الْعُسْرِ", gloss: "the hardship", src: "Ash-Sharh 94:5",
      opts: [{ w: "الْعُسْرِ", g: "the hardship" }, { w: "الصَّبْرِ", g: "patience" }, { w: "الْعِلْمِ", g: "knowledge" }, { w: "النُّورِ", g: "light" }] },
    { show: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ ____", answer: "نَسْتَعِينُ", gloss: "we ask for help", src: "Al-Fatihah 1:5",
      opts: [{ w: "نَسْتَعِينُ", g: "we ask for help" }, { w: "نَشْكُرُ", g: "we thank" }, { w: "نَدْعُو", g: "we call" }, { w: "نَعْلَمُ", g: "we know" }] },
    { show: "قُلْ أَعُوذُ بِرَبِّ ____", answer: "النَّاسِ", gloss: "people", src: "An-Nas 114:1",
      opts: [{ w: "النَّاسِ", g: "people" }, { w: "الْفَلَقِ", g: "the dawn" }, { w: "الْكِتَابِ", g: "the Book" }, { w: "الْعَرْشِ", g: "the throne" }] }
  ];

  game({
    id: "complete-ayah", group: "quran", title: "Complete the Ayah", icon: I.quran,
    sub: "One word is missing from the ayah. Choose it.",
    start: function (stage, api) {
      var pool = ordered(bank("complete", COMPLETE)), i = 0, right = 0;
      var bar = progressBar(pool.length);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= pool.length) {
          api.win("Well done: " + right + " of " + pool.length, "You know these ayahs.", right === pool.length ? 3 : 2);
          return;
        }
        bar.set(i); api.meta("Ayah " + (i + 1) + " of " + pool.length);
        var it = pool[i];
        body.appendChild(h("div", "ag-prompt ag-center", "Complete the ayah"));
        var wrap = h("div", "ag-ayah-wrap");
        wrap.appendChild(h("div", "ag-ayah", esc(it.show)));
        wrap.appendChild(h("div", "ag-src", it.src));
        body.appendChild(wrap);
        var opts = h("div", "ag-opts");
        ordered(it.opts, "opts").forEach(function (o) {
          opts.appendChild(optionBtn(o.w, o.g, function (btn) {
            if (o.w === it.answer) {
              btn.classList.add("correct"); right++; praise(null); i++;
              setFb(fb, true, "Correct: " + it.answer + " (" + it.gloss + ").");
              setTimeout(step, 800);
            } else {
              btn.classList.add("wrong"); cue("no");
              setFb(fb, false, "Try again. Read the whole ayah and listen for the missing word.");
            }
          }, true));
        });
        body.appendChild(opts);
      }
      step();
    }
  });

  game({
    id: "name-surah", group: "quran", title: "Name the Surah", icon: I.quran,
    sub: "Read the ayah and choose the surah it comes from.",
    start: function (stage, api) {
      var pool = ordered(bank("famous", D.famous)), i = 0, right = 0;
      var bar = progressBar(pool.length);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      var names = [];
      bank("surahs", D.surahs).forEach(function (s) { if (names.indexOf(s.name) < 0) names.push(s.name); });
      bank("famous", D.famous).forEach(function (f) { if (names.indexOf(f.surah) < 0) names.push(f.surah); });
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= pool.length) {
          api.win("Well done: " + right + " of " + pool.length, "You can place these ayahs.", right === pool.length ? 3 : 2);
          return;
        }
        bar.set(i); api.meta("Ayah " + (i + 1) + " of " + pool.length);
        var it = pool[i];
        body.appendChild(h("div", "ag-prompt ag-center", "Which surah is this ayah from?"));
        var wrap = h("div", "ag-ayah-wrap");
        wrap.appendChild(h("div", "ag-ayah", esc(it.ar)));
        wrap.appendChild(h("div", "ag-en ag-center", esc(it.en)));
        body.appendChild(wrap);
        var opts = h("div", "ag-opts");
        var others = ordered(names.filter(function (n) { return n !== it.surah; }), "distr").slice(0, 3);
        ordered([it.surah].concat(others), "opts").forEach(function (n) {
          opts.appendChild(optionBtn(n, null, function (btn) {
            if (n === it.surah) {
              btn.classList.add("correct"); right++; praise(null); i++;
              setFb(fb, true, "Correct: " + it.surah + " " + it.n + ":" + it.ayah + ".");
              setTimeout(step, 800);
            } else {
              btn.classList.add("wrong"); cue("no");
              setFb(fb, false, "Try again. Which surah have you heard this ayah in?");
            }
          }));
        });
        body.appendChild(opts);
      }
      step();
    }
  });

  game({
    id: "surah-order", group: "quran", title: "Surah Order", icon: I.quran,
    sub: "Put four surahs in the order they come in the mushaf.",
    start: function (stage, api) {
      var SU = [
        { n: 1, name: "Al-Fatihah", ar: "الفاتحة" }, { n: 2, name: "Al-Baqarah", ar: "البقرة" },
        { n: 3, name: "Al-Imran", ar: "آل عمران" }, { n: 4, name: "An-Nisa", ar: "النساء" },
        { n: 5, name: "Al-Maidah", ar: "المائدة" }, { n: 6, name: "Al-An'am", ar: "الأنعام" }
      ];
      var start = Math.floor(Math.random() * 3);
      var order = SU.slice(start, start + 4);
      var pool = ordered(order, "surah"), placed = 0;
      api.meta("4 surahs");
      stage.appendChild(h("div", "ag-prompt ag-center", "Tap the surahs in the order of the mushaf, from first to last"));
      var list = h("div", "ag-lines");
      stage.appendChild(list);
      var fb = fbBox();
      stage.appendChild(fb);
      pool.forEach(function (s) {
        var row = h("button", "ag-line");
        row.type = "button";
        row.appendChild(h("span", "ag-line-n", "?"));
        var body2 = h("span", "ag-line-ar");
        body2.style.fontFamily = "Arial,sans-serif";
        body2.style.fontSize = "19px";
        body2.style.fontWeight = "bold";
        body2.style.direction = "ltr";
        body2.innerHTML = esc(s.name) + ' <span style="font-family:var(--ar);font-weight:400;font-size:23px">' + esc(s.ar) + "</span>";
        row.appendChild(body2);
        row.onclick = function () {
          if (row.disabled) return;
          if (s.n === order[placed].n) {
            placed++;
            row.querySelector(".ag-line-n").textContent = String(placed);
            row.classList.add("placed");
            row.disabled = true;
            praise(null);
            setFb(fb, true, "Correct: " + s.name + " is number " + s.n + " in the mushaf.");
            if (placed === order.length) {
              setTimeout(function () { api.win("In order", "Al-Fatihah comes first, then Al-Baqarah, and so on.", 3); }, 500);
            }
          } else {
            cue("no");
            row.classList.add("wrongline");
            setTimeout(function () { row.classList.remove("wrongline"); }, 600);
            setFb(fb, false, "Not this one. Which of these comes first in the mushaf?");
          }
        };
        list.appendChild(row);
      });
    }
  });

  /* ---- letter audio: fixed file per letter, so the Sheikh's own recordings can replace them ---- */
  function letterAudio(l) {
    var i = D.letters.indexOf(l) + 1;
    if (i < 1) return null;
    return "/assets/audio/letters/letter-" + (i < 10 ? "0" : "") + i + ".mp3";
  }
  function playFile(src) {
    if (!src) return false;
    try {
      var a = clips[src];
      if (!a) { a = clips[src] = new Audio(src); a.preload = "auto"; }
      a.currentTime = 0; a.volume = 1;
      var p = a.play();
      if (p && p.catch) p.catch(function () {});
      return true;
    } catch (e) { return false; }
  }
  function listenButton(src, text) {
    if (!src) return null;
    var b = h("button", "ag-btn", "\u25B6 " + (text || "Listen"));
    b.type = "button";
    b.onclick = function () { playFile(src); };
    return b;
  }

  /* ================= READING AND WRITING (Nur al-Bayan order) ================= */
  /* every word carries the number of its recording: /assets/audio/words/word-NN.mp3 */
  function wordAudio(w) {
    if (!w || !w.n) return null;
    var n = String(w.n);
    return "/assets/audio/words/word-" + (n.length < 2 ? "0" + n : n) + ".mp3";
  }
  function stageBank(tag) {
    return (D.stages || []).filter(function (w) { return w.stage === tag; });
  }
  function marksOf(s) { return String(s); }
  function harakaOf(ch) {
    return /[\u064B]/.test(ch) ? "fathatan" : /[\u064C]/.test(ch) ? "dammatan" : /[\u064D]/.test(ch) ? "kasratan" : "";
  }
  /* the letter that carries a given mark in a word */
  function carrier(word, mark) {
    for (var i = 0; i < word.length - 1; i++) if (word.charAt(i + 1) === mark) return word.charAt(i);
    return "";
  }

  /* a small quiz engine: each round shows one word and asks one question about it */
  function wordQuiz(def) {
    game({
      id: def.id, group: "words", title: def.title, icon: I.word, sub: def.sub,
      start: function (stage, api) {
        var source = def.fromWords ? (D.words || []) : (def.bank ? bank(def.bank, stageBank(def.bank)) : stageBank(def.bankName));
        var pool = orderedPick(source, Math.min(roundsFor(6), source.length), "round"), i = 0, right = 0;
        var bar = progressBar(pool.length);
        stage.appendChild(bar.el);
        var body = h("div");
        stage.appendChild(body);
        var fb = fbBox();
        stage.appendChild(fb);
        function step() {
          clear(body); fb.className = "ag-fb";
          if (i >= pool.length) {
            api.win("Well done: " + right + " of " + pool.length, def.done || "You can hear it and read it.", right === pool.length ? 3 : 2);
            return;
          }
          bar.set(i); api.meta("Word " + (i + 1) + " of " + pool.length);
          var w = pool[i];
          body.appendChild(h("div", "ag-prompt ag-center", def.question(w)));
          var wrap = h("div", "ag-ayah-wrap");
          addArt(body, w, "ag-art small");
          wrap.appendChild(h("div", "ag-ayah", esc(def.show ? def.show(w) : w.ar)));
          wrap.appendChild(h("div", "ag-src", w.en));
          body.appendChild(wrap);
          var src = wordAudio(w);
          if (src) {
            var acts = h("div", "ag-actions");
            var lb = listenButton(src, "Listen");
            if (lb) acts.appendChild(lb);
            body.appendChild(acts);
          }
          var opts = h("div", "ag-opts");
          ordered(def.options(w), "opts").forEach(function (o) {
            opts.appendChild(optionBtn(o.t, o.sub, function (btn) {
              if (o.ok) {
                btn.classList.add("correct"); right++; praise(wordAudio(w)); i++;
                setFb(fb, true, "Correct: " + w.ar + " (" + w.en + ").");
                setTimeout(step, 800);
              } else {
                btn.classList.add("wrong"); cue("no");
                setFb(fb, false, "Try again. Look at the marks on the letters.");
              }
            }, o.ar !== false));
          });
          body.appendChild(opts);
        }
        step();
      }
    });
  }

  var TANWEEN_NAME = { "\u064B": "fathatan", "\u064C": "dammatan", "\u064D": "kasratan" };

  /* which tanween does this word carry? */
  wordQuiz({
    id: "tanween-type", title: "Which Tanween?", bankName: "tanween",
    sub: "Read the word and say which tanween it ends with.",
    question: function () { return "Which tanween is on the last letter?"; },
    done: "You can tell the three tanween apart.",
    options: function (w) {
      var last = w.ar.charAt(w.ar.length - 1);
      var mine = TANWEEN_NAME[last] || TANWEEN_NAME[w.ar.charAt(w.ar.length - 2)];
      var all = [
        { key: "fathatan", t: "\u064B fathatan", sub: "an" },
        { key: "kasratan", t: "\u064D kasratan", sub: "in" },
        { key: "dammatan", t: "\u064C dammatan", sub: "un" }
      ];
      return all.map(function (o) { return { t: o.t, sub: o.sub, ok: o.key === mine, ar: false }; });
    }
  });

  /* which madd letter is in the word? */
  wordQuiz({
    id: "madd-type", title: "Which Madd?", bankName: "madd",
    sub: "Read the word and find the madd letter.",
    question: function () { return "Which madd letter is in this word?"; },
    done: "You know the three madd letters.",
    options: function (w) {
      var has = function (ch) { return w.ar.indexOf(ch) >= 0; };
      var mine = has("\u0627") ? "alif" : has("\u0648") ? "waw" : "ya";
      return [
        { t: "\u0627 alif", sub: "aa", ok: mine === "alif" },
        { t: "\u064A ya", sub: "ee", ok: mine === "ya" },
        { t: "\u0648 waw", sub: "oo", ok: mine === "waw" }
      ];
    }
  });

  /* which letter carries the sukun? */
  wordQuiz({
    id: "sukun-letter", title: "Find the Sukun", bankName: "sukun",
    sub: "One letter carries a sukun. Which one?",
    question: function () { return "Which letter carries the sukun?"; },
    done: "You can see the sukun.",
    options: function (w) {
      var mine = carrier(w.ar, "\u0652");
      var letters = marks(w.ar).split("");
      var others = ordered(letters.filter(function (c) { return c !== mine; }), "distr").slice(0, 2);
      return ordered([mine].concat(others), "opts").map(function (c) {
        return { t: c, sub: "", ok: c === mine };
      });
    }
  });

  /* which letter carries the shadda? */
  wordQuiz({
    id: "shadda-letter", title: "Find the Shadda", bankName: "shadda",
    sub: "One letter is doubled with a shadda. Which one?",
    question: function () { return "Which letter carries the shadda?"; },
    done: "You can see the shadda.",
    options: function (w) {
      var mine = carrier(w.ar, "\u0651");
      var letters = marks(w.ar).split("");
      var others = ordered(letters.filter(function (c) { return c !== mine; }), "distr").slice(0, 2);
      return ordered([mine].concat(others), "opts").map(function (c) {
        return { t: c, sub: "", ok: c === mine };
      });
    }
  });

  /* where does a letter sit in the word? */
  wordQuiz({
    id: "letter-position", title: "First, Middle or Last", fromWords: true,
    sub: "Find the letter and say where it sits in the word.",
    question: function (w) {
      var pos = Math.floor(Math.random() * marks(w.ar).length);
      w._pos = pos;
      return "Where is " + marks(w.ar).charAt(pos) + " in this word?";
    },
    done: "You can place a letter inside a word.",
    options: function (w) {
      var n = marks(w.ar).length, p = w._pos || 0;
      var mine = p === 0 ? "first" : (p === n - 1 ? "last" : "middle");
      return ["first", "middle", "last"].map(function (k) { return { t: k, sub: "", ok: k === mine }; });
    }
  });

  /* join the letters into the word */
  wordQuiz({
    id: "join-letters", title: "Join the Letters", fromWords: true,
    sub: "The letters are written apart. Which word do they make?",
    question: function () { return "Join these letters: which word do they make?"; },
    show: function (w) { return marks(w.ar).split("").join(" \u200D "); },
    done: "You can join letters into a word.",
    options: function (w) {
      var others = ordered((D.words || []).filter(function (x) { return x.ar !== w.ar; }), "distr").slice(0, 3);
      return ordered([w].concat(others), "opts").map(function (o) {
        return { t: o.ar, sub: o.en, ok: o.ar === w.ar };
      });
    }
  });

  /* hear the word, then build it from its letters */
  game({
    id: "hear-word", group: "words", title: "Hear and Build", icon: I.word,
    sub: "Listen to the word, then put its letters in order.",
    start: function (stage, api) {
      var source = bank("words", (D.stages || []).filter(function (w) { return w.stage !== "tanween"; }));
      var pool = orderedPick(source, Math.min(roundsFor(6), source.length), "round"), i = 0, right = 0;
      var bar = progressBar(pool.length);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= pool.length) {
          api.win("Well done: " + right + " of " + pool.length, "You can write what you hear.", right === pool.length ? 3 : 2);
          return;
        }
        bar.set(i); api.meta("Word " + (i + 1) + " of " + pool.length);
        var w = pool[i];
        var letters = marks(w.ar).split("");
        var built = [];
        body.appendChild(h("div", "ag-prompt ag-center", "Listen, then build the word"));
        body.appendChild(h("div", "ag-hint ag-center", w.en));
        addArt(body, w, "ag-art small");
        var acts = h("div", "ag-actions");
        var lb = listenButton(wordAudio(w), "Listen again");
        if (lb) acts.appendChild(lb);
        body.appendChild(acts);
        playFile(wordAudio(w));
        var shown = h("div", "ag-built", "");
        body.appendChild(shown);
        var tiles = h("div", "ag-tiles");
        ordered(letters.map(function (c) { return c; }), "tiles").forEach(function (c) {
          var b = h("button", "ag-tile", esc(c));
          b.type = "button";
          b.onclick = function () {
            if (c === letters[built.length]) {
              built.push(c); b.classList.add("used");
              shown.textContent = built.join("");
              if (built.length === letters.length) {
                right++; praise(wordAudio(w)); i++;
                setFb(fb, true, "Yes: " + w.ar + " (" + w.en + ").");
                setTimeout(step, 900);
              }
            } else { cue("no"); setFb(fb, false, "Not yet. Listen again and start with the first letter."); }
          };
          tiles.appendChild(b);
        });
        body.appendChild(tiles);
      }
      step();
    }
  });

  /* ================= FUN ================= */
  game({
    id: "hajji-game", group: "fun", title: "Hajji Game", icon: I.xo,
    sub: "X and O for two players on one screen, or against the computer.",
    start: function (stage, api) {
      var lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
      var names = loadNames();
      var board, turn, over, mode, starter = "X";
      /* ---- online play: two devices, one room code, nothing stored anywhere ---- */
      var net = null;           /* { peer, conn, role: "host"|"guest", code } */
      var netNames = null;      /* names agreed when the room was made */
      var grid, turnEl, fb;

      function loadNames() {
        try {
          var v = JSON.parse(localStorage.getItem("ag-hajji-names") || "null");
          if (v && v[0] && v[1]) return v;
        } catch (e) {}
        return ["Player 1", "Player 2"];
      }
      function saveNames(n) { try { localStorage.setItem("ag-hajji-names", JSON.stringify(n)); } catch (e) {} }

      /* ---- online: PeerJS rooms, host is X, guest is O ---- */
      function onlineLoad(cb) {
        if (window.Peer) { cb(); return; }
        var sc = document.createElement("script");
        sc.src = "/assets/games/peerjs.min.js";
        sc.onload = function () { cb(); };
        sc.onerror = function () { setFb(fb || stage, false, "Could not load the online part. Check the connection and try again."); };
        document.head.appendChild(sc);
      }
      function roomCode() {
        var A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", out = "";
        for (var i = 0; i < 4; i++) out += A.charAt(Math.floor(Math.random() * A.length));
        return out;
      }
      function netClose() {
        try { if (net && net.conn) net.conn.close(); } catch (e) {}
        try { if (net && net.peer) net.peer.destroy(); } catch (e) {}
        net = null;
      }
      function netSend(msg) {
        try { if (net && net.conn && net.conn.open) net.conn.send(msg); } catch (e) {}
      }
      function netState() { netSend({ t: "state", board: board, turn: turn, over: over }); }
      function netApply(m) {
        if (!m || m.t !== "state") return;
        board = m.board.slice(0, 9); turn = m.turn; over = !!m.over;
        paint();
        if (winner(board) || board.indexOf("") < 0) finish();
      }
      /* ---- invite: a link, a QR, and the four letters as a fallback ---- */
      function inviteLink(code) { return location.origin + "/games/#hajji/" + code; }
      function inviteMsg(code) { return "Play X and O with me · العب معايا: " + inviteLink(code); }
      function copyText(t, done) {
        var fallback = function () {
          var ta = document.createElement("textarea");
          ta.value = t; ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
          document.body.appendChild(ta);
          try { ta.focus(); ta.select(); } catch (e) {}
          var ok = false;
          try { ok = document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(ta);
          done(ok);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(t).then(function () { done(true); }, fallback);
        } else fallback();
      }
      function qrLoad(cb) {
        if (window.qrcode) { cb(); return; }
        var sc = document.createElement("script");
        sc.src = "/assets/games/qr.js";
        sc.onload = function () { cb(); };
        document.head.appendChild(sc);
      }
      function qrEl(url) {
        var box = h("div", "");
        box.style.cssText = "display:flex;justify-content:center;margin:8px 0 2px";
        var holder = h("div", "");
        holder.style.cssText = "background:#fff;border:2px solid #e6dfc9;border-radius:12px;padding:10px;line-height:0;min-width:60px;min-height:60px";
        box.appendChild(holder);
        qrLoad(function () {
          try {
            var qr = window.qrcode(0, "M");
            qr.addData(url); qr.make();
            holder.innerHTML = qr.createSvgTag(5, 1);
            var svg = holder.querySelector("svg");
            if (svg) {
              svg.style.width = "176px"; svg.style.height = "176px";
              svg.setAttribute("shape-rendering", "crispEdges");
            }
          } catch (e) {}
        });
        return box;
      }
      function invitePanel(code) {
        var wrap = h("div", "");
        wrap.style.cssText = "margin:14px 0 4px;text-align:center";
        wrap.appendChild(qrEl(inviteLink(code)));
        wrap.appendChild(h("div", "ag-hint ag-center", "Point the other phone's camera at the code · صوّر الكود بكاميرا الموبايل"));
        var acts = h("div", "ag-actions");
        var said = h("div", "ag-hint ag-center", "");
        var share = h("button", "ag-btn", "Invite player · ادعُ لاعب");
        share.onclick = function () {
          if (navigator.share) {
            navigator.share({ title: "ELREFAEI ACADEMY", text: inviteMsg(code), url: inviteLink(code) }).catch(function () {});
            return;
          }
          copyText(inviteLink(code), function (ok) {
            said.textContent = ok ? "Link copied. Send it to the other player. · اتنسخ، ابعته للتاني." : inviteLink(code);
          });
        };
        var copy = h("button", "ag-btn ghost", "Copy link · انسخ اللينك");
        copy.onclick = function () {
          copyText(inviteLink(code), function (ok) {
            said.textContent = ok ? "Link copied. · اتنسخ اللينك." : inviteLink(code);
          });
        };
        var wa = document.createElement("a");
        wa.className = "ag-btn ghost";
        wa.textContent = "WhatsApp · واتساب";
        wa.href = "https://wa.me/?text=" + encodeURIComponent(inviteMsg(code));
        wa.target = "_blank"; wa.rel = "noopener";
        acts.appendChild(share); acts.appendChild(copy); acts.appendChild(wa);
        wrap.appendChild(acts);
        wrap.appendChild(said);
        return wrap;
      }

      function onlinePanel(room) {
        clear(stage); api.meta("");
        var pre = (typeof room === "string") ? room.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4) : "";
        stage.appendChild(h("div", "ag-prompt ag-center", "Play online"));
        stage.appendChild(h("div", "ag-hint ag-center", "Make a room, send the link, and the other player taps it. · اعمل غرفة وابعت اللينك، والتاني يكبس ويدخل."));

        var box = h("div", "ag-ayah-wrap");
        var nameIn = h("input", "");
        nameIn.type = "text"; nameIn.maxLength = 18;
        nameIn.value = pre ? (names[1] || "Player 2") : (names[0] || "Player 1");
        nameIn.setAttribute("aria-label", "Your name");
        nameIn.style.cssText = "width:100%;padding:12px 14px;border:2px solid #e6dfc9;border-radius:10px;font-size:18px;margin:6px 0 12px;background:#fff;color:#092b24;font-family:Arial";
        box.appendChild(h("div", "ag-en", "Your name · اسمك")); box.appendChild(nameIn);
        var codeIn = h("input", "");
        codeIn.type = "text"; codeIn.maxLength = 4;
        codeIn.placeholder = "ABCD";
        codeIn.value = pre;
        codeIn.setAttribute("aria-label", "Room code");
        codeIn.style.cssText = "width:100%;padding:14px;border:2px solid #e6dfc9;border-radius:10px;font:800 24px Arial;letter-spacing:.35em;text-align:center;text-transform:uppercase;margin:6px 0 12px;background:#fff;color:#092b24";
        box.appendChild(h("div", "ag-en", "Room code (fallback) · كود الغرفة (احتياطي)")); box.appendChild(codeIn);
        stage.appendChild(box);

        var status = h("div", "ag-hint ag-center", "");
        var inviteSlot = h("div", "");
        inviteSlot.style.display = "none";
        var acts = h("div", "ag-actions");
        var make = h("button", "ag-btn", "Make a room · اعمل غرفة");
        var join = h("button", "ag-btn ghost", "Join with the code · ادخل بالكود");
        var back = h("button", "ag-btn ghost", "Back · رجوع");
        back.onclick = function () { netClose(); setup(); };

        make.onclick = function () {
          var me = (nameIn.value || "").trim() || "Player 1";
          onlineLoad(function () {
            netClose();
            var code = roomCode();
            var peer = new Peer("mrf-hajji-" + code, { debug: 0 });
            net = { peer: peer, conn: null, role: "host", code: code };
            status.innerHTML = "Room · الغرفة: <b style=\"font-size:26px;letter-spacing:.3em\">" + code + "</b><br>Waiting for the other player… · مستني اللاعب التاني…";
            box.style.display = "none";
            acts.style.display = "none";
            clear(inviteSlot);
            inviteSlot.appendChild(invitePanel(code));
            inviteSlot.style.display = "";
            peer.on("error", function (e) {
              status.textContent = /unavailable/.test((e && e.type) || "") ? "That code is busy. Try again. · الكود مشغول، جرّب تاني." : "Connection problem. Try again.";
            });
            peer.on("connection", function (conn) {
              net.conn = conn;
              conn.on("open", function () {
                status.innerHTML = "Connected! You are X. · اتوصلتوا. انت X.";
                inviteSlot.style.display = "none";
                conn.on("data", function (m) {
                  if (m && m.t === "hello") { netNames = [me, (m.name || "Player 2").slice(0, 18)]; mode = "online"; starter = "X"; newRound(); netSend({ t: "start", names: netNames, starter: "X" }); }
                  else netApply(m);
                });
                conn.on("close", function () { if (mode === "online") { setFb(fb, false, "The other player left. · اللاعب التاني خرج."); } });
              });
            });
          });
        };

        function doJoin(rawName, rawCode) {
          var me = (rawName || "").trim() || "Player 2";
          var code = (rawCode || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
          if (code.length !== 4) { status.textContent = "Type the four letters of the code. · اكتب الأربع حروف."; try { codeIn.focus(); } catch (e) {} return; }
          codeIn.value = code;
          onlineLoad(function () {
            netClose();
            var peer = new Peer({ debug: 0 });
            net = { peer: peer, conn: null, role: "guest", code: code };
            status.textContent = "Joining room " + code + "… · بدخل الغرفة…";
            box.style.display = "none";
            acts.style.display = "none";
            var opened = false;
            var giveUp = function () {
              if (opened) return;
              status.textContent = "Room " + code + " is not open. Ask for a fresh link. · الغرفة مش مفتوحة، اطلب لينك جديد.";
              box.style.display = ""; acts.style.display = "";
            };
            setTimeout(giveUp, 12000);
            peer.on("open", function () {
              var conn = peer.connect("mrf-hajji-" + code, { reliable: true });
              net.conn = conn;
              conn.on("open", function () {
                opened = true;
                status.textContent = "Connected! You are O. · اتوصلت. انت O.";
                conn.send({ t: "hello", name: me });
              });
              conn.on("data", function (m) {
                if (m && m.t === "start") { netNames = m.names || ["Player 1", me]; names = netNames; mode = "online"; starter = m.starter || "X"; newRound(); }
                else netApply(m);
              });
              conn.on("close", function () { if (mode === "online") setFb(fb, false, "The other player left. · اللاعب التاني خرج."); });
            });
            peer.on("error", function () { giveUp(); });
          });
        }

        join.onclick = function () { doJoin(nameIn.value, codeIn.value); };
        codeIn.onkeydown = function (e) { if (e.key === "Enter") doJoin(nameIn.value, codeIn.value); };
        acts.appendChild(make); acts.appendChild(join); acts.appendChild(back);
        stage.appendChild(status); stage.appendChild(acts); stage.appendChild(inviteSlot);
        stage.appendChild(h("div", "ag-hint ag-center", "Nothing is saved: the room lives only while you both have the page open. · مفيش أي حاجة بتتخزن: الغرفة بتعيش طول ما الصفحة مفتوحة."));

        if (pre.length === 4) {
          /* came in from an invite link: join straight away, no typing */
          var guestName = (names[1] || "").trim() || "Player 2";
          doJoin(guestName, pre);
        }
      }
      window.addEventListener("pagehide", netClose);

      /* ---- start screen: who is playing ---- */
      function setup() {
        clear(stage);
        api.meta("");
        stage.appendChild(h("div", "ag-prompt ag-center", "Who is playing?"));
        stage.appendChild(h("div", "ag-hint ag-center", "Two players share this screen and take turns. One tap is enough."));

        var box = h("div", "ag-ayah-wrap");
        box.appendChild(h("div", "ag-en", "Player X"));
        var inX = h("input", "");
        inX.type = "text"; inX.value = names[0]; inX.maxLength = 18;
        inX.setAttribute("aria-label", "Name of player X");
        inX.style.cssText = "width:100%;padding:12px 14px;border:2px solid #e6dfc9;border-radius:10px;font-size:18px;margin:6px 0 14px;background:#fff;color:#092b24;font-family:Arial";
        box.appendChild(inX);
        box.appendChild(h("div", "ag-en", "Player O"));
        var inO = h("input", "");
        inO.type = "text"; inO.value = names[1]; inO.maxLength = 18;
        inO.setAttribute("aria-label", "Name of player O");
        inO.style.cssText = inX.style.cssText;
        box.appendChild(inO);
        stage.appendChild(box);

        var acts = h("div", "ag-actions");
        var go = h("button", "ag-btn", "Start the game");
        go.onclick = function () {
          var a = (inX.value || "").trim() || "Player 1";
          var b = (inO.value || "").trim() || "Player 2";
          names = [a, b]; saveNames(names);
          mode = "two"; newRound();
        };
        var cpu = h("button", "ag-btn ghost", "Play against the computer");
        cpu.onclick = function () { mode = "cpu"; names = [(inX.value || "").trim() || "You", "Computer"]; newRound(); };
        var online = h("button", "ag-btn ghost", "Play online · العب أونلاين");
        online.onclick = function () { onlinePanel(); };
        acts.appendChild(go); acts.appendChild(cpu); acts.appendChild(online);
        stage.appendChild(acts);
        try { inX.focus(); } catch (e) {}
      }

      function who(side) {
        var n = (mode === "online" && netNames) ? netNames : names;
        return side === "X" ? n[0] : n[1];
      }

      function newRound() {
        board = ["", "", "", "", "", "", "", "", ""];
        turn = starter; over = false;
        clear(stage);
        var bar = h("div", "ag-bar");
        bar.style.marginBottom = "6px";
        var again = h("button", "ag-back", "Change players");
        again.onclick = setup;
        var fresh = h("button", "ag-back", "New round");
        fresh.onclick = newRound;
        bar.appendChild(again); bar.appendChild(fresh);
        stage.appendChild(bar);

        turnEl = h("div", "ag-turn", "");
        grid = h("div", "ag-xo");
        grid.style.maxWidth = "440px";
        fb = fbBox();
        stage.appendChild(turnEl); stage.appendChild(grid); stage.appendChild(fb);
        paint();
        if (mode === "cpu" && turn === "O") setTimeout(cpu, 350);
      }

      function winner(b) {
        for (var i = 0; i < lines.length; i++) {
          var l = lines[i];
          if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return { who: b[l[0]], line: l };
        }
        return null;
      }
      function minimax(b, player) {
        var w = winner(b);
        if (w) return { score: w.who === "O" ? 10 : -10, move: -1 };
        if (b.indexOf("") < 0) return { score: 0, move: -1 };
        var best = { score: player === "O" ? -99 : 99, move: -1 };
        for (var i = 0; i < 9; i++) {
          if (b[i]) continue;
          b[i] = player;
          var r = minimax(b, player === "O" ? "X" : "O");
          b[i] = "";
          if (player === "O" ? r.score > best.score : r.score < best.score) best = { score: r.score, move: i };
        }
        return best;
      }
      function paint() {
        clear(grid);
        board.forEach(function (v, i) {
          var b = h("button", v === "X" ? "x" : (v === "O" ? "o" : ""), v === "X" ? "X" : (v === "O" ? "O" : ""));
          b.type = "button";
          b.style.touchAction = "manipulation";
          b.setAttribute("aria-label", "Square " + (i + 1) + (v ? ": " + v : ": empty"));
          b.onclick = function () { tap(i); };
          grid.appendChild(b);
        });
        var w = winner(board);
        if (w) w.line.forEach(function (i) { grid.children[i].classList.add("win"); });
        if (over) turnEl.textContent = "";
        else turnEl.innerHTML = esc(who(turn)) + " to play <span style=\"font-weight:800\">(" + turn + ")</span>";
      }
      function finish() {
        var w = winner(board);
        if (w) {
          over = true; paint();
          var winnerName = who(w.who);
          var msg = mode === "cpu"
            ? (w.who === "X" ? "You win!" : "The computer wins this time.")
            : winnerName + " wins!";
          setFb(fb, w.who === "X" || mode === "two", msg);
          var acts = h("div", "ag-actions");
          var again = h("button", "ag-btn", "Play again");
          again.onclick = function () { starter = starter === "X" ? "O" : "X"; newRound(); };
          var change = h("button", "ag-btn ghost", "Change players");
          change.onclick = setup;
          acts.appendChild(again); acts.appendChild(change);
          stage.appendChild(acts);
          if (w.who === "X" || mode === "two") mashaAllah(); else cue("no");
          return true;
        }
        if (board.indexOf("") < 0) {
          over = true; paint();
          setFb(fb, false, "A draw. No squares left.");
          var acts2 = h("div", "ag-actions");
          var again2 = h("button", "ag-btn", "Play again");
          again2.onclick = newRound;
          acts2.appendChild(again2);
          stage.appendChild(acts2);
          return true;
        }
        return false;
      }
      function cpu() {
        var r = minimax(board.slice(), "O");
        if (r.move >= 0) board[r.move] = "O";
        turn = "X"; paint(); finish();
      }
      function tap(i) {
        if (over || board[i]) return;
        if (mode === "cpu" && turn === "O") return;
        if (mode === "online") {
          if (!net || !net.conn || !net.conn.open) return;
          if (net.role === "host" && turn !== "X") return;
          if (net.role === "guest" && turn !== "O") return;
        }
        board[i] = turn;
        turn = turn === "X" ? "O" : "X";
        paint();
        var ended = finish();
        if (mode === "online") netState();
        if (ended) return;
        if (mode === "cpu" && turn === "O") setTimeout(cpu, 320);
      }

      if (api.opts && api.opts.room) { onlinePanel(api.opts.room); return; }
      setup();
    }
  });

  game({
    id: "letter-maze", group: "fun", title: "Letter Maze", icon: I.maze,
    sub: "Walk to the letters in order, then reach the way out.",
    start: function (stage, api) {
      var MAP = [".......", "######.", ".......", ".######", ".......", "######.", "......."];
      var LET = ["ا", "ب", "ت", "ث", "ج"];
      var spots = [{ r: 0, c: 3 }, { r: 1, c: 6 }, { r: 2, c: 3 }, { r: 3, c: 0 }, { r: 4, c: 3 }];
      var hero = { r: 0, c: 0 }, got = 0, exit = { r: 6, c: 6 };
      var fb = fbBox();
      api.meta("0 of 5 letters");
      var pr = h("div", "ag-prompt ag-center", "Pick up the letters in order:");
      LET.forEach(function (ch) {
        var chip = h("span", "", esc(ch));
        chip.style.cssText = "display:inline-block;direction:rtl;font-family:var(--ar);font-size:26px;margin:2px 4px;padding:0 8px;border:1px solid #e6dfc9;border-radius:8px;background:#fffdf6";
        pr.appendChild(chip);
      });
      stage.appendChild(pr);
      stage.appendChild(h("div", "ag-hint ag-center", "Use the buttons or the arrow keys."));
      var grid = h("div", "ag-maze");
      grid.style.gridTemplateColumns = "repeat(7,1fr)";
      stage.appendChild(grid);
      var cells = [];
      MAP.forEach(function (row, r) {
        cells[r] = [];
        for (var c = 0; c < 7; c++) {
          var cell = h("div", "c" + (row.charAt(c) === "#" ? " wall" : ""));
          cells[r][c] = cell;
          grid.appendChild(cell);
        }
      });
      var pad = h("div", "ag-pad");
      var up = h("button", "", "\u2191"), left = h("button", "", "\u2190"), down = h("button", "", "\u2193"), right = h("button", "", "\u2192");
      pad.appendChild(h("span")); pad.appendChild(up); pad.appendChild(h("span"));
      pad.appendChild(left); pad.appendChild(down); pad.appendChild(right);
      stage.appendChild(pad);
      stage.appendChild(fb);
      up.onclick = function () { move(-1, 0); };
      down.onclick = function () { move(1, 0); };
      left.onclick = function () { move(0, -1); };
      right.onclick = function () { move(0, 1); };
      function paint() {
        for (var r = 0; r < 7; r++) for (var c = 0; c < 7; c++) {
          var el2 = cells[r][c];
          el2.className = "c" + (MAP[r].charAt(c) === "#" ? " wall" : "");
          el2.textContent = "";
          for (var k = 0; k < spots.length; k++) {
            if (spots[k].r === r && spots[k].c === c) {
              el2.textContent = LET[k];
              if (k < got) el2.classList.add("got");
            }
          }
          if (r === exit.r && c === exit.c) { el2.classList.add("exit"); el2.textContent = got === LET.length ? "\u2192" : "\u2715"; }
          if (r === hero.r && c === hero.c) { el2.classList.add("hero"); el2.textContent = "\u25CF"; }
        }
      }
      function move(dr, dc) {
        var nr = hero.r + dr, nc = hero.c + dc;
        if (nr < 0 || nr > 6 || nc < 0 || nc > 6) return;
        if (MAP[nr].charAt(nc) === "#") { cue("no"); setFb(fb, false, "That way is a wall."); return; }
        hero.r = nr; hero.c = nc;
        for (var k = 0; k < spots.length; k++) {
          if (spots[k].r === nr && spots[k].c === nc && k === got) {
            got++; praise(null);
            setFb(fb, true, "Letter " + got + " of " + LET.length + ": " + LET[k] + ".");
            api.meta(got + " of " + LET.length + " letters");
          }
        }
        if (nr === exit.r && nc === exit.c) {
          if (got === LET.length) {
            paint();
            api.win("You found the way out", "All five letters collected in order.", 3);
            return;
          }
          setFb(fb, false, "Collect all the letters first.");
        }
        paint();
      }
      function key(e) {
        if (!document.body.contains(grid)) { document.removeEventListener("keydown", key); return; }
        if (e.key === "ArrowUp") { move(-1, 0); e.preventDefault(); }
        else if (e.key === "ArrowDown") { move(1, 0); e.preventDefault(); }
        else if (e.key === "ArrowLeft") { move(0, -1); e.preventDefault(); }
        else if (e.key === "ArrowRight") { move(0, 1); e.preventDefault(); }
      }
      document.addEventListener("keydown", key);
      paint();
      setFb(fb, true, "Start at the gold square. Collect the letters in order.");
    }
  });

  /* ================= ISLAMIC QUESTIONS ================= */
  var LEVELS = [
    { id: "beginner", title: "Beginner", sub: "The basics: the pillars, the Quran, the prayers." },
    { id: "intermediate", title: "Intermediate", sub: "Surahs, prophets and the rites of worship." },
    { id: "advanced", title: "Advanced", sub: "Details of the Quran and the seerah." }
  ];
  var PER_ROUND = 10;

  /* ---------- the Islamic questions: a science, a section, a level, then ten questions ---------- */
  function mountQuestions(root, opts) {
    opts = opts || {};
    clear(root);
    var wrap = h("div", "ag" + (opts.inSheet ? " in-sheet" : ""));
    root.appendChild(wrap);

    var head = h("div", "ag-head");
    var left = h("div");
    if (!opts.hideTitle) {
      left.appendChild(h("div", "ag-title", "Islamic Questions"));
      left.appendChild(h("div", "ag-sub", "Choose a science, then a section and a level. Each round is ten questions, and every answer comes with a short explanation and its source."));
    }
    head.appendChild(left);
    var score = h("div", "ag-score");
    score.innerHTML = "Stars <b>" + starsGet() + "</b>";
    head.appendChild(score);
    wrap.appendChild(head);

    var body = h("div");
    wrap.appendChild(body);

    var IDX = window.AG_ISLAMIC_INDEX || null;

    function metaOf(id) { return (IDX && IDX.meta && IDX.meta[id]) || { title: id, items: 0, games: 0, sections: [], counts: {} }; }
    function sectionsOf(id) { return metaOf(id).sections || []; }
    function sectionOf(id, secId) {
      var list = sectionsOf(id);
      for (var i = 0; i < list.length; i++) if (list[i].id === secId) return list[i];
      return null;
    }
    function loading(txt) {
      var d = h("div", "ag-loading");
      d.appendChild(h("span", "ag-spin", ""));
      d.appendChild(h("span", "", txt || "Loading the questions\u2026"));
      return d;
    }

    function backRow(label, fn) {
      var acts = h("div", "ag-actions");
      var b = h("button", "ag-btn ghost", "\u2190 " + label);
      b.onclick = fn;
      acts.appendChild(b);
      body.appendChild(acts);
    }

    function sciencesScreen() {
      clear(body);
      if (!IDX || !IDX.order || !IDX.order.length) {
        body.appendChild(h("div", "ag-empty", "The question bank has not loaded."));
        return;
      }
      var grid = h("div", "ag-levels");
      IDX.order.forEach(function (id) {
        var m = metaOf(id);
        var ready = m.available !== false && m.items > 0;
        var c = h("div", "ag-level" + (ready ? "" : " off"));
        c.appendChild(h("h3", "", esc(m.title)));
        c.appendChild(h("p", "", ready
          ? (m.items.toLocaleString ? m.items.toLocaleString("en-US") : m.items) + " questions in " + (m.games || 0) + (m.games === 1 ? " game" : " games") + ", " + sectionsOf(id).length + (sectionsOf(id).length === 1 ? " section" : " sections") + "."
          : "Coming soon."));
        var b = h("button", "ag-btn", ready ? "Choose this science" : "Coming soon");
        b.disabled = !ready;
        b.onclick = function () { sectionsScreen(id); };
        c.appendChild(b);
        grid.appendChild(c);
      });
      body.appendChild(grid);
      backRow("Games", function () { if (typeof opts.onBack === "function") opts.onBack(root, opts); });
    }

    function sectionsScreen(id) {
      var m = metaOf(id), list = sectionsOf(id);
      clear(body);
      body.appendChild(h("div", "ag-prompt ag-center", m.title));
      if (!list.length) { body.appendChild(h("div", "ag-empty", "No section is ready yet.")); backRow("Sciences", sciencesScreen); return; }
      var search = h("input", "ag-search");
      search.type = "search";
      search.placeholder = "Search the sections";
      search.setAttribute("aria-label", "Search the sections");
      body.appendChild(search);
      var grid = h("div", "ag-levels");
      list.forEach(function (sec) {
        var ready = sec.items > 0;
        var c = h("div", "ag-level" + (ready ? "" : " off"));
        c.setAttribute("data-title", (sec.title || "").toLowerCase());
        c.appendChild(h("h3", "", esc(sec.title)));
        c.appendChild(h("p", "", ready ? (sec.items + (sec.items === 1 ? " question" : " questions") + (sec.level ? " \u00b7 " + sec.level : "")) : "Not ready yet."));
        var b = h("button", "ag-btn", ready ? "Open" : "Coming soon");
        b.disabled = !ready;
        b.onclick = function () { openSection(id, sec.id); };
        c.appendChild(b);
        grid.appendChild(c);
      });
      body.appendChild(grid);
      search.addEventListener("input", function () {
        var q = this.value.trim().toLowerCase();
        Array.prototype.forEach.call(grid.children, function (c) {
          var t = c.getAttribute("data-title") || "";
          c.style.display = (!q || t.indexOf(q) >= 0) ? "" : "none";
        });
      });
      backRow("Sciences", sciencesScreen);
    }

    function openSection(id, secId) {
      clear(body);
      body.appendChild(loading("Loading " + (sectionOf(id, secId) || {}).title + "\u2026"));
      if (typeof window.AG_LOAD_SECTION !== "function") { levelsScreen(id, secId, null); return; }
      window.AG_LOAD_SECTION(id, secId, function (err, data) {
        if (err || !data) {
          clear(body);
          body.appendChild(h("div", "ag-empty", "This section could not be loaded. Check the connection and try again."));
          /* the section files may not be uploaded yet: the general bank still works */
          var flat = (window.AG_QUESTIONS || {}).beginner || [];
          if (flat.length) {
            var acts = h("div", "ag-actions");
            var alt = h("button", "ag-btn", "Play ten questions from the general bank");
            alt.onclick = function () { flatRound("beginner"); };
            acts.appendChild(alt);
            body.appendChild(acts);
          }
          backRow("Sections", function () { sectionsScreen(id); });
          return;
        }
        levelsScreen(id, secId, data);
      });
    }

    function gamesOf(data, levelId) {
      var out = [];
      ((data && data.games) || []).forEach(function (g) {
        if (g.level === levelId) out.push(g);
      });
      return out;
    }

    function levelsScreen(id, secId, data) {
      var m = metaOf(id), sec = sectionOf(id, secId) || { title: secId, counts: {} };
      clear(body);
      body.appendChild(h("div", "ag-prompt ag-center", m.title + " \u00b7 " + sec.title));
      var grid = h("div", "ag-levels");
      LEVELS.forEach(function (lv) {
        var gs = gamesOf(data, lv.id);
        var n = 0;
        gs.forEach(function (g) { n += (g.questions || []).length; });
        var c = h("div", "ag-level" + (n ? "" : " off"));
        c.appendChild(h("h3", "", esc(lv.title)));
        c.appendChild(h("p", "", n ? (n + (n === 1 ? " question" : " questions") + " ready.") : "Not ready yet."));
        var b = h("button", "ag-btn", n ? "Start: " + Math.min(n, PER_ROUND) + " questions" : "Coming soon");
        b.disabled = !n;
        b.onclick = function () { round(id, secId, lv.id, data); };
        c.appendChild(b);
        grid.appendChild(c);
      });
      body.appendChild(grid);
      backRow("Sections", function () { sectionsScreen(id); });
    }

    /* no section screen: play straight from the flat bank of one level */
    function flatRound(levelId) {
      var pool = orderedPick((window.AG_QUESTIONS || {})[levelId] || [], PER_ROUND, "q-flat-" + levelId);
      play(pool, levelId, null, null);
    }

    function round(id, secId, levelId, data) {
      var pool = [];
      gamesOf(data, levelId).forEach(function (g) {
        (g.questions || []).forEach(function (q) { pool.push(q); });
      });
      pool = orderedPick(pool, PER_ROUND, "q-" + id + "-" + secId + "-" + levelId);
      play(pool, levelId, id, secId);
    }

    function play(pool, levelId, id, secId) {
      var i = 0, right = 0;
      var bar = progressBar(pool.length);
      clear(body);
      body.appendChild(bar.el);
      var meta = h("div", "ag-meta");
      meta.style.textAlign = "center";
      meta.style.margin = "6px 0 10px";
      body.appendChild(meta);
      var stage = h("div");
      body.appendChild(stage);

      function step() {
        clear(stage);
        if (i >= pool.length) {
          var stars = right >= 9 ? 3 : (right >= 6 ? 2 : 1);
          var r = h("div", "ag-result");
          r.appendChild(h("div", "ag-big", right + " of " + pool.length));
          r.appendChild(h("p", "", right >= 9 ? "Excellent. You know this level well." : (right >= 6 ? "Good work. Read the explanations again and try once more." : "Keep going. Read the explanation after each answer and come back.")));
          var st = h("div", "ag-stars");
          for (var k = 0; k < stars; k++) st.appendChild(h("span", "", "\u2605"));
          r.appendChild(st);
          var acts = h("div", "ag-actions");
          var again = h("button", "ag-btn", "Another round");
          again.onclick = function () { play(orderedPick(pool, PER_ROUND, "again"), levelId, id, secId); };
          var other = h("button", "ag-btn ghost", "Change level");
          other.onclick = function () {
            if (id && secId) {
              window.AG_LOAD_SECTION(id, secId, function (e, d) { levelsScreen(id, secId, d); });
            } else levelsScreen("", "", null);
          };
          acts.appendChild(again); acts.appendChild(other);
          r.appendChild(acts);
          stage.appendChild(r);
          praise(null);
          starsAdd(stars);
          var sc = wrap.querySelector(".ag-score");
          if (sc) sc.innerHTML = "Stars <b>" + starsGet() + "</b>";
          return;
        }
        bar.set(i);
        meta.textContent = "Question " + (i + 1) + " of " + pool.length;
        var q = pool[i];
        var card = h("div");
        /* an ayah question shows the ayah first, then its English line */
        if (q.ar || q.en) {
          var ayw = h("div", "ag-ayah-wrap");
          if (q.ar) {
            var ay = h("div", "ag-ayah big", esc(q.ar));
            ay.setAttribute("dir", "rtl");
            ay.setAttribute("lang", "ar");
            ayw.appendChild(ay);
          }
          if (q.en) ayw.appendChild(h("div", "ag-ayah-en", esc(q.en)));
          card.appendChild(ayw);
        }
        card.appendChild(h("div", "ag-q-text", esc(q.q)));
        stage.appendChild(card);
        var opts2 = h("div", "ag-opts");
        var fb = fbBox();
        var idx = ordered(q.opts.map(function (o, k) { return { t: o, k: k }; }), "qopts");
        idx.forEach(function (o) {
          var ob = optionBtn(o.t, null, function (btn) {
            if (stage.dataset.answered) return;
            stage.dataset.answered = "1";
            var good = o.k === q.a;
            Array.prototype.forEach.call(opts2.children, function (c, ci) {
              c.disabled = true;
              if (idx[ci].k === q.a) c.classList.add("correct");
            });
            if (good) { right++; praise(null); } else { btn.classList.add("wrong"); cue("no"); }
            setFb(fb, good,
              good ? "Correct." : "The correct answer is: " + q.opts[q.a],
              esc(q.why) + '<span class="ag-fb-src">Source: ' + esc(q.src) + "</span>");
            var next = h("div", "ag-actions");
            var nb = h("button", "ag-btn", i + 1 >= pool.length ? "See the result" : "Next question");
            nb.onclick = function () { i++; delete stage.dataset.answered; step(); };
            next.appendChild(nb);
            stage.appendChild(next);
            nb.focus();
          });
          ob.setAttribute("dir", "auto");
          opts2.appendChild(ob);
        });
        stage.appendChild(opts2);
        stage.appendChild(fb);
      }
      step();
    }

    /* deep links: /questions#quran  |  #quran/surah-2  |  #quran/surah-2/beginner */
    if (opts.science && metaOf(opts.science).items) {
      var sci = opts.science, sec = opts.section || "", lv = opts.level || "";
      if (sec) {
        clear(body);
        body.appendChild(loading());
        window.AG_LOAD_SECTION ? window.AG_LOAD_SECTION(sci, sec, function (err, data) {
          if (err || !data) {
            clear(body);
            body.appendChild(h("div", "ag-empty", "This section could not be loaded. Check the connection and try again."));
            var flat = (window.AG_QUESTIONS || {}).beginner || [];
            if (flat.length) {
              var acts = h("div", "ag-actions");
              var alt = h("button", "ag-btn", "Play ten questions from the general bank");
              alt.onclick = function () { flatRound("beginner"); };
              acts.appendChild(alt);
              body.appendChild(acts);
            }
            backRow("Sections", function () { sectionsScreen(sci); });
            return;
          }
          if (lv) round(sci, sec, lv, data); else levelsScreen(sci, sec, data);
        }) : sectionsScreen(sci);
      } else sectionsScreen(sci);
    } else if (opts.level && (window.AG_QUESTIONS || {})[opts.level] && (window.AG_QUESTIONS[opts.level] || []).length) {
      flatRound(opts.level);
    } else {
      sciencesScreen();
    }
  }

  /* ================= PICTURE GAMES ================= */
  /* the words that have a real picture: an object, a plant, the sky or a place */
  function picturePool(withAudio) {
    var out = [], seen = {};
    (D.stages || []).concat(D.words || []).forEach(function (w) {
      var k = window.AG_ART ? window.AG_ART.keyFor(w.ar) : "ornament";
      if (k === "ornament") return;
      if (withAudio && !w.n) return;
      var b = marks(w.ar);
      if (seen[k] || seen[b]) return;
      seen[k] = 1; seen[b] = 1;
      out.push({ ar: w.ar, en: w.en, key: k, n: w.n, bare: b });
    });
    return out;
  }
  function bareWord(s) { return marks(String(s || "")); }
  function picButton(word, onPick, small) {
    var b = h("button", "ag-opt ag-picopt");
    b.type = "button";
    var art = h("div", "ag-art" + (small ? " small" : ""));
    art.innerHTML = window.AG_ART ? window.AG_ART.svg[word.key]() : "";
    b.appendChild(art);
    b.appendChild(h("span", "ag-opt-en", esc(word.en)));
    b.onclick = function () { onPick(b); };
    return b;
  }
  function firstMark(ar) {
    for (var i = 1; i < ar.length; i++) {
      var c = ar.charAt(i);
      if ("\u064E\u0650\u064F".indexOf(c) >= 0) return c;
      if (!/[\u064B-\u0652\u0670]/.test(c)) break;
    }
    return "";
  }
  function chunksOf(ar) {
    if (window.AG_READ && window.AG_READ.splitWord) return window.AG_READ.splitWord(ar);
    return [ar];
  }

  /* hear the word, pick its picture */
  game({
    id: "listen-picture", group: "words", title: "Hear and Pick the Picture", icon: I.word,
    sub: "Listen to the word, then tap its picture.",
    start: function (stage, api) {
      /* only words the Sheikh recorded: every round must be hearable */
      var pool = ordered(picturePool(true), "picpool");
      var rounds = Math.min(roundsFor(6), pool.length), i = 0, right = 0;
      var bar = progressBar(rounds);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= rounds) { api.win("Well done: " + right + " of " + rounds, "You know these words by ear.", right === rounds ? 3 : 2); return; }
        bar.set(i); api.meta("Round " + (i + 1) + " of " + rounds);
        var w = pool[i];
        var others = pool.filter(function (x) { return x.bare !== w.bare && x.key !== w.key; });
        var opts = ordered([w].concat(ordered(others, "picdistr").slice(0, 2)), "picopts");
        body.appendChild(h("div", "ag-prompt ag-center", "Which picture is this word?"));
        var src = wordAudio(w);
        if (src) {
          var acts = h("div", "ag-actions");
          var lb = h("button", "ag-btn ag-listen-big", "\u25B6 Listen");
          lb.type = "button";
          lb.onclick = function () { playFile(src); };
          acts.appendChild(lb);
          body.appendChild(acts);
          setTimeout(function () { playFile(src); }, 260);
        } else {
          /* no recording for this word: say it in writing instead of leaving the round blind */
          body.appendChild(arBlock(w.ar, "", "big"));
        }
        var grid = h("div", "ag-opts ag-picgrid");
        opts.forEach(function (o) {
          grid.appendChild(picButton(o, function (btn) {
            if (o.bare === w.bare) {
              btn.classList.add("correct"); right++; praise(wordAudio(w)); i++;
              setFb(fb, true, "Correct: " + w.ar + " \u2014 " + w.en + ".");
              setTimeout(step, 700);
            } else {
              btn.classList.add("wrong"); cue("no");
              setFb(fb, false, "Try again. Listen for the whole word, then look at the pictures.");
              if (src) setTimeout(function () { playFile(src); }, 700);
            }
          }, true));
        });
        body.appendChild(grid);
      }
      step();
    }
  });

  /* match the word with its picture */
  game({
    id: "word-picture-memory", group: "words", title: "Word and Picture Memory", icon: I.word,
    sub: "Turn two cards: match each word with its picture.",
    start: function (stage, api) {
      var pool = ordered(picturePool(), "mem").slice(0, roundsFor(4));
      var cards = [];
      pool.forEach(function (w, k) {
        cards.push({ id: k, kind: "word", w: w });
        cards.push({ id: k, kind: "pic", w: w });
      });
      cards = ordered(cards, "memcards");
      var first = null, lock = false, matched = 0, tries = 0;
      var grid = h("div", "ag-pairs");
      var fb = fbBox();
      api.meta("Find " + pool.length + " pairs");
      stage.appendChild(h("div", "ag-prompt ag-center", "Match every word with its picture"));
      stage.appendChild(grid);
      stage.appendChild(fb);

      function face(b, c) {
        clear(b);
        if (c.kind === "word") b.appendChild(h("div", "ag-ar", esc(c.w.ar)));
        else { var a = h("div", "ag-art small"); a.innerHTML = window.AG_ART.svg[c.w.key](); b.appendChild(a); }
        b.classList.add("up");
      }
      function hide(b) { clear(b); b.classList.remove("up"); }

      cards.forEach(function (c) {
        var b = h("button", "ag-pair ag-pcard");
        b.type = "button";
        b.onclick = function () {
          if (lock || b.classList.contains("done") || b.classList.contains("up")) return;
          face(b, c);
          if (!first) { first = { c: c, b: b }; return; }
          if (first.b === b) return;
          tries++;
          if (first.c.id === c.id && first.c.kind !== c.kind) {
            b.classList.add("done"); first.b.classList.add("done"); matched++;
            praise(null);
            setFb(fb, true, "A pair: " + c.w.ar + " \u2014 " + c.w.en + ".");
            first = null;
            if (matched === pool.length) {
              api.win("Well done: " + tries + " tries", "You matched every word with its picture.", tries <= pool.length + 2 ? 3 : 2);
            }
          } else {
            cue("no");
            setFb(fb, false, "Not a pair. Try again.");
            lock = true;
            var a = first.b;
            first = null;
            setTimeout(function () { hide(a); hide(b); lock = false; }, 650);
          }
        };
        grid.appendChild(b);
      });
    }
  });

  /* build the word from its parts */
  game({
    id: "chunk-train", group: "words", title: "Chunk Train", icon: I.word,
    sub: "Tap the parts of the word in the right order.",
    start: function (stage, api) {
      var pool = picturePool().filter(function (w) { return chunksOf(w.ar).length > 1; });
      pool = ordered(pool, "chunkpool");
      var rounds = Math.min(roundsFor(5), pool.length), i = 0, right = 0;
      var bar = progressBar(rounds);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= rounds) { api.win("Well done: " + right + " of " + rounds, "You can read a word in parts.", right === rounds ? 3 : 2); return; }
        bar.set(i); api.meta("Word " + (i + 1) + " of " + rounds);
        var w = pool[i];
        var chunks = chunksOf(w.ar);
        var built = [];
        body.appendChild(h("div", "ag-prompt ag-center", "Build the word that means: " + w.en));
        var art = h("div", "ag-art");
        art.innerHTML = window.AG_ART.svg[w.key]();
        body.appendChild(art);
        var shown = h("div", "ag-built", "");
        body.appendChild(shown);
        var tiles = h("div", "ag-tiles");
        ordered(chunks.map(function (c, k) { return { c: c, k: k }; }), "chunktiles").forEach(function (o) {
          var b = h("button", "ag-tile", esc(o.c));
          b.type = "button";
          b.onclick = function () {
            if (o.k === built.length) {
              built.push(o.c); b.classList.add("used"); b.disabled = true;
              shown.textContent = built.join("");
              if (built.length === chunks.length) {
                right++; praise(wordAudio(w)); i++;
                setFb(fb, true, "Correct: " + w.ar + " \u2014 " + w.en + ".");
                setTimeout(step, 800);
              }
            } else { cue("no"); setFb(fb, false, "Not this part yet. Which part comes first?"); }
          };
          tiles.appendChild(b);
        });
        body.appendChild(tiles);
      }
      step();
    }
  });

  /* which short vowel is on the first letter */
  game({
    id: "which-haraka", group: "words", title: "Which Haraka?", icon: I.word,
    sub: "Look at the word: which short vowel is on its first letter?",
    start: function (stage, api) {
      var pool = ordered(picturePool().filter(function (w) { return firstMark(w.ar); }), "haraka");
      var rounds = Math.min(roundsFor(6), pool.length), i = 0, right = 0;
      var bar = progressBar(rounds);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      var NAMES = { "\u064E": "Fatha", "\u0650": "Kasra", "\u064F": "Damma" };
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= rounds) { api.win("Well done: " + right + " of " + rounds, "You can see the short vowels.", right === rounds ? 3 : 2); return; }
        bar.set(i); api.meta("Word " + (i + 1) + " of " + rounds);
        var w = pool[i], m = firstMark(w.ar);
        body.appendChild(h("div", "ag-prompt ag-center", "Which short vowel is on the first letter?"));
        /* no picture here: the answer is the mark itself */
        body.appendChild(arBlock(w.ar, w.en, "big"));
        var hsrc = wordAudio(w);
        if (hsrc) {
          var hacts = h("div", "ag-actions");
          var hlb = listenButton(hsrc, "Listen");
          if (hlb) hacts.appendChild(hlb);
          body.appendChild(hacts);
        }
        var opts = h("div", "ag-opts");
        ordered([m, m === "\u064E" ? "\u0650" : "\u064E", m === "\u064F" ? "\u0650" : "\u064F"], "harakaopts").forEach(function (mark) {
          opts.appendChild(optionBtn(NAMES[mark], null, function (btn) {
            if (mark === m) {
              btn.classList.add("correct"); right++; praise(wordAudio(w)); i++;
              setFb(fb, true, "Correct: the first letter carries a " + NAMES[m] + ".");
              setTimeout(step, 750);
            } else {
              btn.classList.add("wrong"); cue("no");
              setFb(fb, false, "Try again. Look at the mark on the first letter: above, below, or a small curl?");
            }
          }));
        });
        body.appendChild(opts);
      }
      step();
    }
  });

  /* which picture starts with this letter */
  game({
    id: "first-letter", group: "words", title: "First Letter Hunt", icon: I.word,
    sub: "Which picture starts with this letter?",
    start: function (stage, api) {
      var pool = picturePool();
      var rounds = Math.min(roundsFor(6), pool.length), i = 0, right = 0;
      var bar = progressBar(rounds);
      stage.appendChild(bar.el);
      var body = h("div");
      stage.appendChild(body);
      var fb = fbBox();
      stage.appendChild(fb);
      var shuffled = ordered(pool, "firstletter");
      function step() {
        clear(body); fb.className = "ag-fb";
        if (i >= rounds) { api.win("Well done: " + right + " of " + rounds, "You hear the first letter of a word.", right === rounds ? 3 : 2); return; }
        bar.set(i); api.meta("Round " + (i + 1) + " of " + rounds);
        var w = shuffled[i % shuffled.length];
        var letter = bareWord(w.ar).charAt(0);
        var others = pool.filter(function (x) { return bareWord(x.ar).charAt(0) !== letter && x.bare !== w.bare && x.key !== w.key; });
        var picks = ordered([w].concat(ordered(others, "fldistr").slice(0, 3)), "flopts");
        body.appendChild(h("div", "ag-prompt ag-center", "Which picture starts with this letter?"));
        body.appendChild(h("div", "ag-ar big", esc(letter)));
        var grid = h("div", "ag-opts ag-picgrid");
        picks.forEach(function (o) {
          grid.appendChild(picButton(o, function (btn) {
            if (o.bare === w.bare) {
              btn.classList.add("correct"); right++; praise(wordAudio(w)); i++;
              setFb(fb, true, "Correct: " + w.ar + " \u2014 " + w.en + ".");
              setTimeout(step, 750);
            } else {
              btn.classList.add("wrong"); cue("no");
              setFb(fb, false, "Try again. Say the first sound of each picture's name.");
            }
          }, true));
        });
        body.appendChild(grid);
      }
      step();
    }
  });

  /* ---------- ordering and export ---------- */
  var ORDER = ["sound-match", "missing-letter", "find-letter", "letter-shapes", "word-builder", "meaning-match", "quran-memory", "letter-hunt", "verse-order", "complete-ayah", "name-surah", "surah-order", "hajji-game", "letter-maze"];
  GAMES.sort(function (a, b) { return ORDER.indexOf(a.id) - ORDER.indexOf(b.id); });

  window.AcademyGames = {
    mountHub: mountHub,
    play: play,
    mountQuestions: mountQuestions,
    games: GAMES,
    groups: GROUPS
  };
})();
