/* Imam Mohamed Refaei — the reading course, in the Nour al-Bayan order.
   Nine stages, 180 lessons: the letters (30), fatha, kasra and damma (28 each),
   madd (6), sukoon (4), tanween (6), shadda (6), connected reading (44).
   A mark never appears before the stage that teaches it.
   Interface text is English only; Arabic is the lesson itself, with its English
   meaning directly under it. */
window.AG_READ = (function () {
  var D = window.AG_DATA || {};
  var L = D.letters || [];
  var W = D.stages || [];
  var AYAHS = D.famous || [];
  var SURAHS = D.surahs || [];

  var FATHA = "\u064E", KASRA = "\u0650", DAMMA = "\u064F", SUKUN = "\u0652",
      SHADDA = "\u0651", FATHATAN = "\u064B", KASRATAN = "\u064D", DAMMATAN = "\u064C";

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  /* the Sheikh's own recordings: replacing them with new recordings is a file swap */
  function letterAudio(i) { return "/assets/audio/letters/letter-" + pad(i + 1) + ".mp3"; }
  function wordAudio(n) { return "/assets/audio/words/word-" + pad(n) + ".mp3"; }
  /* the written lesson in the How to Read the Quran series that covers each stage */
  var PDF = { base: "/series/how-to-read-quran", lesson: function (n) { return PDF.base + "#lesson-" + n; } };
  var PDF_OF = { letters: 1, fatha: 4, kasra: 6, damma: 7, madd: 8, sukoon: 10, tanween: 11, shadda: 13, reading: 15 };

  function seed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h = Math.imul(h ^ (h >>> 15), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }
  function shuffled(a, rnd) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* the right answer is always in the list: it is placed first, then everything is mixed */
  function options(right, others, n, rnd) {
    var pool = shuffled(others, rnd).slice(0, n);
    var all = shuffled([right].concat(pool), rnd);
    return { opts: all, a: all.indexOf(right) };
  }
  function words(n) { return W.filter(function (w) { return n.indexOf(w.n) >= 0; }); }
  function findIndex(s, chars) { for (var i = 0; i < s.length; i++) if (chars.indexOf(s.charAt(i)) >= 0) return i; return -1; }

  /* ---------- reading a word in pieces (the way a beginner is taught) ---------- */
  var MARK = /[\u064B-\u0652\u0670\u0640]/;
  var SHORT = /[\u064E\u0650\u064F\u064B\u064D\u064C]/;
  function unitsOf(s) {
    var out = [];
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (MARK.test(ch) && out.length) out[out.length - 1] += ch;
      else out.push(ch);
    }
    var keep = [];
    for (var k = 0; k < out.length; k++) {
      if (out[k] === "\u0627" && out[k + 1] && out[k + 1].charAt(0) === "\u0644" && out[k + 1].length === 1) {
        keep.push(out[k] + out[k + 1]); k++;
      } else keep.push(out[k]);
    }
    return keep;
  }
  function isLong(u) { var b = u.charAt(0); return (b === "\u0627" || b === "\u0648" || b === "\u064A" || b === "\u0649") && u.length === 1; }
  function splitWord(s) {
    var units = unitsOf(s), syl = [], cur = "";
    units.forEach(function (u) {
      cur += u;
      var marks = u.slice(1);
      if (SHORT.test(marks) || isLong(u) || /\u0652/.test(marks)) { syl.push(cur); cur = ""; }
    });
    // a bare long vowel belongs to the part before it: بَ + ا = بَا
    var merged = [];
    syl.forEach(function (x) {
      if (merged.length && isLong(x)) merged[merged.length - 1] += x;
      else merged.push(x);
    });
    if (cur) { if (merged.length) merged[merged.length - 1] += cur; else merged.push(cur); }
    var tidy = [];
    merged.forEach(function (x) {
      if (tidy.length && unitsOf(x).length === 1 && /\u0652/.test(x)) tidy[tidy.length - 1] += x;
      else tidy.push(x);
    });
    merged = tidy;
    if (merged.length > 3) {
      var keep = merged.slice(0, 2).join("");
      merged = [keep].concat(merged.slice(2));
      while (merged.length > 3) { merged[1] = merged[1] + merged[2]; merged.splice(2, 1); }
    }
    if (merged.length === 1 && units.length > 2) {
      var half = Math.ceil(units.length / 2);
      merged = [units.slice(0, half).join(""), units.slice(half).join("")];
    }
    return merged;
  }


  /* one picture for every letter: a thing whose name starts with that letter.
     Nothing here is a living being: objects, plants, sky and geometry only. */
  var LETTER_PIC = [
    { ar: "\u0623\u064E\u0631\u0652\u0636", en: "earth", key: "earth" },
    { ar: "\u0628\u064E\u0627\u0628", en: "door", key: "door" },
    { ar: "\u062A\u064F\u0641\u0651\u064E\u0627\u062D", en: "apple", key: "apple" },
    { ar: "\u062B\u064E\u0648\u0652\u0628", en: "garment", key: "garment" },
    { ar: "\u062C\u064E\u0628\u064E\u0644", en: "mountain", key: "mountain" },
    { ar: "\u062D\u064E\u062C\u064E\u0631", en: "stone", key: "stone" },
    { ar: "\u062E\u064F\u0628\u0652\u0632", en: "bread", key: "bread" },
    { ar: "\u062F\u064E\u0644\u0652\u0648", en: "bucket", key: "bucket" },
    { ar: "\u0630\u064E\u0647\u064E\u0628", en: "gold", key: "coins" },
    { ar: "\u0631\u064F\u0645\u0651\u064E\u0627\u0646", en: "pomegranate", key: "pomegranate" },
    { ar: "\u0632\u064E\u0647\u0652\u0631\u064E\u0629", en: "flower", key: "flower" },
    { ar: "\u0633\u064E\u062D\u064E\u0627\u0628", en: "cloud", key: "cloud" },
    { ar: "\u0634\u064E\u0645\u0652\u0633", en: "sun", key: "sun" },
    { ar: "\u0635\u064F\u0646\u0652\u062F\u064F\u0648\u0642", en: "box", key: "box" },
    { ar: "\u0636\u064E\u0648\u0652\u0621", en: "light", key: "lamp" },
    { ar: "\u0637\u064E\u0628\u064E\u0642", en: "plate", key: "plate" },
    { ar: "\u0638\u064E\u0631\u0652\u0641", en: "envelope", key: "envelope" },
    { ar: "\u0639\u0650\u0646\u064E\u0628", en: "grapes", key: "grapes" },
    { ar: "\u063A\u064E\u064A\u0652\u0645", en: "cloud", key: "cloud" },
    { ar: "\u0641\u0650\u0646\u0652\u062C\u064E\u0627\u0646", en: "cup", key: "cup" },
    { ar: "\u0642\u064E\u0644\u064E\u0645", en: "pen", key: "pen" },
    { ar: "\u0643\u0650\u062A\u064E\u0627\u0628", en: "book", key: "book" },
    { ar: "\u0644\u064E\u064A\u0652\u0645\u064F\u0648\u0646", en: "lemon", key: "lemon" },
    { ar: "\u0645\u0650\u0641\u0652\u062A\u064E\u0627\u062D", en: "key", key: "key" },
    { ar: "\u0646\u064E\u062C\u0652\u0645\u064E\u0629", en: "star", key: "star" },
    { ar: "\u0647\u0650\u0644\u064E\u0627\u0644", en: "crescent", key: "moon" },
    { ar: "\u0648\u064E\u0631\u0652\u062F\u064E\u0629", en: "rose", key: "flower" },
    { ar: "\u064A\u064E\u0627\u0642\u064F\u0648\u062A", en: "gem", key: "gem" },
    { ar: "\u0621", en: "hamza", key: null }
  ];
  var stages = [];
  function push(s) {
    s.lessons.forEach(function (l) {
      l.stage = s.id;
      l.pdf = l.pdf || PDF.lesson(PDF_OF[s.id] || 1);
    });
    stages.push(s);
  }

  /* ---------- 1. the letters: 30 lessons (one opening lesson, then one per letter) ---------- */
  (function () {
    var lessons = [];
    var rnd0 = seed("letters:intro");
    var o1 = options({ ar: L[0].ar, big: true }, L.slice(1, 6).map(function (x) { return { ar: x.ar, big: true }; }), 2, rnd0);
    var o2 = options({ ar: L[L.length - 1].ar, big: true }, L.slice(0, 5).map(function (x) { return { ar: x.ar, big: true }; }), 2, rnd0);
    lessons.push({
      id: "letters-0", n: 1, title: "The twenty-nine letters", sub: "The whole alphabet, from alif to hamza.",
      audio: null, trace: null,
      teach: { ar: L.map(function (x) { return x.ar; }).join(" "), en: "The Arabic alphabet, in the order the Sheikh teaches it.",
        lines: ["Twenty-nine letters. Read them from right to left.", "Every letter has a name and a sound. We take them one at a time."] },
      practice: [
        { q: "Which letter comes first?", opts: o1.opts, a: o1.a },
        { q: "Which letter comes last?", opts: o2.opts, a: o2.a }
      ],
      test: [
        { q: "Which letter comes first?", opts: o1.opts, a: o1.a },
        { q: "Which letter comes last?", opts: o2.opts, a: o2.a },
        { q: "How many letters are there?", opts: [{ t: "Twenty-nine" }, { t: "Twenty" }, { t: "Thirty-five" }], a: 0 }
      ]
    });
    L.forEach(function (x, i) {
      var rnd = seed("letter:" + x.ar);
      var others = L.filter(function (y) { return y.ar !== x.ar; });
      var oa = options({ ar: x.ar, big: true }, others.map(function (y) { return { ar: y.ar, big: true }; }), 2, rnd);
      var ob = options({ t: x.name }, others.map(function (y) { return { t: y.name }; }), 2, rnd);
      var oc = options({ ar: x.ar, big: true }, others.map(function (y) { return { ar: y.ar, big: true }; }), 3, rnd);
      lessons.push({
        id: "letters-" + (i + 1), n: i + 2, title: x.name, sub: "The letter " + x.ar + " — its shape, its name and its sound.",
        picture: LETTER_PIC[i] || null,
        audio: letterAudio(i), trace: x.ar,
        teach: { ar: x.ar, en: x.name,
          lines: ["This is " + x.name + ". Listen to its name, then say it with me.", "It carries the sound \"" + x.sound + "\"."] },
        practice: [
          { q: "Listen. Which letter did you hear?", play: letterAudio(i), opts: oa.opts, a: oa.a },
          { q: "What is this letter called?", show: { ar: x.ar }, opts: ob.opts, a: ob.a }
        ],
        test: [
          { q: "Listen again. Which letter is it?", play: letterAudio(i), opts: oc.opts, a: oc.a },
          { q: "Which letter is " + x.name + "?", opts: oa.opts, a: oa.a },
          { q: "What is this letter called?", show: { ar: x.ar }, opts: ob.opts, a: ob.a }
        ]
      });
    });
    push({ id: "letters", n: 1, title: "The Letters", ar: "الحروف الهجائية",
      sub: "All twenty-nine letters: the shape, the name and the sound, one letter at a time.", lessons: lessons });
  })();

  /* ---------- 2 to 4. the three short vowels: 28 lessons each ---------- */
  function vowelStage(cfg) {
    var lessons = [];
    L.slice(0, 28).forEach(function (x, i) {
      var rnd = seed(cfg.id + ":" + x.ar);
      var marked = x.ar + cfg.mark;
      var otherLetters = L.slice(0, 28).filter(function (y) { return y.ar !== x.ar; });
      var oa = options({ ar: marked, big: true },
        otherLetters.map(function (y) { return { ar: y.ar + cfg.mark, big: true }; }).concat([{ ar: x.ar, big: true }]), 2, rnd);
      var ob = options({ t: cfg.title }, [{ t: "No mark" }, { t: "A long vowel" }, { t: "Tanween" }], 2, rnd);
      var oc = options({ t: x.name }, otherLetters.map(function (y) { return { t: y.name }; }), 2, rnd);
      lessons.push({
        id: cfg.id + "-" + (i + 1), n: i + 1,
        title: x.name + " with " + cfg.title.toLowerCase(),
        sub: marked + " — read \"" + cfg.soundWith(x) + "\".",
        audio: letterAudio(L.indexOf(x)), audioLabel: "Letter name", trace: marked,
        glyph: marked,
        teach: { ar: marked, en: cfg.soundWith(x),
          lines: [cfg.intro, "Read " + x.name + " with the " + cfg.title.toLowerCase() + ": \"" + cfg.soundWith(x) + "\".", "The button plays the letter's name; the " + cfg.title.toLowerCase() + " sound is the one you say.", cfg.tip] },
        practice: [
          { q: "Which one is " + x.name + " with the " + cfg.title.toLowerCase() + "?", opts: oa.opts, a: oa.a },
          { q: "What mark is on this letter?", show: { ar: marked }, opts: ob.opts, a: ob.a }
        ],
        test: [
          { q: "Which one is " + x.name + " with the " + cfg.title.toLowerCase() + "?", opts: oa.opts, a: oa.a },
          { q: "What mark is on this letter?", show: { ar: marked }, opts: ob.opts, a: ob.a },
          { q: "Which letter is this?", show: { ar: marked }, opts: oc.opts, a: oc.a }
        ]
      });
    });
    push({ id: cfg.id, n: cfg.n, title: cfg.title, ar: cfg.ar, sub: cfg.sub, lessons: lessons });
  }

  vowelStage({ id: "fatha", n: 2, title: "Fatha", ar: "الفتحة", mark: FATHA,
    intro: "The fatha is a small line above the letter. It opens the sound.",
    tip: "The fatha goes above the letter.",
    soundWith: function (x) { return x.sound + "a"; },
    sub: "The first short vowel: a small line above the letter that opens the sound." });
  vowelStage({ id: "kasra", n: 3, title: "Kasra", ar: "الكسرة", mark: KASRA,
    intro: "The kasra is a small line under the letter. It makes the sound smile.",
    tip: "The kasra goes under the letter.",
    soundWith: function (x) { return x.sound + "i"; },
    sub: "The second short vowel: a small line under the letter." });
  vowelStage({ id: "damma", n: 4, title: "Damma", ar: "الضمة", mark: DAMMA,
    intro: "The damma is a small curl above the letter. It rounds the lips.",
    tip: "The damma sits above the letter, like a small waw.",
    soundWith: function (x) { return x.sound + "u"; },
    sub: "The third short vowel: a small curl above the letter." });

  /* ---------- 5 to 8. the recorded words, stage by stage ---------- */
  function wordStage(cfg) {
    var list = words(cfg.numbers);
    var lessons = list.map(function (w, i) {
      var rnd = seed(cfg.id + ":" + w.n);
      var hi = cfg.highlight(w.ar);
      var others = list.filter(function (x) { return x.n !== w.n; });
      var oa = options({ ar: w.ar, big: true }, others.map(function (x) { return { ar: x.ar, big: true }; }), 2, rnd);
      var ob = options({ t: w.en }, others.map(function (x) { return { t: x.en }; }), 2, rnd);
      return {
        id: cfg.id + "-" + (i + 1), n: i + 1, title: w.ar, sub: w.en,
        audio: wordAudio(w.n), trace: null,
        chunks: splitWord(w.ar),
        picture: { ar: w.ar, en: w.en, key: null, auto: true },
        teach: { ar: w.ar, en: w.en, hi: hi, lines: [cfg.rule(w.ar), cfg.tip] },
        practice: [
          { q: "Listen. Which word did you hear?", play: wordAudio(w.n), opts: oa.opts, a: oa.a },
          { q: "What does this word mean?", show: { ar: w.ar }, opts: ob.opts, a: ob.a }
        ],
        test: [
          { q: "Listen again. Which word is it?", play: wordAudio(w.n), opts: oa.opts, a: oa.a },
          { q: "What does this word mean?", show: { ar: w.ar }, opts: ob.opts, a: ob.a },
          { q: "Which word is \"" + w.en + "\"?", opts: oa.opts, a: oa.a }
        ]
      };
    });
    push({ id: cfg.id, n: cfg.n, title: cfg.title, ar: cfg.ar, sub: cfg.sub, lessons: lessons });
  }

  wordStage({ id: "madd", n: 5, title: "Madd", ar: "المدود", numbers: [19, 20, 25, 26, 31, 32],
    tip: "Alif after a fatha, waw after a damma, ya after a kasra: each one stretches the sound.",
    sub: "The long vowels: alif, waw and ya stretching the sound for two counts.",
    highlight: function (s) { var i = s.indexOf("\u064E\u0627"); return i >= 0 ? i + 1 : findIndex(s, "\u0648\u064A"); },
    rule: function (s) {
      if (s.indexOf("\u064E\u0627") >= 0) return "The alif here stretches the fatha: it is read long, two counts.";
      if (s.indexOf("\u064F\u0648") >= 0) return "The waw here stretches the damma: the sound is long.";
      return "The ya here stretches the kasra: the sound is long.";
    } });

  wordStage({ id: "sukun", n: 6, title: "Sukoon", ar: "السكون", numbers: [35, 36, 37, 40],
    tip: "A letter with a sukun has no vowel after it: the sound stops there.",
    sub: "A letter with no vowel: the sound stops on it.",
    highlight: function (s) { var i = s.indexOf(SUKUN); return i > 0 ? i - 1 : -1; },
    rule: function () { return "The small circle is a sukun. The letter under it is not followed by a vowel."; } });

  wordStage({ id: "tanween", n: 7, title: "Tanween", ar: "التنوين", numbers: [1, 3, 7, 9, 13, 15],
    tip: "Two fathas give an, two kasras give in, two dammas give un.",
    sub: "The double mark at the end of a word that adds an n sound.",
    highlight: function (s) { return findIndex(s, FATHATAN + KASRATAN + DAMMATAN); },
    rule: function (s) {
      if (s.indexOf(FATHATAN) >= 0) return "Two fathas: the word ends with an \"an\" sound.";
      if (s.indexOf(KASRATAN) >= 0) return "Two kasras: the word ends with an \"in\" sound.";
      return "Two dammas: the word ends with an \"un\" sound.";
    } });

  wordStage({ id: "shadda", n: 8, title: "Shadda", ar: "الشدة", numbers: [41, 42, 44, 45, 46, 47],
    tip: "Read the letter twice: once stopping on it, once with its vowel.",
    sub: "The sign that doubles a letter.",
    highlight: function (s) { var i = s.indexOf(SHADDA); return i > 0 ? i - 1 : -1; },
    rule: function () { return "The shadda doubles the letter under it. Say the letter twice."; } });

  /* ---------- 9. connected reading: 44 ayahs ---------- */
  (function () {
    var pool = [];
    SURAHS.forEach(function (s) {
      s.ayahs.forEach(function (a) { pool.push({ ar: a.ar, en: a.en, surah: s.name, n: s.n, ayah: a.n }); });
    });
    AYAHS.forEach(function (a) {
      if (!pool.some(function (x) { return x.ar === a.ar; })) pool.push({ ar: a.ar, en: a.en, surah: a.surah, n: a.n, ayah: a.ayah });
    });
    pool = pool.slice(0, 44);

    var lessons = pool.map(function (a, i) {
      var rnd = seed("read:" + i);
      var parts = a.ar.split(" ");
      var last = parts[parts.length - 1];
      var midAt = Math.max(0, Math.floor(parts.length / 2));
      var mid = parts[midAt];
      var others = pool.filter(function (x) { return x.ar !== a.ar; });
      var oa = options({ t: last }, others.map(function (x) { var p = x.ar.split(" "); return { t: p[p.length - 1] }; }), 2, rnd);
      var ob = options({ t: mid }, others.map(function (x) { var p = x.ar.split(" "); return { t: p[Math.max(0, Math.floor(p.length / 2))] }; }), 2, rnd);
      var blankLast = parts.slice(0, -1).join(" ") + " ____";
      var blankMid = parts.map(function (w, k) { return k === midAt ? "____" : w; }).join(" ");
      return {
        id: "reading-" + (i + 1), n: i + 1, title: a.surah + " " + a.ayah, sub: a.en,
        audio: null, trace: null,
        words: parts.map(function (w) { return { ar: w, chunks: splitWord(w) }; }),
        teach: { ar: a.ar, en: a.en,
          lines: ["Read the ayah from right to left, word by word.", "Source: " + a.surah + " " + a.n + ":" + a.ayah + "."] },
        practice: [
          { q: "Which word completes the ayah?", show: { ar: blankLast }, opts: oa.opts, a: oa.a },
          { q: "Which word is missing from the middle?", show: { ar: blankMid }, opts: ob.opts, a: ob.a }
        ],
        test: [
          { q: "Which word completes the ayah?", show: { ar: blankLast }, opts: oa.opts, a: oa.a },
          { q: "Which word is missing from the middle?", show: { ar: blankMid }, opts: ob.opts, a: ob.a },
          { q: "Which word ends this ayah?", show: { ar: a.ar }, opts: oa.opts, a: oa.a }
        ]
      };
    });
    push({ id: "reading", n: 9, title: "Connected Reading", ar: "القراءة المتصلة",
      sub: "Short ayahs read word by word, with the English meaning under each one.", lessons: lessons });
  })();


  /* one gentle line that says what to look at, instead of a bare "try again" */
  var HINTS = {
    letters: "Try again. Listen to the whole name, then look for its first sound.",
    fatha: "Try again. The fatha is the small line above the letter.",
    kasra: "Try again. The kasra is the small line under the letter.",
    damma: "Try again. The damma is the small curl above the letter.",
    madd: "Try again. Look for the long vowel: alif, waw or ya.",
    sukoon: "Try again. Look for the small circle above a letter.",
    tanween: "Try again. Look for the double mark at the end of the word.",
    shadda: "Try again. Look for the sign that doubles a letter.",
    reading: "Try again. Read the ayah from right to left, and look at the word before the blank."
  };

  stages.forEach(function (st) {
    st.lessons.forEach(function (l) {
      (l.practice || []).concat(l.test || []).forEach(function (q) {
        if (!q.hint) q.hint = HINTS[st.id] || "Try again. Look again at the lesson, then choose.";
      });
    });
  });

  var all = [], count = 0;
  stages.forEach(function (s) {
    s.count = s.lessons.length;
    count += s.lessons.length;
    s.lessons.forEach(function (l) { all.push(l); });
  });

  return { stages: stages, lessons: all, count: count, letterAudio: letterAudio, wordAudio: wordAudio, pdfBase: PDF.base };
})();
