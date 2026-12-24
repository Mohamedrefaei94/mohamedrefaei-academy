/* ELREFAEI ACADEMY — the game catalogue.
   A game = one engine + one content pack + one level. The engines live in games.js;
   this file lists what you can play, so every entry is a real game with real content. */
(function () {
  var AG = window.AcademyGames, D = window.AG_DATA;
  if (!AG || !D) return;

  var engines = {};
  AG.games.forEach(function (g) { engines[g.id] = g; });
  var ICON = { letters: "letters", words: "word", quran: "quran", fun: "fun" };
  var icons = {};
  AG.games.forEach(function (g) { icons[g.group] = g.icon; });

  function chunk(arr, n) {
    var out = [], i;
    for (i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n));
    return out;
  }
  function label(items, key) {
    if (!items.length) return "";
    var a = items[0][key], b = items[items.length - 1][key];
    return a === b ? a : a + " to " + b;
  }

  var LETTER_PACKS = chunk(D.letters, 6).map(function (p) {
    return { name: label(p, "name"), letters: p };
  });
  var WORD_PACKS = chunk(D.words, 4).map(function (p) {
    return { name: label(p, "en"), words: p };
  });
  var SURAH_PACKS = chunk(D.surahs, 3).map(function (p) {
    return { name: label(p, "name"), surahs: p };
  });
  var FAMOUS_PACKS = chunk(D.famous, 4).map(function (p) {
    return { name: label(p, "surah"), famous: p };
  });

  var LEVELS = [
    { id: "beginner", label: "Beginner", rounds: 6 },
    { id: "intermediate", label: "Intermediate", rounds: 8 },
    { id: "advanced", label: "Advanced", rounds: 10 }
  ];

  /* engine, group, title, subtitle, which pack list it uses, pack key */
  var TEMPLATES = [
    { base: "sound-match",   group: "letters", title: "Letter and Sound",  sub: "See the letter, pick the sound it makes.",        packs: LETTER_PACKS,  key: "letters" },
    { base: "missing-letter", group: "letters", title: "Missing Letter",   sub: "One letter is missing from the alphabet row.",    packs: LETTER_PACKS,  key: "letters" },
    { base: "find-letter",   group: "letters", title: "Find the Letter",   sub: "A grid of letters. Tap the one you are asked for.", packs: LETTER_PACKS, key: "letters" },
    { base: "letter-shapes", group: "letters", title: "Letter Shapes",     sub: "The same letter at the start, middle and end of a word.", packs: LETTER_PACKS, key: "letters" },
    { base: "listen-pick",  group: "letters", title: "Hear and Pick",  sub: "Listen to the letter name, then tap the letter you heard.", packs: LETTER_PACKS, key: "letters" },
    { base: "hear-write",   group: "letters", title: "Hear and Write", sub: "Listen to the letter name, then tap it on the whole alphabet.", packs: LETTER_PACKS, key: "letters" },
    { base: "tanween-type",   group: "words", title: "Which Tanween?", sub: "Read the word and say which tanween it ends with.", packs: null, key: null },
    { base: "madd-type",      group: "words", title: "Which Madd?",     sub: "Read the word and find the madd letter.", packs: null, key: null },
    { base: "sukun-letter",   group: "words", title: "Find the Sukun",  sub: "One letter carries a sukun. Which one?", packs: null, key: null },
    { base: "shadda-letter",  group: "words", title: "Find the Shadda", sub: "One letter is doubled with a shadda. Which one?", packs: null, key: null },
    { base: "letter-position", group: "words", title: "First, Middle or Last", sub: "Find the letter and say where it sits in the word.", packs: WORD_PACKS, key: "words" },
    { base: "join-letters",   group: "words", title: "Join the Letters", sub: "The letters are written apart. Which word do they make?", packs: WORD_PACKS, key: "words" },
    { base: "hear-word",      group: "words", title: "Hear and Build",  sub: "Listen to the word, then put its letters in order.", packs: null, key: null },
    { base: "word-builder",  group: "words",   title: "Build the Word",    sub: "Put the letters in order to make the word.",      packs: WORD_PACKS,    key: "words" },
    { base: "meaning-match", group: "words",   title: "Word and Meaning",  sub: "Read the Arabic word and pick its English meaning.", packs: WORD_PACKS, key: "words" },
    { base: "quran-memory",  group: "words",   title: "Quran Word Pairs",  sub: "Pair each Quran word with its meaning.",          packs: WORD_PACKS,    key: "words" },
    { base: "letter-hunt",   group: "words",   title: "Hidden Letter",     sub: "One letter is missing from the word. Which one?", packs: WORD_PACKS,    key: "words" },
    { base: "verse-order",   group: "quran",   title: "Order the Ayahs",   sub: "Put the ayahs of a short surah back in order.",   packs: SURAH_PACKS,   key: "surahs" },
    { base: "complete-ayah", group: "quran",   title: "Complete the Ayah", sub: "One word is missing from the ayah. Choose it.",   packs: null,          key: null },
    { base: "name-surah",    group: "quran",   title: "Name the Surah",    sub: "Read the ayah and choose the surah it comes from.", packs: FAMOUS_PACKS, key: "famous" },
    { base: "surah-order",   group: "quran",   title: "Surah Order",       sub: "Put four surahs in the order of the mushaf.",     packs: null,          key: null },
    { base: "hajji-game",    group: "fun",     title: "Hajji Game",        sub: "X and O: two players on one screen, or the computer.", packs: null,      key: null },
    { base: "letter-maze",   group: "fun",     title: "Letter Maze",       sub: "Walk to the letters in order, then reach the way out.", packs: null,     key: null }
  ];

  var list = [];
  TEMPLATES.forEach(function (t) {
    var eng = engines[t.base];
    if (!eng) return;
    var packs = t.packs || [null];
    packs.forEach(function (pk) {
      LEVELS.forEach(function (lv) {
        if (!t.key && lv.id !== "intermediate") return; /* games with no content packs are one game each */
        var pack = { rounds: lv.rounds };
        if (t.key) pack[t.key] = pk[t.key];
        var id = t.base + (pk ? "-" + packs.indexOf(pk) : "") + "-" + lv.id;
        list.push({
          id: id,
          group: t.group,
          kind: t.title,
          title: t.title + (pk ? " · " + pk.name : ""),
          sub: t.sub + (pk ? "" : " " + lv.label + " level."),
          level: lv.id,
          icon: icons[t.group] || eng.icon,
          start: eng.start,
          pack: pack
        });
      });
    });
  });

  /* the hand-made versions stay first, then the catalogue */
  AG.games.length = 0;
  AG.games.push.apply(AG.games, list);
  window.AG_CATALOG = { games: list, count: list.length };
})();
