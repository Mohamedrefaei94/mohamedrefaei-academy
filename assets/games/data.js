/* Imam Mohamed Refaei: content for the games and the Islamic questions */
window.AG_DATA = (function () {
  /* 29 letters: 28 + hamza (as taught in the Refaei series) */
  var letters = [
    { ar: "ا", name: "Alif",   sound: "a",  join: false },
    { ar: "ب", name: "Ba",     sound: "b",  join: true  },
    { ar: "ت", name: "Ta",     sound: "t",  join: true  },
    { ar: "ث", name: "Tha",    sound: "th", join: true  },
    { ar: "ج", name: "Jim",    sound: "j",  join: true  },
    { ar: "ح", name: "Ha",     sound: "h",  join: true  },
    { ar: "خ", name: "Kha",    sound: "kh", join: true  },
    { ar: "د", name: "Dal",    sound: "d",  join: false },
    { ar: "ذ", name: "Dhal",   sound: "dh", join: false },
    { ar: "ر", name: "Ra",     sound: "r",  join: false },
    { ar: "ز", name: "Zay",    sound: "z",  join: false },
    { ar: "س", name: "Sin",    sound: "s",  join: true  },
    { ar: "ش", name: "Shin",   sound: "sh", join: true  },
    { ar: "ص", name: "Sad",    sound: "s",  join: true  },
    { ar: "ض", name: "Dad",    sound: "d",  join: true  },
    { ar: "ط", name: "Ta (heavy)", sound: "t", join: true },
    { ar: "ظ", name: "Dha",    sound: "dh", join: true  },
    { ar: "ع", name: "Ayn",    sound: "a",  join: true  },
    { ar: "غ", name: "Ghayn",  sound: "gh", join: true  },
    { ar: "ف", name: "Fa",     sound: "f",  join: true  },
    { ar: "ق", name: "Qaf",    sound: "q",  join: true  },
    { ar: "ك", name: "Kaf",    sound: "k",  join: true  },
    { ar: "ل", name: "Lam",    sound: "l",  join: true  },
    { ar: "م", name: "Mim",    sound: "m",  join: true  },
    { ar: "ن", name: "Nun",    sound: "n",  join: true  },
    { ar: "ه", name: "Ha (soft)", sound: "h", join: true },
    { ar: "و", name: "Waw",    sound: "w",  join: false },
    { ar: "ي", name: "Ya",     sound: "y",  join: true  },
    { ar: "ء", name: "Hamza",  sound: "hamza", join: false }
  ];

  /* everyday and Quran words, with a simple English meaning */
  var words = [
    { ar: "رَبّ",    en: "Lord" },
    { ar: "كِتَاب",  en: "Book" },
    { ar: "قَلَم",   en: "Pen" },
    { ar: "نُور",    en: "Light" },
    { ar: "مَاء",    en: "Water" },
    { ar: "يَوْم",   en: "Day" },
    { ar: "قَلْب",   en: "Heart" },
    { ar: "عِلْم",   en: "Knowledge" },
    { ar: "صَبْر",   en: "Patience" },
    { ar: "شَمْس",   en: "Sun" },
    { ar: "قَمَر",   en: "Moon" },
    { ar: "بَيْت",   en: "House" },
    { ar: "مَسْجِد", en: "Mosque" },
    { ar: "طَعَام",  en: "Food" },
    { ar: "سَمَاء",  en: "Sky" },
    { ar: "أَرْض",   en: "Earth" },
    { ar: "جَبَل",   en: "Mountain" },
    { ar: "بَحْر",   en: "Sea" },
    { ar: "عَيْن",   en: "Eye" },
    { ar: "يَد",     en: "Hand" }
  ];

  /* short surahs: Arabic from the mushaf text, with a simple English meaning */
  var surahs = [
    { n: 103, name: "Al-Asr", arName: "العصر", ayahs: [
      { n: 1, ar: "وَالْعَصْرِ", en: "By the passing time," },
      { n: 2, ar: "إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ", en: "people are surely in loss," },
      { n: 3, ar: "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ", en: "except those who believe, do good deeds, and remind each other of the truth and of patience." }
    ]},
    { n: 108, name: "Al-Kawthar", arName: "الكوثر", ayahs: [
      { n: 1, ar: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", en: "We have given you the Kawthar, a river in Paradise." },
      { n: 2, ar: "فَصَلِّ لِرَبِّكَ وَانْحَرْ", en: "So pray to your Lord and sacrifice." },
      { n: 3, ar: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ", en: "The one who hates you is the one cut off." }
    ]},
    { n: 112, name: "Al-Ikhlas", arName: "الإخلاص", ayahs: [
      { n: 1, ar: "قُلْ هُوَ اللَّهُ أَحَدٌ", en: "Say: He is Allah, the One." },
      { n: 2, ar: "اللَّهُ الصَّمَدُ", en: "Allah, the one everyone needs." },
      { n: 3, ar: "لَمْ يَلِدْ وَلَمْ يُولَدْ", en: "He does not beget, and He was not begotten." },
      { n: 4, ar: "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ", en: "And nothing is equal to Him." }
    ]},
    { n: 113, name: "Al-Falaq", arName: "الفلق", ayahs: [
      { n: 1, ar: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", en: "Say: I seek refuge with the Lord of the dawn," },
      { n: 2, ar: "مِنْ شَرِّ مَا خَلَقَ", en: "from the evil of what He created," },
      { n: 3, ar: "وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ", en: "and from the evil of the dark night when it settles," },
      { n: 4, ar: "وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ", en: "and from the evil of those who blow on knots," },
      { n: 5, ar: "وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ", en: "and from the evil of the envious one when he envies." }
    ]},
    { n: 114, name: "An-Nas", arName: "الناس", ayahs: [
      { n: 1, ar: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", en: "Say: I seek refuge with the Lord of people," },
      { n: 2, ar: "مَلِكِ النَّاسِ", en: "the King of people," },
      { n: 3, ar: "إِلَٰهِ النَّاسِ", en: "the God of people," },
      { n: 4, ar: "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", en: "from the evil of the whisperer who hides," },
      { n: 5, ar: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ", en: "who whispers into the hearts of people," },
      { n: 6, ar: "مِنَ الْجِنَّةِ وَالنَّاسِ", en: "from among the jinn and people." }
    ]},
    { n: 97, name: "Al-Qadr", arName: "القدر", ayahs: [
      { n: 1, ar: "إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ", en: "We sent it down on the Night of Power." },
      { n: 2, ar: "وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ", en: "And what will make you know what the Night of Power is?" },
      { n: 3, ar: "لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ", en: "The Night of Power is better than a thousand months." },
      { n: 4, ar: "تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ", en: "The angels and the Spirit come down in it, by their Lord's permission, with every matter." },
      { n: 5, ar: "سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ", en: "Peace it is, until the break of dawn." }
    ]},
    { n: 94, name: "Ash-Sharh", arName: "الشرح", ayahs: [
      { n: 1, ar: "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ", en: "Did We not open your heart for you?" },
      { n: 2, ar: "وَوَضَعْنَا عَنْكَ وِزْرَكَ", en: "and remove from you your burden," },
      { n: 3, ar: "الَّذِي أَنْقَضَ ظَهْرَكَ", en: "which weighed down your back," },
      { n: 4, ar: "وَرَفَعْنَا لَكَ ذِكْرَكَ", en: "and raise high your name?" },
      { n: 5, ar: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", en: "So with hardship comes ease." },
      { n: 6, ar: "إِنَّ مَعَ الْعُسْرِ يُسْرًا", en: "Indeed, with hardship comes ease." },
      { n: 7, ar: "فَإِذَا فَرَغْتَ فَانْصَبْ", en: "So when you finish, stand up for worship," },
      { n: 8, ar: "وَإِلَىٰ رَبِّكَ فَارْغَبْ", en: "and turn to your Lord with hope." }
    ]},
    { n: 1, name: "Al-Fatihah", arName: "الفاتحة", ayahs: [
      { n: 1, ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", en: "In the name of Allah, the Most Merciful, the Most Compassionate." },
      { n: 2, ar: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", en: "All praise is for Allah, Lord of all the worlds." },
      { n: 3, ar: "الرَّحْمَٰنِ الرَّحِيمِ", en: "The Most Merciful, the Most Compassionate." },
      { n: 4, ar: "مَالِكِ يَوْمِ الدِّينِ", en: "Master of the Day of Judgement." },
      { n: 5, ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", en: "You alone we worship, and You alone we ask for help." },
      { n: 6, ar: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", en: "Guide us on the straight path," },
      { n: 7, ar: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", en: "the path of those You have blessed, not of those who earned anger, nor of those who went astray." }
    ]}
  ];

  /* a few single ayahs used by "Name the surah" */
  var famous = [
    { ar: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ", en: "Allah, there is no god but He, the Ever-Living, the One who keeps everything standing.", surah: "Al-Baqarah", n: 2, ayah: 255 },
    { ar: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", en: "We have given you the Kawthar.", surah: "Al-Kawthar", n: 108, ayah: 1 },
    { ar: "قُلْ هُوَ اللَّهُ أَحَدٌ", en: "Say: He is Allah, the One.", surah: "Al-Ikhlas", n: 112, ayah: 1 },
    { ar: "وَالْعَصْرِ", en: "By the passing time.", surah: "Al-Asr", n: 103, ayah: 1 },
    { ar: "إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ", en: "We sent it down on the Night of Power.", surah: "Al-Qadr", n: 97, ayah: 1 },
    { ar: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ", en: "Say: I seek refuge with the Lord of people.", surah: "An-Nas", n: 114, ayah: 1 },
    { ar: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", en: "Say: I seek refuge with the Lord of the dawn.", surah: "Al-Falaq", n: 113, ayah: 1 },
    { ar: "أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ", en: "Did We not open your heart for you?", surah: "Ash-Sharh", n: 94, ayah: 1 },
    { ar: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ", en: "Blessed is the One in whose hand is all rule.", surah: "Al-Mulk", n: 67, ayah: 1 },
    { ar: "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ", en: "Have you not seen how your Lord dealt with the people of the elephant?", surah: "Al-Fil", n: 105, ayah: 1 }
  ];

  /* surah names for the ordering game (first four of the mushaf and short ones) */
  var surahOrder = [
    { name: "Al-Fatihah", n: 1 },
    { name: "Al-Baqarah", n: 2 },
    { name: "Al-Imran", n: 3 },
    { name: "An-Nisa", n: 4 },
    { name: "Al-Maidah", n: 5 }
  ];


  /* the Sheikh's recordings, word-01 to word-47, in Nur al-Bayan order */
  var stages = [
    { n: 1, ar: "كِتَابًا", en: "a book", stage: "tanween" },
    { n: 2, ar: "قَلَمًا", en: "a pen", stage: "tanween" },
    { n: 3, ar: "بَابًا", en: "a door", stage: "tanween" },
    { n: 4, ar: "نُورًا", en: "a light", stage: "tanween" },
    { n: 5, ar: "يَوْمًا", en: "a day", stage: "tanween" },
    { n: 6, ar: "مَاءً", en: "water", stage: "tanween" },
    { n: 7, ar: "كِتَابٍ", en: "a book", stage: "tanween" },
    { n: 8, ar: "قَلَمٍ", en: "a pen", stage: "tanween" },
    { n: 9, ar: "بَابٍ", en: "a door", stage: "tanween" },
    { n: 10, ar: "نُورٍ", en: "a light", stage: "tanween" },
    { n: 11, ar: "يَوْمٍ", en: "a day", stage: "tanween" },
    { n: 12, ar: "بَيْتٍ", en: "a house", stage: "tanween" },
    { n: 13, ar: "كِتَابٌ", en: "a book", stage: "tanween" },
    { n: 14, ar: "قَلَمٌ", en: "a pen", stage: "tanween" },
    { n: 15, ar: "بَابٌ", en: "a door", stage: "tanween" },
    { n: 16, ar: "نُورٌ", en: "a light", stage: "tanween" },
    { n: 17, ar: "يَوْمٌ", en: "a day", stage: "tanween" },
    { n: 18, ar: "بَيْتٌ", en: "a house", stage: "tanween" },
    { n: 19, ar: "بَاب", en: "door", stage: "madd" },
    { n: 20, ar: "مَال", en: "money", stage: "madd" },
    { n: 21, ar: "نَار", en: "fire", stage: "madd" },
    { n: 22, ar: "قَالَ", en: "he said", stage: "madd" },
    { n: 23, ar: "كَانَ", en: "he was", stage: "madd" },
    { n: 24, ar: "عَالَم", en: "world", stage: "madd" },
    { n: 25, ar: "دِين", en: "religion", stage: "madd" },
    { n: 26, ar: "رَحِيم", en: "merciful", stage: "madd" },
    { n: 27, ar: "كَرِيم", en: "generous", stage: "madd" },
    { n: 28, ar: "عَجِيب", en: "wonderful", stage: "madd" },
    { n: 29, ar: "سَعِيد", en: "happy", stage: "madd" },
    { n: 30, ar: "مِسْكِين", en: "poor", stage: "madd" },
    { n: 31, ar: "نُور", en: "light", stage: "madd" },
    { n: 32, ar: "يَقُولُ", en: "he says", stage: "madd" },
    { n: 33, ar: "رَسُول", en: "messenger", stage: "madd" },
    { n: 34, ar: "سُوق", en: "market", stage: "madd" },
    { n: 35, ar: "مِنْ", en: "from", stage: "sukun" },
    { n: 36, ar: "عَنْ", en: "about", stage: "sukun" },
    { n: 37, ar: "قُمْ", en: "stand", stage: "sukun" },
    { n: 38, ar: "كُنْ", en: "be", stage: "sukun" },
    { n: 39, ar: "أَنْ", en: "that", stage: "sukun" },
    { n: 40, ar: "لَمْ", en: "not", stage: "sukun" },
    { n: 41, ar: "رَبَّنَا", en: "our Lord", stage: "shadda" },
    { n: 42, ar: "مَدَّ", en: "he stretched", stage: "shadda" },
    { n: 43, ar: "جَنَّ", en: "it became dark", stage: "shadda" },
    { n: 44, ar: "رَبِّ", en: "my Lord", stage: "shadda" },
    { n: 45, ar: "عَمِّ", en: "my uncle", stage: "shadda" },
    { n: 46, ar: "رَبُّ", en: "the Lord", stage: "shadda" },
    { n: 47, ar: "مُحَمَّدٌ", en: "Muhammad", stage: "shadda" }
  ];

  return {
    stages: stages,
    letters: letters,
    words: words,
    surahs: surahs,
    famous: famous,
    surahOrder: surahOrder
  };
})();
