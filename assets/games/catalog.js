/* Imam Mohamed Refaei — the game catalogue.
   A game = one engine + one content pack + one level. The engines live in games.js;
   this file lists what you can play, so every entry is a real game with real content. */
(function () {
  var AG = window.RefaeiGames, D = window.AG_DATA;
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
    { base: "sound-match",   group: "letters", title: "Letter and Sound",  sub: "See the letter, pick the sound it makes.",        packs: LETTER_PACKS,  key: "letters" , read: "letters" },
    { base: "missing-letter", group: "letters", title: "Missing Letter",   sub: "One letter is missing from the alphabet row.",    packs: LETTER_PACKS,  key: "letters" , read: "letters" },
    { base: "find-letter",   group: "letters", title: "Find the Letter",   sub: "A grid of letters. Tap the one you are asked for.", packs: null, key: null , read: "letters" },
    { base: "letter-shapes", group: "letters", title: "Letter Shapes",     sub: "The same letter at the start, middle and end of a word.", packs: null, key: null , read: "letters" },
    { base: "listen-pick",  group: "letters", title: "Hear and Pick",  sub: "Listen to the letter name, then tap the letter you heard.", packs: null, key: null , read: "letters" },
    { base: "hear-write",   group: "letters", title: "Hear and Write", sub: "Listen to the letter name, then tap it on the whole alphabet.", packs: null, key: null , read: "letters" },
    { base: "tanween-type",   group: "words", title: "Which Tanween?", sub: "Read the word and say which tanween it ends with.", packs: null, key: null , read: "tanween" },
    { base: "madd-type",      group: "words", title: "Which Madd?",     sub: "Read the word and find the madd letter.", packs: null, key: null , read: "madd" },
    { base: "sukun-letter",   group: "words", title: "Find the Sukun",  sub: "One letter carries a sukun. Which one?", packs: null, key: null , read: "sukun" },
    { base: "shadda-letter",  group: "words", title: "Find the Shadda", sub: "One letter is doubled with a shadda. Which one?", packs: null, key: null , read: "shadda" },
    { base: "letter-position", group: "words", title: "First, Middle or Last", sub: "Find the letter and say where it sits in the word.", packs: WORD_PACKS, key: "words" , read: "letters" },
    { base: "join-letters",   group: "words", title: "Join the Letters", sub: "The letters are written apart. Which word do they make?", packs: WORD_PACKS, key: "words" , read: "letters" },
    { base: "hear-word",      group: "words", title: "Hear and Build",  sub: "Listen to the word, then put its letters in order.", packs: null, key: null , read: "fatha" },
    { base: "word-builder",  group: "words",   title: "Build the Word",    sub: "Put the letters in order to make the word.",      packs: WORD_PACKS,    key: "words" , read: "fatha" },
    { base: "meaning-match", group: "words",   title: "Word and Meaning",  sub: "Read the Arabic word and pick its English meaning.", packs: WORD_PACKS, key: "words" , read: "letters" },
    { base: "quran-memory",  group: "words",   title: "Quran Word Pairs",  sub: "Pair each Quran word with its meaning.",          packs: WORD_PACKS,    key: "words" , read: "reading" },
    { base: "letter-hunt",   group: "words",   title: "Hidden Letter",     sub: "One letter is missing from the word. Which one?", packs: WORD_PACKS,    key: "words" , read: "letters" },
    { base: "verse-order",   group: "quran",   title: "Order the Ayahs",   sub: "Put the ayahs of a short surah back in order.",   packs: SURAH_PACKS,   key: "surahs" , read: "reading" },
    { base: "complete-ayah", group: "quran",   title: "Complete the Ayah", sub: "One word is missing from the ayah. Choose it.",   packs: null,          key: null , read: "reading" },
    { base: "name-surah",    group: "quran",   title: "Name the Surah",    sub: "Read the ayah and choose the surah it comes from.", packs: FAMOUS_PACKS, key: "famous" , read: "reading" },
    { base: "surah-order",   group: "quran",   title: "Surah Order",       sub: "Put four surahs in the order of the mushaf.",     packs: null,          key: null , read: "reading" },
    { base: "listen-picture", group: "words", title: "Hear and Pick the Picture", sub: "Listen to the word, then tap the picture that shows it.", packs: null, key: null, read: "letters" },
    { base: "word-picture-memory", group: "words", title: "Word and Picture Memory", sub: "Turn two cards and match each word with its picture.", packs: null, key: null, read: "letters" },
    { base: "chunk-train", group: "words", title: "Chunk Train", sub: "Tap the parts of the word in the right order, part by part.", packs: null, key: null, read: "madd" },
    { base: "which-haraka", group: "words", title: "Which Haraka?", sub: "Read the word and say which short vowel is on its first letter.", packs: null, key: null, read: "fatha" },
    { base: "first-letter", group: "words", title: "First Letter Hunt", sub: "Find the picture whose name starts with the letter shown.", packs: null, key: null, read: "letters" },
    { base: "hajji-game",    group: "fun",     title: "Hajji Game",        sub: "X and O: two players on one screen, or the computer.", packs: null,      key: null , read: "letters" },
  ];

  var list = [];
  TEMPLATES.forEach(function (t) {
    var eng = engines[t.base];
    if (!eng) return;
    LEVELS.forEach(function (lv) {
      list.push({
        id: t.base + "-" + lv.id,
        group: t.group,
        kind: t.title,
        title: t.title,
        sub: t.sub,
        level: lv.id,
        icon: icons[t.group] || eng.icon,
        start: eng.start,
        lesson: t.read || null,
        pack: { rounds: lv.rounds, level: lv.id }
      });
    });
  });

  /* the hand-made versions stay first, then the catalogue */
  AG.games.length = 0;
  AG.games.push.apply(AG.games, list);
  window.AG_CATALOG = { games: list, count: list.length };
})();
