/* Imam Mohamed Refaei: the Islamic sciences index, the sample question bank, and the section loader.
   - AG_ISLAMIC_INDEX: every science, whether it is available, its counts, and its sections.
   - AG_QUESTIONS: the flat bank (400 questions per level) so a round can start with no section screen.
   - AG_LOAD_SECTION: fetches one section file and keeps it in memory, so a section loads once.
   The full bank is far too large for one page: sections live in /assets/islamic/sections/<science>/<section>.json. */
/* Imam Mohamed Refaei: the sciences and sections index (built by build.py) */
window.AG_ISLAMIC_INDEX = {
 "schema": "refaei-islamic-index/1",
 "order": [
  "quran",
  "tafsir",
  "hadith",
  "mustalah",
  "fiqh",
  "usul-fiqh",
  "faraid",
  "aqeedah",
  "firaq",
  "seerah",
  "tarikh",
  "ulum-quran",
  "qiraat",
  "adab",
  "tazkiya",
  "arabic",
  "sarf",
  "balagha",
  "dawah"
 ],
 "levels": [
  "beginner",
  "intermediate",
  "advanced"
 ],
 "gamesPerFile": 10,
 "minSection": 40,
 "meta": {
  "quran": {
   "title": "Quran",
   "titleAr": "القرآن",
   "available": true,
   "items": 30282,
   "games": 3133,
   "counts": {
    "beginner": 21828,
    "intermediate": 8454,
    "advanced": 0
   },
   "sections": [
    {
     "id": "mixed-1",
     "title": "Short Surahs: Al-Fatihah (1), Ash-Shams (91), Ad-Duhaa (93)",
     "items": 117,
     "levels": {
      "beginner": {
       "questions": 76,
       "games": 9,
       "files": 1
      },
      "intermediate": {
       "questions": 41,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-2",
     "title": "Surah Al-Baqarah (2)",
     "items": 1326,
     "levels": {
      "beginner": {
       "questions": 952,
       "games": 96,
       "files": 10
      },
      "intermediate": {
       "questions": 374,
       "games": 38,
       "files": 4
      }
     }
    },
    {
     "id": "surah-3",
     "title": "Surah Ali 'Imran (3)",
     "items": 942,
     "levels": {
      "beginner": {
       "questions": 664,
       "games": 67,
       "files": 7
      },
      "intermediate": {
       "questions": 278,
       "games": 28,
       "files": 3
      }
     }
    },
    {
     "id": "surah-4",
     "title": "Surah An-Nisa (4)",
     "items": 821,
     "levels": {
      "beginner": {
       "questions": 594,
       "games": 60,
       "files": 6
      },
      "intermediate": {
       "questions": 227,
       "games": 23,
       "files": 3
      }
     }
    },
    {
     "id": "surah-5",
     "title": "Surah Al-Ma'idah (5)",
     "items": 524,
     "levels": {
      "beginner": {
       "questions": 387,
       "games": 39,
       "files": 4
      },
      "intermediate": {
       "questions": 137,
       "games": 14,
       "files": 2
      }
     }
    },
    {
     "id": "surah-6",
     "title": "Surah Al-An'am (6)",
     "items": 780,
     "levels": {
      "beginner": {
       "questions": 562,
       "games": 57,
       "files": 6
      },
      "intermediate": {
       "questions": 218,
       "games": 22,
       "files": 3
      }
     }
    },
    {
     "id": "surah-7",
     "title": "Surah Al-A'raf (7)",
     "items": 1050,
     "levels": {
      "beginner": {
       "questions": 756,
       "games": 76,
       "files": 8
      },
      "intermediate": {
       "questions": 294,
       "games": 30,
       "files": 3
      }
     }
    },
    {
     "id": "surah-8",
     "title": "Surah Al-Anfal (8)",
     "items": 372,
     "levels": {
      "beginner": {
       "questions": 265,
       "games": 27,
       "files": 3
      },
      "intermediate": {
       "questions": 107,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "surah-9",
     "title": "Surah At-Tawbah (9)",
     "items": 587,
     "levels": {
      "beginner": {
       "questions": 438,
       "games": 44,
       "files": 5
      },
      "intermediate": {
       "questions": 149,
       "games": 15,
       "files": 2
      }
     }
    },
    {
     "id": "surah-10",
     "title": "Surah Yunus (10)",
     "items": 531,
     "levels": {
      "beginner": {
       "questions": 386,
       "games": 39,
       "files": 4
      },
      "intermediate": {
       "questions": 145,
       "games": 15,
       "files": 2
      }
     }
    },
    {
     "id": "surah-92",
     "title": "Surah Al-Layl (92)",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-12",
     "title": "Short Surahs: Ash-Sharh (94), At-Tin (95)",
     "items": 91,
     "levels": {
      "beginner": {
       "questions": 46,
       "games": 5,
       "files": 1
      },
      "intermediate": {
       "questions": 45,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-96",
     "title": "Surah Al-'Alaq (96)",
     "items": 51,
     "levels": {
      "beginner": {
       "questions": 51,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-14",
     "title": "Short Surahs: Al-Qadr (97), Al-Bayyinah (98)",
     "items": 57,
     "levels": {
      "beginner": {
       "questions": 57,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-15",
     "title": "Short Surahs: Az-Zalzalah (99), Al-'Adiyat (100)",
     "items": 64,
     "levels": {
      "beginner": {
       "questions": 64,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-16",
     "title": "Short Surahs: Al-Qari'ah (101), At-Takathur (102)",
     "items": 54,
     "levels": {
      "beginner": {
       "questions": 54,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-17",
     "title": "Short Surahs: Al-'Asr (103), Al-Humazah (104)",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-18",
     "title": "Short Surahs: Al-Fil (105), Quraysh (106)",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-19",
     "title": "Short Surahs: Al-Ma'un (107), Al-Kawthar (108), Al-Kafirun (109)",
     "items": 50,
     "levels": {
      "beginner": {
       "questions": 50,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-20",
     "title": "Short Surahs: An-Nasr (110), Al-Masad (111)",
     "items": 41,
     "levels": {
      "beginner": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-11",
     "title": "Surah Hud (11)",
     "items": 631,
     "levels": {
      "beginner": {
       "questions": 457,
       "games": 46,
       "files": 5
      },
      "intermediate": {
       "questions": 174,
       "games": 18,
       "files": 2
      }
     }
    },
    {
     "id": "surah-12",
     "title": "Surah Yusuf (12)",
     "items": 595,
     "levels": {
      "beginner": {
       "questions": 430,
       "games": 43,
       "files": 5
      },
      "intermediate": {
       "questions": 165,
       "games": 17,
       "files": 2
      }
     }
    },
    {
     "id": "surah-13",
     "title": "Surah Ar-Ra'd (13)",
     "items": 209,
     "levels": {
      "beginner": {
       "questions": 157,
       "games": 16,
       "files": 2
      },
      "intermediate": {
       "questions": 52,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-14",
     "title": "Surah Ibrahim (14)",
     "items": 268,
     "levels": {
      "beginner": {
       "questions": 196,
       "games": 20,
       "files": 2
      },
      "intermediate": {
       "questions": 72,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-15",
     "title": "Surah Al-Hijr (15)",
     "items": 544,
     "levels": {
      "beginner": {
       "questions": 385,
       "games": 39,
       "files": 4
      },
      "intermediate": {
       "questions": 159,
       "games": 16,
       "files": 2
      }
     }
    },
    {
     "id": "surah-16",
     "title": "Surah An-Nahl (16)",
     "items": 674,
     "levels": {
      "beginner": {
       "questions": 492,
       "games": 50,
       "files": 5
      },
      "intermediate": {
       "questions": 182,
       "games": 19,
       "files": 2
      }
     }
    },
    {
     "id": "surah-17",
     "title": "Surah Al-Isra (17)",
     "items": 583,
     "levels": {
      "beginner": {
       "questions": 416,
       "games": 42,
       "files": 5
      },
      "intermediate": {
       "questions": 167,
       "games": 17,
       "files": 2
      }
     }
    },
    {
     "id": "surah-18",
     "title": "Surah Al-Kahf (18)",
     "items": 588,
     "levels": {
      "beginner": {
       "questions": 418,
       "games": 42,
       "files": 5
      },
      "intermediate": {
       "questions": 170,
       "games": 17,
       "files": 2
      }
     }
    },
    {
     "id": "surah-19",
     "title": "Surah Maryam (19)",
     "items": 591,
     "levels": {
      "beginner": {
       "questions": 407,
       "games": 41,
       "files": 5
      },
      "intermediate": {
       "questions": 184,
       "games": 19,
       "files": 2
      }
     }
    },
    {
     "id": "surah-20",
     "title": "Surah Taha (20)",
     "items": 753,
     "levels": {
      "beginner": {
       "questions": 540,
       "games": 54,
       "files": 6
      },
      "intermediate": {
       "questions": 213,
       "games": 22,
       "files": 3
      }
     }
    },
    {
     "id": "mixed-31",
     "title": "Short Surahs: Al-Ikhlas (112), Al-Falaq (113)",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-32",
     "title": "Short Surahs: An-Nas (114), At-Tahrim (66), At-Takwir (81)",
     "items": 91,
     "levels": {
      "beginner": {
       "questions": 91,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-21",
     "title": "Surah Al-Anbya (21)",
     "items": 669,
     "levels": {
      "beginner": {
       "questions": 461,
       "games": 47,
       "files": 5
      },
      "intermediate": {
       "questions": 208,
       "games": 21,
       "files": 3
      }
     }
    },
    {
     "id": "surah-22",
     "title": "Surah Al-Hajj (22)",
     "items": 401,
     "levels": {
      "beginner": {
       "questions": 283,
       "games": 29,
       "files": 3
      },
      "intermediate": {
       "questions": 118,
       "games": 12,
       "files": 2
      }
     }
    },
    {
     "id": "surah-23",
     "title": "Surah Al-Mu'minun (23)",
     "items": 683,
     "levels": {
      "beginner": {
       "questions": 481,
       "games": 49,
       "files": 5
      },
      "intermediate": {
       "questions": 202,
       "games": 21,
       "files": 3
      }
     }
    },
    {
     "id": "surah-24",
     "title": "Surah An-Nur (24)",
     "items": 322,
     "levels": {
      "beginner": {
       "questions": 235,
       "games": 24,
       "files": 3
      },
      "intermediate": {
       "questions": 87,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "surah-25",
     "title": "Surah Al-Furqan (25)",
     "items": 446,
     "levels": {
      "beginner": {
       "questions": 318,
       "games": 32,
       "files": 4
      },
      "intermediate": {
       "questions": 128,
       "games": 13,
       "files": 2
      }
     }
    },
    {
     "id": "surah-26",
     "title": "Surah Ash-Shu'ara (26)",
     "items": 1063,
     "levels": {
      "beginner": {
       "questions": 748,
       "games": 75,
       "files": 8
      },
      "intermediate": {
       "questions": 315,
       "games": 32,
       "files": 4
      }
     }
    },
    {
     "id": "surah-27",
     "title": "Surah An-Naml (27)",
     "items": 520,
     "levels": {
      "beginner": {
       "questions": 370,
       "games": 37,
       "files": 4
      },
      "intermediate": {
       "questions": 150,
       "games": 15,
       "files": 2
      }
     }
    },
    {
     "id": "surah-28",
     "title": "Surah Al-Qasas (28)",
     "items": 435,
     "levels": {
      "beginner": {
       "questions": 318,
       "games": 32,
       "files": 4
      },
      "intermediate": {
       "questions": 117,
       "games": 12,
       "files": 2
      }
     }
    },
    {
     "id": "surah-29",
     "title": "Surah Al-'Ankabut (29)",
     "items": 360,
     "levels": {
      "beginner": {
       "questions": 268,
       "games": 27,
       "files": 3
      },
      "intermediate": {
       "questions": 92,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-30",
     "title": "Surah Ar-Rum (30)",
     "items": 321,
     "levels": {
      "beginner": {
       "questions": 234,
       "games": 24,
       "files": 3
      },
      "intermediate": {
       "questions": 87,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "surah-31",
     "title": "Surah Luqman (31)",
     "items": 109,
     "levels": {
      "beginner": {
       "questions": 109,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "surah-32",
     "title": "Surah As-Sajdah (32)",
     "items": 165,
     "levels": {
      "beginner": {
       "questions": 117,
       "games": 12,
       "files": 2
      },
      "intermediate": {
       "questions": 48,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-33",
     "title": "Surah Al-Ahzab (33)",
     "items": 342,
     "levels": {
      "beginner": {
       "questions": 252,
       "games": 26,
       "files": 3
      },
      "intermediate": {
       "questions": 90,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "surah-34",
     "title": "Surah Saba (34)",
     "items": 271,
     "levels": {
      "beginner": {
       "questions": 195,
       "games": 20,
       "files": 2
      },
      "intermediate": {
       "questions": 76,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-35",
     "title": "Surah Fatir (35)",
     "items": 197,
     "levels": {
      "beginner": {
       "questions": 144,
       "games": 15,
       "files": 2
      },
      "intermediate": {
       "questions": 53,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-36",
     "title": "Surah Ya-Sin (36)",
     "items": 490,
     "levels": {
      "beginner": {
       "questions": 339,
       "games": 34,
       "files": 4
      },
      "intermediate": {
       "questions": 151,
       "games": 16,
       "files": 2
      }
     }
    },
    {
     "id": "surah-37",
     "title": "Surah As-Saffat (37)",
     "items": 869,
     "levels": {
      "beginner": {
       "questions": 619,
       "games": 62,
       "files": 7
      },
      "intermediate": {
       "questions": 250,
       "games": 25,
       "files": 3
      }
     }
    },
    {
     "id": "surah-38",
     "title": "Surah Sad (38)",
     "items": 493,
     "levels": {
      "beginner": {
       "questions": 344,
       "games": 35,
       "files": 4
      },
      "intermediate": {
       "questions": 149,
       "games": 15,
       "files": 2
      }
     }
    },
    {
     "id": "surah-39",
     "title": "Surah Az-Zumar (39)",
     "items": 377,
     "levels": {
      "beginner": {
       "questions": 273,
       "games": 28,
       "files": 3
      },
      "intermediate": {
       "questions": 104,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "surah-40",
     "title": "Surah Ghafir (40)",
     "items": 440,
     "levels": {
      "beginner": {
       "questions": 315,
       "games": 32,
       "files": 4
      },
      "intermediate": {
       "questions": 125,
       "games": 13,
       "files": 2
      }
     }
    },
    {
     "id": "surah-41",
     "title": "Surah Fussilat (41)",
     "items": 269,
     "levels": {
      "beginner": {
       "questions": 193,
       "games": 20,
       "files": 2
      },
      "intermediate": {
       "questions": 76,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-42",
     "title": "Surah Ash-Shuraa (42)",
     "items": 261,
     "levels": {
      "beginner": {
       "questions": 191,
       "games": 20,
       "files": 2
      },
      "intermediate": {
       "questions": 70,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-43",
     "title": "Surah Az-Zukhruf (43)",
     "items": 544,
     "levels": {
      "beginner": {
       "questions": 377,
       "games": 38,
       "files": 4
      },
      "intermediate": {
       "questions": 167,
       "games": 17,
       "files": 2
      }
     }
    },
    {
     "id": "surah-44",
     "title": "Surah Ad-Dukhan (44)",
     "items": 325,
     "levels": {
      "beginner": {
       "questions": 230,
       "games": 23,
       "files": 3
      },
      "intermediate": {
       "questions": 95,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-45",
     "title": "Surah Al-Jathiyah (45)",
     "items": 190,
     "levels": {
      "beginner": {
       "questions": 138,
       "games": 14,
       "files": 2
      },
      "intermediate": {
       "questions": 52,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-46",
     "title": "Surah Al-Ahqaf (46)",
     "items": 124,
     "levels": {
      "beginner": {
       "questions": 124,
       "games": 13,
       "files": 2
      }
     }
    },
    {
     "id": "surah-47",
     "title": "Surah Muhammad (47)",
     "items": 201,
     "levels": {
      "beginner": {
       "questions": 144,
       "games": 15,
       "files": 2
      },
      "intermediate": {
       "questions": 57,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-48",
     "title": "Surah Al-Fath (48)",
     "items": 106,
     "levels": {
      "beginner": {
       "questions": 106,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "surah-49",
     "title": "Surah Al-Hujurat (49)",
     "items": 62,
     "levels": {
      "beginner": {
       "questions": 62,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-50",
     "title": "Surah Qaf (50)",
     "items": 291,
     "levels": {
      "beginner": {
       "questions": 201,
       "games": 21,
       "files": 3
      },
      "intermediate": {
       "questions": 90,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "surah-51",
     "title": "Surah Adh-Dhariyat (51)",
     "items": 329,
     "levels": {
      "beginner": {
       "questions": 235,
       "games": 24,
       "files": 3
      },
      "intermediate": {
       "questions": 94,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-52",
     "title": "Surah At-Tur (52)",
     "items": 243,
     "levels": {
      "beginner": {
       "questions": 172,
       "games": 18,
       "files": 2
      },
      "intermediate": {
       "questions": 71,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-53",
     "title": "Surah An-Najm (53)",
     "items": 264,
     "levels": {
      "beginner": {
       "questions": 188,
       "games": 19,
       "files": 2
      },
      "intermediate": {
       "questions": 76,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-54",
     "title": "Surah Al-Qamar (54)",
     "items": 322,
     "levels": {
      "beginner": {
       "questions": 234,
       "games": 24,
       "files": 3
      },
      "intermediate": {
       "questions": 88,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "surah-55",
     "title": "Surah Ar-Rahman (55)",
     "items": 150,
     "levels": {
      "beginner": {
       "questions": 150,
       "games": 15,
       "files": 2
      }
     }
    },
    {
     "id": "surah-56",
     "title": "Surah Al-Waqi'ah (56)",
     "items": 328,
     "levels": {
      "beginner": {
       "questions": 237,
       "games": 24,
       "files": 3
      },
      "intermediate": {
       "questions": 91,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-57",
     "title": "Surah Al-Hadid (57)",
     "items": 100,
     "levels": {
      "beginner": {
       "questions": 100,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-58",
     "title": "Surah Al-Mujadila (58)",
     "items": 77,
     "levels": {
      "beginner": {
       "questions": 77,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-59",
     "title": "Surah Al-Hashr (59)",
     "items": 76,
     "levels": {
      "beginner": {
       "questions": 76,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-60",
     "title": "Surah Al-Mumtahanah (60)",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-61",
     "title": "Surah As-Saff (61)",
     "items": 47,
     "levels": {
      "beginner": {
       "questions": 47,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-62",
     "title": "Surah Al-Jumu'ah (62)",
     "items": 40,
     "levels": {
      "beginner": {
       "questions": 40,
       "games": 4,
       "files": 1
      }
     }
    },
    {
     "id": "surah-63",
     "title": "Surah Al-Munafiqun (63)",
     "items": 43,
     "levels": {
      "beginner": {
       "questions": 43,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-64",
     "title": "Surah At-Taghabun (64)",
     "items": 73,
     "levels": {
      "beginner": {
       "questions": 73,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-65",
     "title": "Surah At-Talaq (65)",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-67",
     "title": "Surah Al-Mulk (67)",
     "items": 168,
     "levels": {
      "beginner": {
       "questions": 121,
       "games": 13,
       "files": 2
      },
      "intermediate": {
       "questions": 47,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-68",
     "title": "Surah Al-Qalam (68)",
     "items": 234,
     "levels": {
      "beginner": {
       "questions": 167,
       "games": 17,
       "files": 2
      },
      "intermediate": {
       "questions": 67,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-69",
     "title": "Surah Al-Haqqah (69)",
     "items": 239,
     "levels": {
      "beginner": {
       "questions": 171,
       "games": 18,
       "files": 2
      },
      "intermediate": {
       "questions": 68,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-70",
     "title": "Surah Al-Ma'arij (70)",
     "items": 189,
     "levels": {
      "beginner": {
       "questions": 143,
       "games": 15,
       "files": 2
      },
      "intermediate": {
       "questions": 46,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-71",
     "title": "Surah Nuh (71)",
     "items": 160,
     "levels": {
      "beginner": {
       "questions": 115,
       "games": 12,
       "files": 2
      },
      "intermediate": {
       "questions": 45,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-72",
     "title": "Surah Al-Jinn (72)",
     "items": 181,
     "levels": {
      "beginner": {
       "questions": 125,
       "games": 13,
       "files": 2
      },
      "intermediate": {
       "questions": 56,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-73",
     "title": "Surah Al-Muzzammil (73)",
     "items": 83,
     "levels": {
      "beginner": {
       "questions": 83,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "surah-74",
     "title": "Surah Al-Muddaththir (74)",
     "items": 156,
     "levels": {
      "beginner": {
       "questions": 116,
       "games": 12,
       "files": 2
      },
      "intermediate": {
       "questions": 40,
       "games": 4,
       "files": 1
      }
     }
    },
    {
     "id": "surah-75",
     "title": "Surah Al-Qiyamah (75)",
     "items": 173,
     "levels": {
      "beginner": {
       "questions": 124,
       "games": 13,
       "files": 2
      },
      "intermediate": {
       "questions": 49,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-76",
     "title": "Surah Al-Insan (76)",
     "items": 204,
     "levels": {
      "beginner": {
       "questions": 143,
       "games": 15,
       "files": 2
      },
      "intermediate": {
       "questions": 61,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-77",
     "title": "Surah Al-Mursalat (77)",
     "items": 81,
     "levels": {
      "beginner": {
       "questions": 81,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "surah-78",
     "title": "Surah An-Naba (78)",
     "items": 94,
     "levels": {
      "beginner": {
       "questions": 94,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-79",
     "title": "Surah An-Nazi'at (79)",
     "items": 161,
     "levels": {
      "beginner": {
       "questions": 119,
       "games": 12,
       "files": 2
      },
      "intermediate": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-80",
     "title": "Surah 'Abasa (80)",
     "items": 77,
     "levels": {
      "beginner": {
       "questions": 77,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-82",
     "title": "Surah Al-Infitar (82)",
     "items": 49,
     "levels": {
      "beginner": {
       "questions": 49,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-83",
     "title": "Surah Al-Mutaffifin (83)",
     "items": 165,
     "levels": {
      "beginner": {
       "questions": 121,
       "games": 13,
       "files": 2
      },
      "intermediate": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-84",
     "title": "Surah Al-Inshiqaq (84)",
     "items": 71,
     "levels": {
      "beginner": {
       "questions": 71,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-85",
     "title": "Surah Al-Buruj (85)",
     "items": 52,
     "levels": {
      "beginner": {
       "questions": 52,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-86",
     "title": "Surah At-Tariq (86)",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-87",
     "title": "Surah Al-A'la (87)",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-88",
     "title": "Surah Al-Ghashiyah (88)",
     "items": 65,
     "levels": {
      "beginner": {
       "questions": 65,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-89",
     "title": "Surah Al-Fajr (89)",
     "items": 136,
     "levels": {
      "beginner": {
       "questions": 95,
       "games": 10,
       "files": 1
      },
      "intermediate": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-90",
     "title": "Surah Al-Balad (90)",
     "items": 59,
     "levels": {
      "beginner": {
       "questions": 59,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-11",
     "title": "Short Surahs: At-Tin (95), Al-'Alaq (96), Al-Qadr (97) and more",
     "items": 46,
     "levels": {
      "intermediate": {
       "questions": 46,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-13",
     "title": "Short Surahs: Al-Fil (105), Al-Ma'un (107), Al-Kafirun (109) and more",
     "items": 69,
     "levels": {
      "intermediate": {
       "questions": 69,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-48",
     "title": "Short Surahs: Al-Ahqaf (46), Al-Fath (48)",
     "items": 74,
     "levels": {
      "intermediate": {
       "questions": 74,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-50",
     "title": "Short Surahs: Al-Hujurat (49), Ar-Rahman (55)",
     "items": 57,
     "levels": {
      "intermediate": {
       "questions": 57,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-57",
     "title": "Short Surahs: Al-Hadid (57), Al-Mujadila (58)",
     "items": 62,
     "levels": {
      "intermediate": {
       "questions": 62,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-58",
     "title": "Short Surahs: Al-Hashr (59), Al-Mumtahanah (60)",
     "items": 45,
     "levels": {
      "intermediate": {
       "questions": 45,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-59",
     "title": "Short Surahs: As-Saff (61), Al-Jumu'ah (62), Al-Munafiqun (63)",
     "items": 52,
     "levels": {
      "intermediate": {
       "questions": 52,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-60",
     "title": "Short Surahs: At-Taghabun (64), At-Talaq (65)",
     "items": 42,
     "levels": {
      "intermediate": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-61",
     "title": "Short Surahs: At-Tahrim (66), Al-Muzzammil (73)",
     "items": 48,
     "levels": {
      "intermediate": {
       "questions": 48,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-71",
     "title": "Short Surahs: Al-Mursalat (77), An-Naba (78)",
     "items": 53,
     "levels": {
      "intermediate": {
       "questions": 53,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-73",
     "title": "Short Surahs: 'Abasa (80), At-Takwir (81), Al-Infitar (82)",
     "items": 55,
     "levels": {
      "intermediate": {
       "questions": 55,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-75",
     "title": "Short Surahs: Al-Inshiqaq (84), Al-Buruj (85)",
     "items": 47,
     "levels": {
      "intermediate": {
       "questions": 47,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-76",
     "title": "Short Surahs: At-Tariq (86), Al-A'la (87), Al-Ghashiyah (88) and more",
     "items": 68,
     "levels": {
      "intermediate": {
       "questions": 68,
       "games": 9,
       "files": 1
      }
     }
    }
   ]
  },
  "tafsir": {
   "title": "Tafsir",
   "titleAr": "التفسير",
   "available": true,
   "items": 7962,
   "games": 844,
   "counts": {
    "beginner": 7962,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "mixed-1",
     "title": "Short Surahs: Al-Fatihah (1), Ash-Shams (91), Al-Layl (92) and more",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-2",
     "title": "Surah Al-Baqarah (2)",
     "items": 286,
     "levels": {
      "beginner": {
       "questions": 286,
       "games": 29,
       "files": 3
      }
     }
    },
    {
     "id": "surah-3",
     "title": "Surah Ali 'Imran (3)",
     "items": 226,
     "levels": {
      "beginner": {
       "questions": 226,
       "games": 23,
       "files": 3
      }
     }
    },
    {
     "id": "surah-4",
     "title": "Surah An-Nisa (4)",
     "items": 176,
     "levels": {
      "beginner": {
       "questions": 176,
       "games": 18,
       "files": 2
      }
     }
    },
    {
     "id": "surah-5",
     "title": "Surah Al-Ma'idah (5)",
     "items": 95,
     "levels": {
      "beginner": {
       "questions": 95,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-6",
     "title": "Surah Al-An'am (6)",
     "items": 186,
     "levels": {
      "beginner": {
       "questions": 186,
       "games": 19,
       "files": 2
      }
     }
    },
    {
     "id": "surah-7",
     "title": "Surah Al-A'raf (7)",
     "items": 248,
     "levels": {
      "beginner": {
       "questions": 248,
       "games": 25,
       "files": 3
      }
     }
    },
    {
     "id": "surah-8",
     "title": "Surah Al-Anfal (8)",
     "items": 89,
     "levels": {
      "beginner": {
       "questions": 89,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "surah-9",
     "title": "Surah At-Tawbah (9)",
     "items": 108,
     "levels": {
      "beginner": {
       "questions": 108,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "surah-10",
     "title": "Surah Yunus (10)",
     "items": 139,
     "levels": {
      "beginner": {
       "questions": 139,
       "games": 14,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-11",
     "title": "Short Surahs: Ash-Sharh (94), At-Tin (95), Al-'Alaq (96) and more",
     "items": 50,
     "levels": {
      "beginner": {
       "questions": 50,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-12",
     "title": "Short Surahs: Az-Zalzalah (99), Al-'Adiyat (100), Al-Qari'ah (101) and more",
     "items": 40,
     "levels": {
      "beginner": {
       "questions": 40,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-13",
     "title": "Short Surahs: Al-'Asr (103), Al-Humazah (104), Al-Fil (105) and more",
     "items": 43,
     "levels": {
      "beginner": {
       "questions": 43,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-11",
     "title": "Surah Hud (11)",
     "items": 163,
     "levels": {
      "beginner": {
       "questions": 163,
       "games": 17,
       "files": 2
      }
     }
    },
    {
     "id": "surah-12",
     "title": "Surah Yusuf (12)",
     "items": 154,
     "levels": {
      "beginner": {
       "questions": 154,
       "games": 16,
       "files": 2
      }
     }
    },
    {
     "id": "surah-13",
     "title": "Surah Ar-Ra'd (13)",
     "items": 43,
     "levels": {
      "beginner": {
       "questions": 43,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-14",
     "title": "Surah Ibrahim (14)",
     "items": 68,
     "levels": {
      "beginner": {
       "questions": 68,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-15",
     "title": "Surah Al-Hijr (15)",
     "items": 156,
     "levels": {
      "beginner": {
       "questions": 156,
       "games": 16,
       "files": 2
      }
     }
    },
    {
     "id": "surah-16",
     "title": "Surah An-Nahl (16)",
     "items": 188,
     "levels": {
      "beginner": {
       "questions": 188,
       "games": 19,
       "files": 2
      }
     }
    },
    {
     "id": "surah-17",
     "title": "Surah Al-Isra (17)",
     "items": 169,
     "levels": {
      "beginner": {
       "questions": 169,
       "games": 17,
       "files": 2
      }
     }
    },
    {
     "id": "surah-18",
     "title": "Surah Al-Kahf (18)",
     "items": 156,
     "levels": {
      "beginner": {
       "questions": 156,
       "games": 16,
       "files": 2
      }
     }
    },
    {
     "id": "surah-19",
     "title": "Surah Maryam (19)",
     "items": 185,
     "levels": {
      "beginner": {
       "questions": 185,
       "games": 19,
       "files": 2
      }
     }
    },
    {
     "id": "surah-20",
     "title": "Surah Taha (20)",
     "items": 214,
     "levels": {
      "beginner": {
       "questions": 214,
       "games": 22,
       "files": 3
      }
     }
    },
    {
     "id": "mixed-24",
     "title": "Short Surahs: Al-Masad (111), Al-Ikhlas (112), Al-Falaq (113) and more",
     "items": 60,
     "levels": {
      "beginner": {
       "questions": 60,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-21",
     "title": "Surah Al-Anbya (21)",
     "items": 198,
     "levels": {
      "beginner": {
       "questions": 198,
       "games": 20,
       "files": 2
      }
     }
    },
    {
     "id": "surah-22",
     "title": "Surah Al-Hajj (22)",
     "items": 102,
     "levels": {
      "beginner": {
       "questions": 102,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "surah-23",
     "title": "Surah Al-Mu'minun (23)",
     "items": 197,
     "levels": {
      "beginner": {
       "questions": 197,
       "games": 20,
       "files": 2
      }
     }
    },
    {
     "id": "surah-24",
     "title": "Surah An-Nur (24)",
     "items": 70,
     "levels": {
      "beginner": {
       "questions": 70,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-25",
     "title": "Surah Al-Furqan (25)",
     "items": 140,
     "levels": {
      "beginner": {
       "questions": 140,
       "games": 14,
       "files": 2
      }
     }
    },
    {
     "id": "surah-26",
     "title": "Surah Ash-Shu'ara (26)",
     "items": 293,
     "levels": {
      "beginner": {
       "questions": 293,
       "games": 30,
       "files": 3
      }
     }
    },
    {
     "id": "surah-27",
     "title": "Surah An-Naml (27)",
     "items": 152,
     "levels": {
      "beginner": {
       "questions": 152,
       "games": 16,
       "files": 2
      }
     }
    },
    {
     "id": "surah-28",
     "title": "Surah Al-Qasas (28)",
     "items": 107,
     "levels": {
      "beginner": {
       "questions": 107,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "surah-29",
     "title": "Surah Al-'Ankabut (29)",
     "items": 105,
     "levels": {
      "beginner": {
       "questions": 105,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "surah-30",
     "title": "Surah Ar-Rum (30)",
     "items": 85,
     "levels": {
      "beginner": {
       "questions": 85,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "surah-32",
     "title": "Surah As-Sajdah (32)",
     "items": 52,
     "levels": {
      "beginner": {
       "questions": 52,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-33",
     "title": "Surah Al-Ahzab (33)",
     "items": 93,
     "levels": {
      "beginner": {
       "questions": 93,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-34",
     "title": "Surah Saba (34)",
     "items": 73,
     "levels": {
      "beginner": {
       "questions": 73,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-35",
     "title": "Surah Fatir (35)",
     "items": 45,
     "levels": {
      "beginner": {
       "questions": 45,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-36",
     "title": "Surah Ya-Sin (36)",
     "items": 150,
     "levels": {
      "beginner": {
       "questions": 150,
       "games": 15,
       "files": 2
      }
     }
    },
    {
     "id": "surah-37",
     "title": "Surah As-Saffat (37)",
     "items": 229,
     "levels": {
      "beginner": {
       "questions": 229,
       "games": 23,
       "files": 3
      }
     }
    },
    {
     "id": "surah-38",
     "title": "Surah Sad (38)",
     "items": 142,
     "levels": {
      "beginner": {
       "questions": 142,
       "games": 15,
       "files": 2
      }
     }
    },
    {
     "id": "surah-39",
     "title": "Surah Az-Zumar (39)",
     "items": 92,
     "levels": {
      "beginner": {
       "questions": 92,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-40",
     "title": "Surah Ghafir (40)",
     "items": 122,
     "levels": {
      "beginner": {
       "questions": 122,
       "games": 13,
       "files": 2
      }
     }
    },
    {
     "id": "surah-41",
     "title": "Surah Fussilat (41)",
     "items": 71,
     "levels": {
      "beginner": {
       "questions": 71,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-42",
     "title": "Surah Ash-Shuraa (42)",
     "items": 69,
     "levels": {
      "beginner": {
       "questions": 69,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-43",
     "title": "Surah Az-Zukhruf (43)",
     "items": 165,
     "levels": {
      "beginner": {
       "questions": 165,
       "games": 17,
       "files": 2
      }
     }
    },
    {
     "id": "surah-44",
     "title": "Surah Ad-Dukhan (44)",
     "items": 96,
     "levels": {
      "beginner": {
       "questions": 96,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-45",
     "title": "Surah Al-Jathiyah (45)",
     "items": 60,
     "levels": {
      "beginner": {
       "questions": 60,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-49",
     "title": "Short Surahs: Al-Ahqaf (46), Al-Fath (48)",
     "items": 65,
     "levels": {
      "beginner": {
       "questions": 65,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-47",
     "title": "Surah Muhammad (47)",
     "items": 55,
     "levels": {
      "beginner": {
       "questions": 55,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-51",
     "title": "Short Surahs: Al-Hujurat (49), Al-Hadid (57)",
     "items": 50,
     "levels": {
      "beginner": {
       "questions": 50,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-50",
     "title": "Surah Qaf (50)",
     "items": 88,
     "levels": {
      "beginner": {
       "questions": 88,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "surah-51",
     "title": "Surah Adh-Dhariyat (51)",
     "items": 94,
     "levels": {
      "beginner": {
       "questions": 94,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-52",
     "title": "Surah At-Tur (52)",
     "items": 69,
     "levels": {
      "beginner": {
       "questions": 69,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-53",
     "title": "Surah An-Najm (53)",
     "items": 72,
     "levels": {
      "beginner": {
       "questions": 72,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "surah-54",
     "title": "Surah Al-Qamar (54)",
     "items": 91,
     "levels": {
      "beginner": {
       "questions": 91,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "surah-55",
     "title": "Surah Ar-Rahman (55)",
     "items": 59,
     "levels": {
      "beginner": {
       "questions": 59,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-56",
     "title": "Surah Al-Waqi'ah (56)",
     "items": 90,
     "levels": {
      "beginner": {
       "questions": 90,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-59",
     "title": "Short Surahs: Al-Mujadila (58), Al-Hashr (59)",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-60",
     "title": "Short Surahs: Al-Mumtahanah (60), As-Saff (61), Al-Jumu'ah (62)",
     "items": 40,
     "levels": {
      "beginner": {
       "questions": 40,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-61",
     "title": "Short Surahs: Al-Munafiqun (63), At-Taghabun (64), At-Talaq (65)",
     "items": 46,
     "levels": {
      "beginner": {
       "questions": 46,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-62",
     "title": "Short Surahs: At-Tahrim (66), Al-Muzzammil (73)",
     "items": 40,
     "levels": {
      "beginner": {
       "questions": 40,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-67",
     "title": "Surah Al-Mulk (67)",
     "items": 58,
     "levels": {
      "beginner": {
       "questions": 58,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-68",
     "title": "Surah Al-Qalam (68)",
     "items": 69,
     "levels": {
      "beginner": {
       "questions": 69,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-69",
     "title": "Surah Al-Haqqah (69)",
     "items": 63,
     "levels": {
      "beginner": {
       "questions": 63,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-70",
     "title": "Surah Al-Ma'arij (70)",
     "items": 52,
     "levels": {
      "beginner": {
       "questions": 52,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-71",
     "title": "Surah Nuh (71)",
     "items": 47,
     "levels": {
      "beginner": {
       "questions": 47,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-72",
     "title": "Surah Al-Jinn (72)",
     "items": 52,
     "levels": {
      "beginner": {
       "questions": 52,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "surah-74",
     "title": "Surah Al-Muddaththir (74)",
     "items": 40,
     "levels": {
      "beginner": {
       "questions": 40,
       "games": 4,
       "files": 1
      }
     }
    },
    {
     "id": "surah-75",
     "title": "Surah Al-Qiyamah (75)",
     "items": 47,
     "levels": {
      "beginner": {
       "questions": 47,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-76",
     "title": "Surah Al-Insan (76)",
     "items": 60,
     "levels": {
      "beginner": {
       "questions": 60,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-72",
     "title": "Short Surahs: Al-Mursalat (77), An-Naba (78)",
     "items": 68,
     "levels": {
      "beginner": {
       "questions": 68,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "surah-79",
     "title": "Surah An-Nazi'at (79)",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-74",
     "title": "Short Surahs: 'Abasa (80), At-Takwir (81)",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-75",
     "title": "Short Surahs: Al-Infitar (82), Al-Inshiqaq (84)",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "surah-83",
     "title": "Surah Al-Mutaffifin (83)",
     "items": 49,
     "levels": {
      "beginner": {
       "questions": 49,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-77",
     "title": "Short Surahs: Al-Buruj (85), At-Tariq (86), Al-A'la (87)",
     "items": 52,
     "levels": {
      "beginner": {
       "questions": 52,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-78",
     "title": "Short Surahs: Al-Ghashiyah (88), Al-Fajr (89), Al-Balad (90)",
     "items": 80,
     "levels": {
      "beginner": {
       "questions": 80,
       "games": 9,
       "files": 1
      }
     }
    }
   ]
  },
  "hadith": {
   "title": "Hadith",
   "titleAr": "الحديث",
   "available": true,
   "items": 75745,
   "games": 7835,
   "counts": {
    "beginner": 9621,
    "intermediate": 36702,
    "advanced": 29422
   },
   "sections": [
    {
     "id": "abudawud-1",
     "title": "Sunan Abi Dawud: Book of Purification (Kitab Al-Taharah)",
     "items": 259,
     "levels": {
      "beginner": {
       "questions": 138,
       "games": 14,
       "files": 2
      },
      "intermediate": {
       "questions": 121,
       "games": 13,
       "files": 2
      }
     }
    },
    {
     "id": "abudawud-2",
     "title": "Sunan Abi Dawud: Book of Prayer (Kitab Al-Salat)",
     "items": 367,
     "levels": {
      "beginner": {
       "questions": 185,
       "games": 19,
       "files": 2
      },
      "intermediate": {
       "questions": 182,
       "games": 19,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-3",
     "title": "Hadith: Sunan Abi Dawud: The Book Of The Prayer For Rain (Kitab al-Istisqa'), Sunan Abi Dawud: Prayer (Kitab Al-Salat): Detailed Rules of Law about the Prayer during Journey",
     "items": 52,
     "levels": {
      "beginner": {
       "questions": 52,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-5",
     "title": "Sunan Abi Dawud: Book of Prayer (Kitab Al-Salat): Voluntary Prayers",
     "items": 77,
     "levels": {
      "beginner": {
       "questions": 77,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-5",
     "title": "Hadith: Sunan Abi Dawud: Prayer (Kitab Al-Salat): Detailed Injunctions about Ramadan, Sunan Abi Dawud: Prayer (Kitab Al-Salat): Prostration while reciting the Qur'an, Sunan Abi Dawud: The Lost and Found Items and more",
     "items": 125,
     "levels": {
      "beginner": {
       "questions": 61,
       "games": 7,
       "files": 1
      },
      "intermediate": {
       "questions": 64,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-8",
     "title": "Sunan Abi Dawud: Book of Prayer (Kitab Al-Salat): Detailed Injunctions about Witr",
     "items": 48,
     "levels": {
      "beginner": {
       "questions": 48,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-9",
     "title": "Sunan Abi Dawud: Book of Zakat (Kitab Al-Zakat)",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-11",
     "title": "Sunan Abi Dawud: Book of The Rites of Hajj (Kitab Al-Manasik Wa'l-Hajj)",
     "items": 176,
     "levels": {
      "beginner": {
       "questions": 94,
       "games": 10,
       "files": 1
      },
      "intermediate": {
       "questions": 82,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-12",
     "title": "Sunan Abi Dawud: Book of Marriage (Kitab Al-Nikah)",
     "items": 40,
     "levels": {
      "beginner": {
       "questions": 40,
       "games": 4,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-14",
     "title": "Sunan Abi Dawud: Book of Fasting (Kitab Al-Siyam)",
     "items": 131,
     "levels": {
      "beginner": {
       "questions": 83,
       "games": 9,
       "files": 1
      },
      "intermediate": {
       "questions": 48,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-15",
     "title": "Sunan Abi Dawud: Book of Jihad (Kitab Al-Jihad)",
     "items": 190,
     "levels": {
      "beginner": {
       "questions": 118,
       "games": 12,
       "files": 2
      },
      "intermediate": {
       "questions": 72,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-16",
     "title": "Sunan Abi Dawud: Book of Sacrifice (Kitab Al-Dahaya)",
     "items": 40,
     "levels": {
      "beginner": {
       "questions": 40,
       "games": 4,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-13",
     "title": "Hadith: Sunan Abi Dawud: Game (Kitab Al-Said), Sunan Abi Dawud: Wills (Kitab Al-Wasaya), Sunan Abi Dawud: Shares of Inheritance (Kitab Al-Fara'id)",
     "items": 104,
     "levels": {
      "beginner": {
       "questions": 61,
       "games": 7,
       "files": 1
      },
      "intermediate": {
       "questions": 43,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-20",
     "title": "Sunan Abi Dawud: Book of Tribute, Spoils, and Rulership (Kitab Al-Kharaj, Wal-Fai' Wal-Imarah)",
     "items": 64,
     "levels": {
      "beginner": {
       "questions": 64,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-21",
     "title": "Sunan Abi Dawud: Book of Funerals (Kitab Al-Jana'iz)",
     "items": 154,
     "levels": {
      "beginner": {
       "questions": 103,
       "games": 11,
       "files": 2
      },
      "intermediate": {
       "questions": 51,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-22",
     "title": "Sunan Abi Dawud: Book of Oaths and Vows (Kitab Al-Aiman Wa Al-Nudhur)",
     "items": 54,
     "levels": {
      "beginner": {
       "questions": 54,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-23",
     "title": "Sunan Abi Dawud: Book of Commercial Transactions (Kitab Al-Buyu)",
     "items": 52,
     "levels": {
      "beginner": {
       "questions": 52,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-24",
     "title": "Sunan Abi Dawud: Book of Wages (Kitab Al-Ijarah)",
     "items": 106,
     "levels": {
      "beginner": {
       "questions": 106,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-19",
     "title": "Hadith: Sunan Abi Dawud: The Office of the Judge (Kitab Al-Aqdiyah), Sunan Abi Dawud: Knowledge (Kitab Al-Ilm), Sunan Abi Dawud: Drinks (Kitab Al-Ashribah)",
     "items": 105,
     "levels": {
      "beginner": {
       "questions": 52,
       "games": 7,
       "files": 1
      },
      "intermediate": {
       "questions": 53,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-28",
     "title": "Sunan Abi Dawud: Book of Foods (Kitab Al-At'imah)",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-21",
     "title": "Hadith: Sunan Abi Dawud: Medicine (Kitab Al-Tibb), Sunan Abi Dawud: Divination and Omens (Kitab Al-Kahanah Wa Al-Tatayyur), Sunan Abi Dawud: The Manumission of Slaves",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-22",
     "title": "Hadith: Sunan Abi Dawud: Dialects and Readings of the Qur'an (Kitab Al-Huruf Wa Al-Qira'at), Sunan Abi Dawud: Hot Baths (Kitab Al-Hammam), Sunan Abi Dawud: Combing the Hair (Kitab Al-Tarajjul)",
     "items": 62,
     "levels": {
      "beginner": {
       "questions": 62,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-34",
     "title": "Sunan Abi Dawud: Book of Clothing (Kitab Al-Libas)",
     "items": 121,
     "levels": {
      "beginner": {
       "questions": 80,
       "games": 8,
       "files": 1
      },
      "intermediate": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-24",
     "title": "Hadith: Sunan Abi Dawud: Signet-Rings (Kitab Al-Khatam), Sunan Abi Dawud: Trials and Fierce Battles (Kitab Al-Fitan Wa Al-Malahim), Sunan Abi Dawud: The Promised Deliverer (Kitab Al-Mahdi) and more",
     "items": 104,
     "levels": {
      "beginner": {
       "questions": 54,
       "games": 7,
       "files": 1
      },
      "intermediate": {
       "questions": 50,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-40",
     "title": "Sunan Abi Dawud: Book of Prescribed Punishments (Kitab Al-Hudud)",
     "items": 46,
     "levels": {
      "beginner": {
       "questions": 46,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-41",
     "title": "Sunan Abi Dawud: Book of Types of Blood-Wit (Kitab Al-Diyat)",
     "items": 59,
     "levels": {
      "beginner": {
       "questions": 59,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-27",
     "title": "Hadith: Sunan Abi Dawud: Model Behavior of the Prophet (Kitab Al-Sunnah), Intentions, Faith and brotherhood and more",
     "items": 82,
     "levels": {
      "beginner": {
       "questions": 40,
       "games": 13,
       "files": 2
      },
      "intermediate": {
       "questions": 42,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-43",
     "title": "Sunan Abi Dawud: Book of General Behavior (Kitab Al-Adab)",
     "items": 317,
     "levels": {
      "beginner": {
       "questions": 180,
       "games": 18,
       "files": 2
      },
      "intermediate": {
       "questions": 137,
       "games": 14,
       "files": 2
      }
     }
    },
    {
     "id": "bukhari-2",
     "title": "Sahih al-Bukhari: Book of Belief",
     "items": 48,
     "levels": {
      "beginner": {
       "questions": 48,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-3",
     "title": "Sahih al-Bukhari: Book of Knowledge",
     "items": 66,
     "levels": {
      "beginner": {
       "questions": 66,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-4",
     "title": "Sahih al-Bukhari: Book of Ablutions (Wudu')",
     "items": 97,
     "levels": {
      "beginner": {
       "questions": 97,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-5",
     "title": "Sahih al-Bukhari: Book of Bathing (Ghusl)",
     "items": 41,
     "levels": {
      "beginner": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-33",
     "title": "Hadith: Sahih al-Bukhari: Menstrual Periods, Sahih al-Bukhari: Rubbing hands and feet with dust (Tayammum)",
     "items": 89,
     "levels": {
      "beginner": {
       "questions": 46,
       "games": 6,
       "files": 1
      },
      "intermediate": {
       "questions": 43,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-8",
     "title": "Sahih al-Bukhari: Book of Prayers (Salat)",
     "items": 136,
     "levels": {
      "beginner": {
       "questions": 136,
       "games": 14,
       "files": 2
      }
     }
    },
    {
     "id": "bukhari-9",
     "title": "Sahih al-Bukhari: Book of Times of the Prayers",
     "items": 67,
     "levels": {
      "beginner": {
       "questions": 67,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-10",
     "title": "Sahih al-Bukhari: Book of Call to Prayers (Adhaan)",
     "items": 283,
     "levels": {
      "beginner": {
       "questions": 242,
       "games": 25,
       "files": 3
      },
      "intermediate": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-11",
     "title": "Sahih al-Bukhari: Book of Friday Prayer",
     "items": 62,
     "levels": {
      "beginner": {
       "questions": 62,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-38",
     "title": "Hadith: Sahih al-Bukhari: Fear Prayer, Sahih al-Bukhari: The Two Festivals (Eids), Sahih al-Bukhari: Witr Prayer",
     "items": 96,
     "levels": {
      "beginner": {
       "questions": 52,
       "games": 7,
       "files": 1
      },
      "intermediate": {
       "questions": 44,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-39",
     "title": "Hadith: Sahih al-Bukhari: Invoking Allah for Rain (Istisqaa), Sahih al-Bukhari: Eclipses",
     "items": 94,
     "levels": {
      "beginner": {
       "questions": 50,
       "games": 5,
       "files": 1
      },
      "intermediate": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-40",
     "title": "Hadith: Sahih al-Bukhari: Prostration During Recital of Qur'an, Sahih al-Bukhari: Shortening the Prayers (At-Taqseer)",
     "items": 93,
     "levels": {
      "beginner": {
       "questions": 50,
       "games": 6,
       "files": 1
      },
      "intermediate": {
       "questions": 43,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-19",
     "title": "Sahih al-Bukhari: Book of Prayer at Night (Tahajjud)",
     "items": 58,
     "levels": {
      "beginner": {
       "questions": 58,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-42",
     "title": "Hadith: Sahih al-Bukhari: Virtues of Prayer at Masjid Makkah and Madinah, Sahih al-Bukhari: Actions while Praying, Sahih al-Bukhari: Forgetfulness in Prayer",
     "items": 88,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 6,
       "files": 1
      },
      "intermediate": {
       "questions": 44,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-23",
     "title": "Sahih al-Bukhari: Book of Funerals (Al-Janaa'iz)",
     "items": 125,
     "levels": {
      "beginner": {
       "questions": 125,
       "games": 13,
       "files": 2
      }
     }
    },
    {
     "id": "bukhari-24",
     "title": "Sahih al-Bukhari: Book of Obligatory Charity Tax (Zakat)",
     "items": 103,
     "levels": {
      "beginner": {
       "questions": 103,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "bukhari-25",
     "title": "Sahih al-Bukhari: Book of Hajj (Pilgrimage)",
     "items": 220,
     "levels": {
      "beginner": {
       "questions": 220,
       "games": 22,
       "files": 3
      }
     }
    },
    {
     "id": "mixed-46",
     "title": "Hadith: Sahih al-Bukhari: `Umrah (Minor pilgrimage), Sahih al-Bukhari: Pilgrims Prevented from Completing the Pilgrimage, Sahih al-Bukhari: Virtues of Madinah",
     "items": 63,
     "levels": {
      "beginner": {
       "questions": 63,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-28",
     "title": "Sahih al-Bukhari: Book of Penalty of Hunting while on Pilgrimage",
     "items": 40,
     "levels": {
      "beginner": {
       "questions": 40,
       "games": 4,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-30",
     "title": "Sahih al-Bukhari: Book of Fasting",
     "items": 102,
     "levels": {
      "beginner": {
       "questions": 102,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-49",
     "title": "Hadith: Sahih al-Bukhari: Praying at Night in Ramadaan (Taraweeh), Sahih al-Bukhari: Virtues of the Night of Qadr, Sahih al-Bukhari: Retiring to a Mosque for Remembrance of Allah (I'tikaf) and more",
     "items": 93,
     "levels": {
      "beginner": {
       "questions": 46,
       "games": 6,
       "files": 1
      },
      "intermediate": {
       "questions": 47,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-34",
     "title": "Sahih al-Bukhari: Book of Sales and Trade",
     "items": 164,
     "levels": {
      "beginner": {
       "questions": 164,
       "games": 17,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-51",
     "title": "Hadith: Sahih al-Bukhari: Shuf'a, Sahih al-Bukhari: Hiring, Sahih al-Bukhari: Transferance of a Debt from One Person to Another (Al-Hawaala) and more",
     "items": 91,
     "levels": {
      "beginner": {
       "questions": 50,
       "games": 8,
       "files": 1
      },
      "intermediate": {
       "questions": 41,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-52",
     "title": "Hadith: Sahih al-Bukhari: Agriculture, Sahih al-Bukhari: Distribution of Water",
     "items": 102,
     "levels": {
      "beginner": {
       "questions": 52,
       "games": 6,
       "files": 1
      },
      "intermediate": {
       "questions": 50,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-53",
     "title": "Hadith: Sahih al-Bukhari: Loans, Payment of Loans, Freezing of Property, Bankruptcy, Sahih al-Bukhari: Khusoomaat, Sahih al-Bukhari: Lost Things Picked up by Someone (Luqatah)",
     "items": 93,
     "levels": {
      "beginner": {
       "questions": 52,
       "games": 7,
       "files": 1
      },
      "intermediate": {
       "questions": 41,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-46",
     "title": "Sahih al-Bukhari: Book of Oppressions",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-55",
     "title": "Hadith: Sahih al-Bukhari: Partnership, Sahih al-Bukhari: Mortgaging, Sahih al-Bukhari: Manumission of Slaves",
     "items": 108,
     "levels": {
      "beginner": {
       "questions": 63,
       "games": 7,
       "files": 1
      },
      "intermediate": {
       "questions": 45,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-56",
     "title": "Hadith: Sahih al-Bukhari: Makaatib, Sahih al-Bukhari: Peacemaking, Sahih al-Bukhari: Conditions",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-51",
     "title": "Sahih al-Bukhari: Book of Gifts",
     "items": 59,
     "levels": {
      "beginner": {
       "questions": 59,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-52",
     "title": "Sahih al-Bukhari: Book of Witnesses",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-55",
     "title": "Sahih al-Bukhari: Book of Wills and Testaments (Wasaayaa)",
     "items": 40,
     "levels": {
      "beginner": {
       "questions": 40,
       "games": 4,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-56",
     "title": "Sahih al-Bukhari: Book of Fighting for the Cause of Allah (Jihaad)",
     "items": 266,
     "levels": {
      "beginner": {
       "questions": 266,
       "games": 27,
       "files": 3
      }
     }
    },
    {
     "id": "bukhari-57",
     "title": "Sahih al-Bukhari: Book of One-fifth of Booty to the Cause of Allah (Khumus)",
     "items": 54,
     "levels": {
      "beginner": {
       "questions": 54,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-62",
     "title": "Hadith: Sahih al-Bukhari: Jizyah and Mawaada'ah, Sahih al-Bukhari: Supporting the Family",
     "items": 45,
     "levels": {
      "beginner": {
       "questions": 45,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-59",
     "title": "Sahih al-Bukhari: Book of Beginning of Creation",
     "items": 124,
     "levels": {
      "beginner": {
       "questions": 124,
       "games": 13,
       "files": 2
      }
     }
    },
    {
     "id": "bukhari-60",
     "title": "Sahih al-Bukhari: Book of Prophets",
     "items": 135,
     "levels": {
      "beginner": {
       "questions": 135,
       "games": 14,
       "files": 2
      }
     }
    },
    {
     "id": "bukhari-61",
     "title": "Sahih al-Bukhari: Book of Virtues and Merits of the Prophet (pbuh) and his Companions",
     "items": 132,
     "levels": {
      "beginner": {
       "questions": 132,
       "games": 14,
       "files": 2
      }
     }
    },
    {
     "id": "bukhari-62",
     "title": "Sahih al-Bukhari: Book of Companions of the Prophet",
     "items": 100,
     "levels": {
      "beginner": {
       "questions": 100,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-63",
     "title": "Sahih al-Bukhari: Book of Merits of the Helpers in Madinah (Ansaar)",
     "items": 150,
     "levels": {
      "beginner": {
       "questions": 150,
       "games": 15,
       "files": 2
      }
     }
    },
    {
     "id": "bukhari-64",
     "title": "Sahih al-Bukhari: Book of Military Expeditions led by the Prophet (pbuh) (Al-Maghaazi)",
     "items": 459,
     "levels": {
      "beginner": {
       "questions": 398,
       "games": 40,
       "files": 4
      },
      "intermediate": {
       "questions": 61,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-65",
     "title": "Sahih al-Bukhari: Book of Prophetic Commentary on the Qur'an (Tafseer of the Prophet (pbuh))",
     "items": 516,
     "levels": {
      "beginner": {
       "questions": 455,
       "games": 46,
       "files": 5
      },
      "intermediate": {
       "questions": 61,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-66",
     "title": "Sahih al-Bukhari: Book of Virtues of the Qur'an",
     "items": 81,
     "levels": {
      "beginner": {
       "questions": 81,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-67",
     "title": "Sahih al-Bukhari: Book of Wedlock, Marriage (Nikaah)",
     "items": 158,
     "levels": {
      "beginner": {
       "questions": 158,
       "games": 16,
       "files": 2
      }
     }
    },
    {
     "id": "bukhari-68",
     "title": "Sahih al-Bukhari: Book of Divorce",
     "items": 78,
     "levels": {
      "beginner": {
       "questions": 78,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-70",
     "title": "Sahih al-Bukhari: Book of Food, Meals",
     "items": 88,
     "levels": {
      "beginner": {
       "questions": 88,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-74",
     "title": "Hadith: Sahih al-Bukhari: Sacrifice on Occasion of Birth (`Aqiqa), Sahih al-Bukhari: Al-Adha Festival Sacrifice (Adaahi), Sahih al-Bukhari: Patients",
     "items": 66,
     "levels": {
      "beginner": {
       "questions": 66,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-72",
     "title": "Sahih al-Bukhari: Book of Hunting, Slaughtering",
     "items": 60,
     "levels": {
      "beginner": {
       "questions": 60,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-74",
     "title": "Sahih al-Bukhari: Book of Drinks",
     "items": 61,
     "levels": {
      "beginner": {
       "questions": 61,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-76",
     "title": "Sahih al-Bukhari: Book of Medicine",
     "items": 79,
     "levels": {
      "beginner": {
       "questions": 79,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-77",
     "title": "Sahih al-Bukhari: Book of Dress",
     "items": 166,
     "levels": {
      "beginner": {
       "questions": 166,
       "games": 17,
       "files": 2
      }
     }
    },
    {
     "id": "bukhari-78",
     "title": "Sahih al-Bukhari: Book of Good Manners and Form (Al-Adab)",
     "items": 229,
     "levels": {
      "beginner": {
       "questions": 229,
       "games": 23,
       "files": 3
      }
     }
    },
    {
     "id": "bukhari-79",
     "title": "Sahih al-Bukhari: Book of Asking Permission",
     "items": 67,
     "levels": {
      "beginner": {
       "questions": 67,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-80",
     "title": "Sahih al-Bukhari: Book of Invocations",
     "items": 97,
     "levels": {
      "beginner": {
       "questions": 97,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-81",
     "title": "Sahih al-Bukhari: Book of To make the Heart Tender (Ar-Riqaq)",
     "items": 165,
     "levels": {
      "beginner": {
       "questions": 165,
       "games": 17,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-83",
     "title": "Hadith: Sahih al-Bukhari: Divine Will (Al-Qadar), Sahih al-Bukhari: Expiation for Unfulfilled Oaths, Sahih al-Bukhari: Laws of Inheritance (Al-Faraa'id)",
     "items": 136,
     "levels": {
      "beginner": {
       "questions": 76,
       "games": 9,
       "files": 1
      },
      "intermediate": {
       "questions": 60,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-83",
     "title": "Sahih al-Bukhari: Book of Oaths and Vows",
     "items": 72,
     "levels": {
      "beginner": {
       "questions": 72,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-86",
     "title": "Sahih al-Bukhari: Book of Limits and Punishments set by Allah (Hudood)",
     "items": 68,
     "levels": {
      "beginner": {
       "questions": 68,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-87",
     "title": "Sahih al-Bukhari: Book of Blood Money (Ad-Diyat)",
     "items": 48,
     "levels": {
      "beginner": {
       "questions": 48,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-87",
     "title": "Hadith: Sahih al-Bukhari: Apostates, Sahih al-Bukhari: (Statements made under) Coercion, Sahih al-Bukhari: Tricks",
     "items": 94,
     "levels": {
      "beginner": {
       "questions": 54,
       "games": 7,
       "files": 1
      },
      "intermediate": {
       "questions": 40,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-91",
     "title": "Sahih al-Bukhari: Book of Interpretation of Dreams",
     "items": 51,
     "levels": {
      "beginner": {
       "questions": 51,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-92",
     "title": "Sahih al-Bukhari: Book of Afflictions and the End of the World",
     "items": 66,
     "levels": {
      "beginner": {
       "questions": 66,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-93",
     "title": "Sahih al-Bukhari: Book of Judgments (Ahkaam)",
     "items": 73,
     "levels": {
      "beginner": {
       "questions": 73,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-91",
     "title": "Hadith: Sahih al-Bukhari: Wishes, Sahih al-Bukhari: Accepting Information Given by a Truthful Person, Sahih Muslim: The Zakat and more",
     "items": 40,
     "levels": {
      "beginner": {
       "questions": 40,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-96",
     "title": "Sahih al-Bukhari: Book of Holding Fast to the Qur'an and Sunnah",
     "items": 85,
     "levels": {
      "beginner": {
       "questions": 85,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-97",
     "title": "Sahih al-Bukhari: Book of Oneness, Uniqueness of Allah (Tawheed)",
     "items": 173,
     "levels": {
      "beginner": {
       "questions": 173,
       "games": 18,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-94",
     "title": "Hadith: Sunan an-Nasa'i: The Fasting, Sunan an-Nasa'i: The Jihad, Jami' at-Tirmidhi: The Chapters On Judgements From The Messenger of Allah and more",
     "items": 47,
     "levels": {
      "beginner": {
       "questions": 47,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "tirmidhi-14",
     "title": "Jami' at-Tirmidhi: Book of The Book on Business",
     "items": 52,
     "levels": {
      "beginner": {
       "questions": 52,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-96",
     "title": "Hadith: Jami' at-Tirmidhi: The Book on Legal Punishments (Al-Hudud), Jami' at-Tirmidhi: The Book on Hunting",
     "items": 87,
     "levels": {
      "beginner": {
       "questions": 45,
       "games": 5,
       "files": 1
      },
      "intermediate": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-97",
     "title": "Hadith: Jami' at-Tirmidhi: The Book on Sacrifices, Jami' at-Tirmidhi: The Book on Vows and Oaths, Jami' at-Tirmidhi: The Book on Virtues of Jihad",
     "items": 119,
     "levels": {
      "beginner": {
       "questions": 75,
       "games": 8,
       "files": 1
      },
      "intermediate": {
       "questions": 44,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "tirmidhi-21",
     "title": "Jami' at-Tirmidhi: Book of The Book on Military Expeditions",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-99",
     "title": "Hadith: Jami' at-Tirmidhi: The Book on Jihad, Jami' at-Tirmidhi: The Book on Clothing",
     "items": 66,
     "levels": {
      "beginner": {
       "questions": 66,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-100",
     "title": "Hadith: Jami' at-Tirmidhi: The Book on Food, Jami' at-Tirmidhi: The Book on Drinks",
     "items": 109,
     "levels": {
      "beginner": {
       "questions": 60,
       "games": 7,
       "files": 1
      },
      "intermediate": {
       "questions": 49,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-101",
     "title": "Hadith: Jami' at-Tirmidhi: The Book on the Description of Hellfire, Jami' at-Tirmidhi: The Book on Faith, Jami' at-Tirmidhi: Chapters on Knowledge",
     "items": 103,
     "levels": {
      "beginner": {
       "questions": 61,
       "games": 8,
       "files": 1
      },
      "intermediate": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-102",
     "title": "Hadith: Jami' at-Tirmidhi: Chapters on Seeking Permission, Jami' at-Tirmidhi: Chapters on Parables",
     "items": 45,
     "levels": {
      "beginner": {
       "questions": 45,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "tirmidhi-43",
     "title": "Jami' at-Tirmidhi: Book of Chapters on Manners",
     "items": 102,
     "levels": {
      "beginner": {
       "questions": 102,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-104",
     "title": "Hadith: Jami' at-Tirmidhi: Chapters on The Virtues of the Qur'an, Jami' at-Tirmidhi: Chapters on Recitation",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "tirmidhi-47",
     "title": "Jami' at-Tirmidhi: Book of Chapters on Tafsir",
     "items": 302,
     "levels": {
      "beginner": {
       "questions": 245,
       "games": 25,
       "files": 3
      },
      "intermediate": {
       "questions": 57,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "tirmidhi-49",
     "title": "Jami' at-Tirmidhi: Book of Chapters on Virtues",
     "items": 275,
     "levels": {
      "beginner": {
       "questions": 230,
       "games": 23,
       "files": 3
      },
      "intermediate": {
       "questions": 45,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-which-book",
     "title": "Which book of Sunan Abi Dawud?",
     "items": 4177,
     "levels": {
      "intermediate": {
       "questions": 4177,
       "games": 418,
       "files": 42
      }
     }
    },
    {
     "id": "mixed-4",
     "title": "Hadith: Sunan Abi Dawud: The Book Of The Prayer For Rain (Kitab al-Istisqa'), Sunan Abi Dawud: Prayer (Kitab Al-Salat): Detailed Rules of Law about the Prayer during Journey, Sunan Abi Dawud: Prayer (Kitab Al-Salat): Voluntary Prayers",
     "items": 63,
     "levels": {
      "intermediate": {
       "questions": 63,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-6",
     "title": "Hadith: Sunan Abi Dawud: The Lost and Found Items, Sunan Abi Dawud: Marriage (Kitab Al-Nikah), Sunan Abi Dawud: Sacrifice (Kitab Al-Dahaya)",
     "items": 49,
     "levels": {
      "intermediate": {
       "questions": 49,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-13",
     "title": "Sunan Abi Dawud: Book of Divorce (Kitab Al-Talaq)",
     "items": 45,
     "levels": {
      "intermediate": {
       "questions": 45,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-11",
     "title": "Hadith: Sunan Abi Dawud: Game (Kitab Al-Said), Sunan Abi Dawud: Wills (Kitab Al-Wasaya), Sunan Abi Dawud: Shares of Inheritance (Kitab Al-Fara'id) and more",
     "items": 44,
     "levels": {
      "intermediate": {
       "questions": 44,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-14",
     "title": "Hadith: Sunan Abi Dawud: Wages (Kitab Al-Ijarah), Sunan Abi Dawud: The Office of the Judge (Kitab Al-Aqdiyah)",
     "items": 46,
     "levels": {
      "intermediate": {
       "questions": 46,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-15",
     "title": "Hadith: Sunan Abi Dawud: Knowledge (Kitab Al-Ilm), Sunan Abi Dawud: Drinks (Kitab Al-Ashribah), Sunan Abi Dawud: Foods (Kitab Al-At'imah)",
     "items": 45,
     "levels": {
      "intermediate": {
       "questions": 45,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-16",
     "title": "Hadith: Sunan Abi Dawud: Medicine (Kitab Al-Tibb), Sunan Abi Dawud: Divination and Omens (Kitab Al-Kahanah Wa Al-Tatayyur), Sunan Abi Dawud: The Manumission of Slaves and more",
     "items": 41,
     "levels": {
      "intermediate": {
       "questions": 41,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-17",
     "title": "Hadith: Sunan Abi Dawud: Hot Baths (Kitab Al-Hammam), Sunan Abi Dawud: Combing the Hair (Kitab Al-Tarajjul), Sunan Abi Dawud: Signet-Rings (Kitab Al-Khatam) and more",
     "items": 40,
     "levels": {
      "intermediate": {
       "questions": 40,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-20",
     "title": "Hadith: Sunan Abi Dawud: Types of Blood-Wit (Kitab Al-Diyat), Sahih al-Bukhari: Revelation, Sahih al-Bukhari: Belief and more",
     "items": 56,
     "levels": {
      "intermediate": {
       "questions": 56,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "abudawud-42",
     "title": "Sunan Abi Dawud: Book of Model Behavior of the Prophet (Kitab Al-Sunnah)",
     "items": 45,
     "levels": {
      "intermediate": {
       "questions": 45,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "bukhari-which-book",
     "title": "Which book of Sahih al-Bukhari?",
     "items": 6965,
     "levels": {
      "intermediate": {
       "questions": 6965,
       "games": 697,
       "files": 70
      }
     }
    },
    {
     "id": "mixed-25",
     "title": "Hadith: Sahih al-Bukhari: Times of the Prayers, Sahih al-Bukhari: Friday Prayer, Sahih al-Bukhari: The Two Festivals (Eids) and more",
     "items": 45,
     "levels": {
      "intermediate": {
       "questions": 45,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-28",
     "title": "Hadith: Sahih al-Bukhari: Hajj (Pilgrimage), Sahih al-Bukhari: `Umrah (Minor pilgrimage), Sahih al-Bukhari: Penalty of Hunting while on Pilgrimage and more",
     "items": 49,
     "levels": {
      "intermediate": {
       "questions": 49,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-29",
     "title": "Hadith: Sahih al-Bukhari: Retiring to a Mosque for Remembrance of Allah (I'tikaf), Sahih al-Bukhari: Sales and Trade, Sahih al-Bukhari: Sales in which a Price is paid for Goods to be Delivered Later (As-Salam) and more",
     "items": 40,
     "levels": {
      "intermediate": {
       "questions": 40,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-30",
     "title": "Hadith: Sahih al-Bukhari: Representation, Authorization, Business by Proxy, Sahih al-Bukhari: Agriculture, Sahih al-Bukhari: Distribution of Water and more",
     "items": 47,
     "levels": {
      "intermediate": {
       "questions": 47,
       "games": 13,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-31",
     "title": "Hadith: Sahih al-Bukhari: Witnesses, Sahih al-Bukhari: Peacemaking, Sahih al-Bukhari: Wills and Testaments (Wasaayaa) and more",
     "items": 48,
     "levels": {
      "intermediate": {
       "questions": 48,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-32",
     "title": "Hadith: Sahih al-Bukhari: One-fifth of Booty to the Cause of Allah (Khumus), Sahih al-Bukhari: Jizyah and Mawaada'ah, Sahih al-Bukhari: Beginning of Creation and more",
     "items": 49,
     "levels": {
      "intermediate": {
       "questions": 49,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-34",
     "title": "Hadith: Sahih al-Bukhari: Merits of the Helpers in Madinah (Ansaar), Sahih al-Bukhari: Virtues of the Qur'an",
     "items": 47,
     "levels": {
      "intermediate": {
       "questions": 47,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-37",
     "title": "Hadith: Sahih al-Bukhari: Wedlock, Marriage (Nikaah), Sahih al-Bukhari: Divorce, Sahih al-Bukhari: Supporting the Family and more",
     "items": 56,
     "levels": {
      "intermediate": {
       "questions": 56,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-41",
     "title": "Hadith: Sahih al-Bukhari: Invocations, Sahih al-Bukhari: To make the Heart Tender (Ar-Riqaq), Sahih al-Bukhari: Divine Will (Al-Qadar) and more",
     "items": 40,
     "levels": {
      "intermediate": {
       "questions": 40,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-43",
     "title": "Hadith: Sahih al-Bukhari: Judgments (Ahkaam), Sahih al-Bukhari: Wishes, Sahih al-Bukhari: Accepting Information Given by a Truthful Person and more",
     "items": 47,
     "levels": {
      "intermediate": {
       "questions": 47,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "ibnmajah-which-book",
     "title": "Which book of Sunan Ibn Majah?",
     "items": 3408,
     "levels": {
      "intermediate": {
       "questions": 3408,
       "games": 341,
       "files": 35
      }
     }
    },
    {
     "id": "ibnmajah-0",
     "title": "Sunan Ibn Majah: Book of The Book of the Sunnah",
     "items": 47,
     "levels": {
      "intermediate": {
       "questions": 47,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "ibnmajah-1",
     "title": "Sunan Ibn Majah: Book of The Book of Purification and its Sunnah",
     "items": 145,
     "levels": {
      "intermediate": {
       "questions": 145,
       "games": 15,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-47",
     "title": "Hadith: Sunan Ibn Majah: The the Adhan and the Sunnah Regarding It, Sunan Ibn Majah: The Book On The Mosques And The Congregations, Sunan Ibn Majah: Chapters Regarding Funerals",
     "items": 42,
     "levels": {
      "intermediate": {
       "questions": 42,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "ibnmajah-5",
     "title": "Sunan Ibn Majah: Book of Establishing the Prayer and the Sunnah Regarding Them",
     "items": 67,
     "levels": {
      "intermediate": {
       "questions": 67,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "ibnmajah-9",
     "title": "Sunan Ibn Majah: Book of The Chapters on Marriage",
     "items": 60,
     "levels": {
      "intermediate": {
       "questions": 60,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-54",
     "title": "Hadith: Sunan Ibn Majah: Chapters on Medicine, Sunan Ibn Majah: Chapters on Dress, Sunan Ibn Majah: Etiquette and more",
     "items": 41,
     "levels": {
      "intermediate": {
       "questions": 41,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-which-book",
     "title": "Which book of Sahih Muslim?",
     "items": 7087,
     "levels": {
      "intermediate": {
       "questions": 7087,
       "games": 709,
       "files": 71
      }
     }
    },
    {
     "id": "muslim-1",
     "title": "Sahih Muslim: Book of The Book of Faith",
     "items": 114,
     "levels": {
      "intermediate": {
       "questions": 114,
       "games": 12,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-58",
     "title": "Hadith: Sahih Muslim: The Purification, Sahih Muslim: The Prayer - Friday",
     "items": 70,
     "levels": {
      "intermediate": {
       "questions": 70,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-3",
     "title": "Sahih Muslim: Book of The Book of Menstruation",
     "items": 43,
     "levels": {
      "intermediate": {
       "questions": 43,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-4",
     "title": "Sahih Muslim: Book of The Book of Prayers",
     "items": 85,
     "levels": {
      "intermediate": {
       "questions": 85,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-5",
     "title": "Sahih Muslim: Book of The Book of Mosques and Places of Prayer",
     "items": 118,
     "levels": {
      "intermediate": {
       "questions": 118,
       "games": 12,
       "files": 2
      }
     }
    },
    {
     "id": "muslim-6",
     "title": "Sahih Muslim: Book of The Book of Prayer - Travellers",
     "items": 96,
     "levels": {
      "intermediate": {
       "questions": 96,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-63",
     "title": "Hadith: Sahih Muslim: The Prayer - Two Eids, Sahih Muslim: The Prayer - Rain, Sahih Muslim: Introduction and more",
     "items": 71,
     "levels": {
      "intermediate": {
       "questions": 71,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-12",
     "title": "Sahih Muslim: Book of The Book of Zakat",
     "items": 52,
     "levels": {
      "intermediate": {
       "questions": 52,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-13",
     "title": "Sahih Muslim: Book of The Book of Fasting",
     "items": 61,
     "levels": {
      "intermediate": {
       "questions": 61,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-66",
     "title": "Hadith: Sahih Muslim: The I'tikaf, Sahih Muslim: The Marriage, Sahih Muslim: The Suckling",
     "items": 51,
     "levels": {
      "intermediate": {
       "questions": 51,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-15",
     "title": "Sahih Muslim: Book of The Book of Pilgrimage",
     "items": 99,
     "levels": {
      "intermediate": {
       "questions": 99,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-68",
     "title": "Hadith: Sahih Muslim: The Divorce, Sahih Muslim: The Invoking Curses, Sahih Muslim: The Emancipating Slaves and more",
     "items": 67,
     "levels": {
      "intermediate": {
       "questions": 67,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-69",
     "title": "Hadith: Sahih Muslim: The Musaqah, Sahih Muslim: The the Rules of Inheritance, Sahih Muslim: The Gifts",
     "items": 49,
     "levels": {
      "intermediate": {
       "questions": 49,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-70",
     "title": "Hadith: Sahih Muslim: The Wills, Sahih Muslim: The Vows, Sahih Muslim: The Oaths",
     "items": 41,
     "levels": {
      "intermediate": {
       "questions": 41,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-71",
     "title": "Hadith: Sahih Muslim: The Oaths, Muharibin, Qasas (Retaliation), and Diyat (Blood Money), Sahih Muslim: The Legal Punishments, Sahih Muslim: The Judicial Decisions",
     "items": 48,
     "levels": {
      "intermediate": {
       "questions": 48,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-72",
     "title": "Hadith: Sahih Muslim: The Lost Property, Sahih Muslim: The Hunting, Slaughter, and what may be Eaten, Sahih Muslim: The Sacrifices",
     "items": 49,
     "levels": {
      "intermediate": {
       "questions": 49,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-32",
     "title": "Sahih Muslim: Book of The Book of Jihad and Expeditions",
     "items": 52,
     "levels": {
      "intermediate": {
       "questions": 52,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-33",
     "title": "Sahih Muslim: Book of The Book on Government",
     "items": 93,
     "levels": {
      "intermediate": {
       "questions": 93,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-36",
     "title": "Sahih Muslim: Book of The Book of Drinks",
     "items": 74,
     "levels": {
      "intermediate": {
       "questions": 74,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-37",
     "title": "Sahih Muslim: Book of The Book of Clothes and Adornment",
     "items": 71,
     "levels": {
      "intermediate": {
       "questions": 71,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-77",
     "title": "Hadith: Sahih Muslim: The Manners and Etiquette, Sahih Muslim: The Book Concerning the Use of Correct Words, Sahih Muslim: The Poetry and more",
     "items": 50,
     "levels": {
      "intermediate": {
       "questions": 50,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-39",
     "title": "Sahih Muslim: Book of The Book of Greetings",
     "items": 65,
     "levels": {
      "intermediate": {
       "questions": 65,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-43",
     "title": "Sahih Muslim: Book of The Book of Virtues",
     "items": 64,
     "levels": {
      "intermediate": {
       "questions": 64,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-44",
     "title": "Sahih Muslim: Book of The Book of the Merits of the Companions",
     "items": 96,
     "levels": {
      "intermediate": {
       "questions": 96,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "muslim-45",
     "title": "Sahih Muslim: Book of The Book of Virtue, Enjoining Good Manners, and Joining of the Ties of Kinship",
     "items": 45,
     "levels": {
      "intermediate": {
       "questions": 45,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-82",
     "title": "Hadith: Sahih Muslim: The Knowledge, Sahih Muslim: The Book Pertaining to the Remembrance of Allah, Supplication, Repentance and Seeking Forgiveness, Sahih Muslim: The Heart-Melting Traditions",
     "items": 40,
     "levels": {
      "intermediate": {
       "questions": 40,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-84",
     "title": "Hadith: Sahih Muslim: The Tribulations and Portents of the Last Hour, Sahih Muslim: The Zuhd and Softening of Hearts",
     "items": 59,
     "levels": {
      "intermediate": {
       "questions": 59,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-85",
     "title": "Hadith: Sahih Muslim: The Commentary on the Qur'an, Sunan an-Nasa'i: The Purification",
     "items": 40,
     "levels": {
      "intermediate": {
       "questions": 40,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "nasai-which-book",
     "title": "Which book of Sunan an-Nasa'i?",
     "items": 5097,
     "levels": {
      "intermediate": {
       "questions": 5097,
       "games": 510,
       "files": 51
      }
     }
    },
    {
     "id": "mixed-88",
     "title": "Hadith: Sunan an-Nasa'i: The the Adhan (The Call to Prayer), Sunan an-Nasa'i: The the Masjids, Sunan an-Nasa'i: The the Qiblah and more",
     "items": 44,
     "levels": {
      "intermediate": {
       "questions": 44,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-89",
     "title": "Hadith: Sunan an-Nasa'i: The the Commencement of the Prayer, Sunan an-Nasa'i: The The At-Tatbiq (Clasping One's Hands Together), Sunan an-Nasa'i: The Forgetfulness (In Prayer)",
     "items": 46,
     "levels": {
      "intermediate": {
       "questions": 46,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-90",
     "title": "Hadith: Sunan an-Nasa'i: The Jumu'ah (Friday Prayer), Sunan an-Nasa'i: The Shortening the Prayer When Traveling, Sunan an-Nasa'i: The Eclipses and more",
     "items": 54,
     "levels": {
      "intermediate": {
       "questions": 54,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "nasai-21",
     "title": "Sunan an-Nasa'i: Book of The Book of Funerals",
     "items": 90,
     "levels": {
      "intermediate": {
       "questions": 90,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "nasai-22",
     "title": "Sunan an-Nasa'i: Book of The Book of Fasting",
     "items": 112,
     "levels": {
      "intermediate": {
       "questions": 112,
       "games": 12,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-93",
     "title": "Hadith: Sunan an-Nasa'i: The Zakah, Sunan an-Nasa'i: The Jihad",
     "items": 44,
     "levels": {
      "intermediate": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "nasai-24",
     "title": "Sunan an-Nasa'i: Book of The Book of Hajj",
     "items": 162,
     "levels": {
      "intermediate": {
       "questions": 162,
       "games": 17,
       "files": 2
      }
     }
    },
    {
     "id": "nasai-26",
     "title": "Sunan an-Nasa'i: Book of The Book of Marriage",
     "items": 43,
     "levels": {
      "intermediate": {
       "questions": 43,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-98",
     "title": "Hadith: Sunan an-Nasa'i: The Agriculture, Sunan an-Nasa'i: The the Kind Treatment of Women, Sunan an-Nasa'i: The Distribution of Al-Fay' and more",
     "items": 49,
     "levels": {
      "intermediate": {
       "questions": 49,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "nasai-37",
     "title": "Sunan an-Nasa'i: Book of The Book of Fighting [The Prohibition of Bloodshed]",
     "items": 51,
     "levels": {
      "intermediate": {
       "questions": 51,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "nasai-44",
     "title": "Sunan an-Nasa'i: Book of The Book of Financial Transactions",
     "items": 101,
     "levels": {
      "intermediate": {
       "questions": 101,
       "games": 11,
       "files": 2
      }
     }
    },
    {
     "id": "mixed-103",
     "title": "Hadith: Sunan an-Nasa'i: The Cutting off the Hand of the Thief, Sunan an-Nasa'i: The Book Of Faith and its Signs, Sunan an-Nasa'i: The the Etiquette of Judges and more",
     "items": 43,
     "levels": {
      "intermediate": {
       "questions": 43,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "nasai-48",
     "title": "Sunan an-Nasa'i: Book of The Book of Adornment",
     "items": 122,
     "levels": {
      "intermediate": {
       "questions": 122,
       "games": 13,
       "files": 2
      }
     }
    },
    {
     "id": "nasai-51",
     "title": "Sunan an-Nasa'i: Book of The Book of Drinks",
     "items": 84,
     "levels": {
      "intermediate": {
       "questions": 84,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "tirmidhi-which-book",
     "title": "Which book of Jami' at-Tirmidhi?",
     "items": 3014,
     "levels": {
      "intermediate": {
       "questions": 3014,
       "games": 302,
       "files": 31
      }
     }
    },
    {
     "id": "tirmidhi-1",
     "title": "Jami' at-Tirmidhi: Book of The Book on Purification",
     "items": 71,
     "levels": {
      "intermediate": {
       "questions": 71,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "tirmidhi-2",
     "title": "Jami' at-Tirmidhi: Book of The Book on Salat (Prayer)",
     "items": 93,
     "levels": {
      "intermediate": {
       "questions": 93,
       "games": 10,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-109",
     "title": "Hadith: Jami' at-Tirmidhi: The Book on Al-Witr, Jami' at-Tirmidhi: The Book on the Day of Friday, Jami' at-Tirmidhi: The Book on the Two Eids",
     "items": 42,
     "levels": {
      "intermediate": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-110",
     "title": "Hadith: Jami' at-Tirmidhi: The Book on Traveling, Jami' at-Tirmidhi: The Book on Zakat",
     "items": 43,
     "levels": {
      "intermediate": {
       "questions": 43,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "tirmidhi-8",
     "title": "Jami' at-Tirmidhi: Book of The Book on Fasting",
     "items": 42,
     "levels": {
      "intermediate": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "tirmidhi-9",
     "title": "Jami' at-Tirmidhi: Book of The Book on Hajj",
     "items": 58,
     "levels": {
      "intermediate": {
       "questions": 58,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "tirmidhi-10",
     "title": "Jami' at-Tirmidhi: Book of The Book on Jana''iz (Funerals)",
     "items": 40,
     "levels": {
      "intermediate": {
       "questions": 40,
       "games": 4,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-114",
     "title": "Hadith: Jami' at-Tirmidhi: The Book on Marriage, Jami' at-Tirmidhi: The Book on Suckling, Jami' at-Tirmidhi: The Book on Divorce and Li'an",
     "items": 48,
     "levels": {
      "intermediate": {
       "questions": 48,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-115",
     "title": "Hadith: Jami' at-Tirmidhi: The Book on Business, Jami' at-Tirmidhi: The Chapters On Judgements From The Messenger of Allah, Jami' at-Tirmidhi: The Book on Blood Money and more",
     "items": 42,
     "levels": {
      "intermediate": {
       "questions": 42,
       "games": 9,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-116",
     "title": "Hadith: Jami' at-Tirmidhi: The Book on Virtues of Jihad, Jami' at-Tirmidhi: The Book on Jihad, Jami' at-Tirmidhi: The Book on Clothing and more",
     "items": 47,
     "levels": {
      "intermediate": {
       "questions": 47,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-117",
     "title": "Hadith: Jami' at-Tirmidhi: The Book on Drinks, Jami' at-Tirmidhi: Chapters on Medicine, Jami' at-Tirmidhi: Chapters On Inheritance and more",
     "items": 46,
     "levels": {
      "intermediate": {
       "questions": 46,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "tirmidhi-27",
     "title": "Jami' at-Tirmidhi: Book of Chapters on Righteousness And Maintaining Good Relations With Relatives",
     "items": 52,
     "levels": {
      "intermediate": {
       "questions": 52,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-119",
     "title": "Hadith: Jami' at-Tirmidhi: Chapters On Dreams, Jami' at-Tirmidhi: Chapters On Witnesses, Jami' at-Tirmidhi: Chapters On Zuhd and more",
     "items": 41,
     "levels": {
      "intermediate": {
       "questions": 41,
       "games": 6,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-120",
     "title": "Hadith: Jami' at-Tirmidhi: Chapters on the description of Paradise, Jami' at-Tirmidhi: The Book on the Description of Hellfire, Jami' at-Tirmidhi: The Book on Faith and more",
     "items": 67,
     "levels": {
      "intermediate": {
       "questions": 67,
       "games": 12,
       "files": 2
      }
     }
    },
    {
     "id": "abudawud-which-collection",
     "title": "Which collection? (Sunan Abi Dawud)",
     "items": 4141,
     "levels": {
      "advanced": {
       "questions": 4141,
       "games": 415,
       "files": 42
      }
     }
    },
    {
     "id": "bukhari-which-collection",
     "title": "Which collection? (Sahih al-Bukhari)",
     "items": 6908,
     "levels": {
      "advanced": {
       "questions": 6908,
       "games": 691,
       "files": 70
      }
     }
    },
    {
     "id": "ibnmajah-which-collection",
     "title": "Which collection? (Sunan Ibn Majah)",
     "items": 3396,
     "levels": {
      "advanced": {
       "questions": 3396,
       "games": 340,
       "files": 34
      }
     }
    },
    {
     "id": "muslim-which-collection",
     "title": "Which collection? (Sahih Muslim)",
     "items": 6941,
     "levels": {
      "advanced": {
       "questions": 6941,
       "games": 695,
       "files": 70
      }
     }
    },
    {
     "id": "nasai-which-collection",
     "title": "Which collection? (Sunan an-Nasa'i)",
     "items": 5073,
     "levels": {
      "advanced": {
       "questions": 5073,
       "games": 508,
       "files": 51
      }
     }
    },
    {
     "id": "tirmidhi-which-collection",
     "title": "Which collection? (Jami' at-Tirmidhi)",
     "items": 2963,
     "levels": {
      "advanced": {
       "questions": 2963,
       "games": 297,
       "files": 30
      }
     }
    }
   ]
  },
  "mustalah": {
   "title": "Hadith terminology",
   "titleAr": "مصطلح الحديث",
   "available": true,
   "items": 53,
   "games": 6,
   "counts": {
    "beginner": 53,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "grades",
     "title": "Grades and categories of a hadith",
     "items": 53,
     "levels": {
      "beginner": {
       "questions": 53,
       "games": 6,
       "files": 1
      }
     }
    }
   ]
  },
  "fiqh": {
   "title": "Fiqh",
   "titleAr": "الفقه",
   "available": true,
   "items": 286,
   "games": 35,
   "counts": {
    "beginner": 286,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "mixed-1",
     "title": "Fiqh: Purification, Prayer",
     "items": 66,
     "levels": {
      "beginner": {
       "questions": 66,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-2",
     "title": "Fiqh: Zakat, Fasting",
     "items": 61,
     "levels": {
      "beginner": {
       "questions": 61,
       "games": 7,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-3",
     "title": "Fiqh: Hajj, Trade and money",
     "items": 63,
     "levels": {
      "beginner": {
       "questions": 63,
       "games": 8,
       "files": 1
      }
     }
    },
    {
     "id": "mixed-4",
     "title": "Fiqh: Marriage, Crimes and penalties, Oaths and expiations",
     "items": 96,
     "levels": {
      "beginner": {
       "questions": 96,
       "games": 12,
       "files": 2
      }
     }
    }
   ]
  },
  "usul-fiqh": {
   "title": "Principles of fiqh",
   "titleAr": "أصول الفقه",
   "available": true,
   "items": 41,
   "games": 5,
   "counts": {
    "beginner": 41,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "usul",
     "title": "What usul al-fiqh is and how rulings are derived",
     "items": 41,
     "levels": {
      "beginner": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    }
   ]
  },
  "faraid": {
   "title": "Inheritance",
   "titleAr": "الفرائض والمواريث",
   "available": true,
   "items": 43,
   "games": 5,
   "counts": {
    "beginner": 43,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "shares",
     "title": "Shares, wills and rules of the estate",
     "items": 43,
     "levels": {
      "beginner": {
       "questions": 43,
       "games": 5,
       "files": 1
      }
     }
    }
   ]
  },
  "aqeedah": {
   "title": "Aqeedah",
   "titleAr": "العقيدة",
   "available": true,
   "items": 42,
   "games": 5,
   "counts": {
    "beginner": 42,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "mixed-1",
     "title": "Aqeedah: Tawhid, Faith, Remembrance and supplication",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    }
   ]
  },
  "firaq": {
   "title": "Sects and religions",
   "titleAr": "الفرق والأديان",
   "available": true,
   "items": 41,
   "games": 5,
   "counts": {
    "beginner": 41,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "firaq",
     "title": "Sects, the People of the Book and other religions",
     "items": 41,
     "levels": {
      "beginner": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    }
   ]
  },
  "seerah": {
   "title": "Seerah",
   "titleAr": "السيرة",
   "available": true,
   "items": 41,
   "games": 5,
   "counts": {
    "beginner": 41,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "seerah",
     "title": "The life of the Prophet in the Quran and the reports",
     "items": 41,
     "levels": {
      "beginner": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    }
   ]
  },
  "tarikh": {
   "title": "Islamic history",
   "titleAr": "التاريخ الإسلامي",
   "available": true,
   "items": 83,
   "games": 10,
   "counts": {
    "beginner": 83,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "tarikh",
     "title": "From the birth of the Prophet to the caliphate",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    },
    {
     "id": "later-eras",
     "title": "Later eras: Ali, the Umayyads, the Abbasids, Andalusia and the Ottomans",
     "items": 41,
     "levels": {
      "beginner": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    }
   ]
  },
  "ulum-quran": {
   "title": "Quranic sciences and tajweed",
   "titleAr": "علوم القرآن والتجويد",
   "available": true,
   "items": 42,
   "games": 5,
   "counts": {
    "beginner": 42,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "mixed-1",
     "title": "Quranic sciences and tajweed: Revelation and preservation, Understanding the verses, Recitation and its manners",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 5,
       "files": 1
      }
     }
    }
   ]
  },
  "qiraat": {
   "title": "Qira'at",
   "titleAr": "القراءات",
   "available": true,
   "items": 41,
   "games": 5,
   "counts": {
    "beginner": 41,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "qiraat",
     "title": "The ten readings, their imams and narrators",
     "items": 41,
     "levels": {
      "beginner": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    }
   ]
  },
  "adab": {
   "title": "Adab and manners",
   "titleAr": "الآداب والأخلاق",
   "available": true,
   "items": 42,
   "games": 6,
   "counts": {
    "beginner": 42,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "mixed-1",
     "title": "Adab and manners: Parents and family, Speech and gatherings, Neighbours, guests and daily conduct",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 6,
       "files": 1
      }
     }
    }
   ]
  },
  "tazkiya": {
   "title": "Tazkiya",
   "titleAr": "التزكية والرقائق",
   "available": true,
   "items": 41,
   "games": 5,
   "counts": {
    "beginner": 41,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "tazkiya",
     "title": "Purifying the soul, repentance, patience and the world",
     "items": 41,
     "levels": {
      "beginner": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    }
   ]
  },
  "arabic": {
   "title": "Arabic language",
   "titleAr": "اللغة العربية",
   "available": true,
   "items": 41,
   "games": 5,
   "counts": {
    "beginner": 41,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "arabic",
     "title": "Grammar: the word, the sentence and its signs",
     "items": 41,
     "levels": {
      "beginner": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    }
   ]
  },
  "sarf": {
   "title": "Arabic morphology",
   "titleAr": "علم الصرف",
   "available": true,
   "items": 41,
   "games": 5,
   "counts": {
    "beginner": 41,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "sarf",
     "title": "Morphology: word forms, verb categories and scales",
     "items": 41,
     "levels": {
      "beginner": {
       "questions": 41,
       "games": 5,
       "files": 1
      }
     }
    }
   ]
  },
  "balagha": {
   "title": "Arabic rhetoric",
   "titleAr": "علم البلاغة",
   "available": true,
   "items": 44,
   "games": 5,
   "counts": {
    "beginner": 44,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "balagha",
     "title": "Rhetoric: meanings, figurative speech and embellishment",
     "items": 44,
     "levels": {
      "beginner": {
       "questions": 44,
       "games": 5,
       "files": 1
      }
     }
    }
   ]
  },
  "dawah": {
   "title": "Dawah and khutbah",
   "titleAr": "الدعوة والخطابة",
   "available": true,
   "items": 42,
   "games": 6,
   "counts": {
    "beginner": 42,
    "intermediate": 0,
    "advanced": 0
   },
   "sections": [
    {
     "id": "mixed-1",
     "title": "Dawah and khutbah: Calling to Allah: method and manners, The caller's duty and its limits",
     "items": 42,
     "levels": {
      "beginner": {
       "questions": 42,
       "games": 6,
       "files": 1
      }
     }
    }
   ]
  }
 }
};
window.AG_QUESTIONS = {
 "beginner": [
  {
   "q": "Complete the ayah from Surah Al-Fatihah.",
   "opts": [
    "فَصِيَامُ",
    "الرَّحْمَٰنِ",
    "وَأَخْبَتُوا",
    "وَجُنُودًا"
   ],
   "a": 1,
   "why": "The ayah reads: بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
   "src": "Quran 1:1",
   "itemId": "quran-1-1-complete",
   "section": "surah-1",
   "ar": "بِسْمِ اللَّهِ ـــــــ الرَّحِيمِ",
   "science": "quran",
   "game": "quran-surah-1-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Buruj",
    "At-Taghabun",
    "Al-Fatihah",
    "At-Takwir"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Fatihah (1).",
   "src": "Quran 1:1",
   "itemId": "quran-1-1-surah",
   "section": "surah-1",
   "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
   "science": "quran",
   "game": "quran-surah-1-beginner-1"
  },
  {
   "q": "Complete the ayah from Surah Al-Fatihah.",
   "opts": [
    "الْعَالَمِينَ",
    "سَوْآتِهِمَا",
    "إِيمَانُهُمْ",
    "لَيَرْزُقَنَّهُمُ"
   ],
   "a": 0,
   "why": "The ayah reads: الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
   "src": "Quran 1:2",
   "itemId": "quran-1-2-complete",
   "section": "surah-1",
   "ar": "الْحَمْدُ لِلَّهِ رَبِّ ـــــــ",
   "science": "quran",
   "game": "quran-surah-1-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Hadid",
    "Al-Fatihah",
    "Al-An'am",
    "Ash-Shams"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Fatihah (1).",
   "src": "Quran 1:2",
   "itemId": "quran-1-2-surah",
   "section": "surah-1",
   "ar": "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
   "science": "quran",
   "game": "quran-surah-1-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fatihah",
    "Yunus",
    "Az-Zukhruf",
    "Al-Ma'un"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Fatihah (1).",
   "src": "Quran 1:3",
   "itemId": "quran-1-3-surah",
   "section": "surah-1",
   "ar": "الرَّحْمَٰنِ الرَّحِيمِ",
   "science": "quran",
   "game": "quran-surah-1-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fatihah",
    "An-Nazi'at",
    "Az-Zumar",
    "Al-Hujurat"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Fatihah (1).",
   "src": "Quran 1:4",
   "itemId": "quran-1-4-surah",
   "section": "surah-1",
   "ar": "مَالِكِ يَوْمِ الدِّينِ",
   "science": "quran",
   "game": "quran-surah-1-beginner-1"
  },
  {
   "q": "Complete the ayah from Surah Al-Fatihah.",
   "opts": [
    "مُلُوكًا",
    "نَسْتَعِينُ",
    "وَيَذَرَكَ",
    "السَّحَرَةَ"
   ],
   "a": 1,
   "why": "The ayah reads: إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
   "src": "Quran 1:5",
   "itemId": "quran-1-5-complete",
   "section": "surah-1",
   "ar": "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-1-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fatihah",
    "Muhammad",
    "Al-Anfal",
    "Ash-Shams"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Fatihah (1).",
   "src": "Quran 1:5",
   "itemId": "quran-1-5-surah",
   "section": "surah-1",
   "ar": "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
   "science": "quran",
   "game": "quran-surah-1-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Saba",
    "Al-A'la",
    "Al-A'raf",
    "Al-Fatihah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Fatihah (1).",
   "src": "Quran 1:6",
   "itemId": "quran-1-6-surah",
   "section": "surah-1",
   "ar": "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
   "science": "quran",
   "game": "quran-surah-1-beginner-2"
  },
  {
   "q": "Complete the ayah from Surah Al-Fatihah.",
   "opts": [
    "وَجَزَاهُمْ",
    "الصَّاخَّةُ",
    "الْمَغْضُوبِ",
    "يَسْتَطِيعُ"
   ],
   "a": 2,
   "why": "The ayah reads: صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
   "src": "Quran 1:7",
   "itemId": "quran-1-7-complete",
   "section": "surah-1",
   "ar": "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ـــــــ عَلَيْهِمْ وَلَا الضَّالِّينَ",
   "science": "quran",
   "game": "quran-surah-1-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ash-Shams",
    "Hud",
    "Al-Fil",
    "Al-Fatihah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Fatihah (1).",
   "src": "Quran 1:7",
   "itemId": "quran-1-7-surah",
   "section": "surah-1",
   "ar": "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
   "science": "quran",
   "game": "quran-surah-1-beginner-2"
  },
  {
   "q": "How many ayahs are in Surah Al-Fatihah?",
   "opts": [
    "10",
    "8",
    "6",
    "7"
   ],
   "a": 3,
   "why": "Surah Al-Fatihah has 7 ayahs.",
   "src": "The standard mushaf (surah 1)",
   "itemId": "quran-1-meta-count",
   "section": "surah-1",
   "science": "quran",
   "game": "quran-surah-1-beginner-2"
  },
  {
   "q": "Which surah comes right after Surah Al-Fatihah?",
   "opts": [
    "Ash-Sharh",
    "Al-Furqan",
    "Al-Baqarah",
    "Al-Buruj"
   ],
   "a": 2,
   "why": "It is followed by Surah Al-Baqarah (2).",
   "src": "The standard mushaf (surah 1)",
   "itemId": "quran-1-meta-next",
   "section": "surah-1",
   "science": "quran",
   "game": "quran-surah-1-beginner-2"
  },
  {
   "q": "Which of these surahs was revealed in Makkah?",
   "opts": [
    "Al-Ma'idah",
    "Ar-Ra'd",
    "Al-Fatihah",
    "An-Nisa"
   ],
   "a": 2,
   "why": "Surah Al-Fatihah was revealed in Makkah.",
   "src": "The standard mushaf (surah 1)",
   "itemId": "quran-1-meta-rev",
   "section": "surah-1",
   "science": "quran",
   "game": "quran-surah-1-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Jumu'ah",
    "Al-Baqarah",
    "Al-Kawthar",
    "Al-Ikhlas"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:10",
   "itemId": "quran-2-10-surah",
   "section": "surah-2",
   "ar": "فِي قُلُوبِهِمْ مَرَضٌ فَزَادَهُمُ اللَّهُ مَرَضًا ۖ وَلَهُمْ عَذَابٌ أَلِيمٌ بِمَا كَانُوا يَكْذِبُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Muhammad",
    "Al-Baqarah",
    "Luqman",
    "Az-Zalzalah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:100",
   "itemId": "quran-2-100-surah",
   "section": "surah-2",
   "ar": "أَوَكُلَّمَا عَاهَدُوا عَهْدًا نَبَذَهُ فَرِيقٌ مِنْهُمْ ۚ بَلْ أَكْثَرُهُمْ لَا يُؤْمِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ad-Duhaa",
    "Al-Munafiqun",
    "Ar-Rum",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:101",
   "itemId": "quran-2-101-surah",
   "section": "surah-2",
   "ar": "وَلَمَّا جَاءَهُمْ رَسُولٌ مِنْ عِنْدِ اللَّهِ مُصَدِّقٌ لِمَا مَعَهُمْ نَبَذَ فَرِيقٌ مِنَ الَّذِينَ أُوتُوا الْكِتَابَ كِتَابَ اللَّهِ وَرَاءَ ظُهُورِهِمْ كَأَنَّهُمْ لَا يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ar-Rahman",
    "Al-An'am",
    "Al-Baqarah",
    "Al-Hashr"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:102",
   "itemId": "quran-2-102-surah",
   "section": "surah-2",
   "ar": "وَاتَّبَعُوا مَا تَتْلُو الشَّيَاطِينُ عَلَىٰ مُلْكِ سُلَيْمَانَ ۖ وَمَا كَفَرَ سُلَيْمَانُ وَلَٰكِنَّ الشَّيَاطِينَ كَفَرُوا يُعَلِّمُونَ النَّاسَ السِّحْرَ وَمَا أُنْزِلَ عَلَى الْمَلَكَيْنِ بِبَابِلَ هَارُوتَ وَمَارُوتَ ۚ وَمَا يُعَلِّمَانِ مِنْ أَحَدٍ حَتَّىٰ يَقُولَا إِنَّمَا نَحْنُ فِتْنَةٌ فَلَا تَكْفُرْ ۖ فَيَتَعَلَّمُونَ مِنْهُمَا مَا يُفَرِّقُونَ بِهِ بَيْنَ الْمَرْءِ وَزَوْجِهِ ۚ وَمَا هُمْ بِضَارِّينَ بِهِ مِنْ أَحَدٍ إِلَّا بِإِذْنِ اللَّهِ ۚ وَيَتَعَلَّمُونَ مَا يَضُرُّهُمْ وَلَا يَنْفَعُهُمْ ۚ وَلَقَدْ عَلِمُوا لَمَنِ اشْتَرَاهُ مَا لَهُ فِي الْآخِرَةِ مِنْ خَلَاقٍ ۚ وَلَبِئْسَ مَا شَرَوْا بِهِ أَنْفُسَهُمْ ۚ لَوْ كَانُوا يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Munafiqun",
    "An-Nisa",
    "Muhammad"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:103",
   "itemId": "quran-2-103-surah",
   "section": "surah-2",
   "ar": "وَلَوْ أَنَّهُمْ آمَنُوا وَاتَّقَوْا لَمَثُوبَةٌ مِنْ عِنْدِ اللَّهِ خَيْرٌ ۖ لَوْ كَانُوا يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Jathiyah",
    "Al-Qadr",
    "At-Tahrim"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:104",
   "itemId": "quran-2-104-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَقُولُوا رَاعِنَا وَقُولُوا انْظُرْنَا وَاسْمَعُوا ۗ وَلِلْكَافِرِينَ عَذَابٌ أَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Muddaththir",
    "Al-Kahf",
    "Al-Baqarah",
    "An-Najm"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:105",
   "itemId": "quran-2-105-surah",
   "section": "surah-2",
   "ar": "مَا يَوَدُّ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَلَا الْمُشْرِكِينَ أَنْ يُنَزَّلَ عَلَيْكُمْ مِنْ خَيْرٍ مِنْ رَبِّكُمْ ۗ وَاللَّهُ يَخْتَصُّ بِرَحْمَتِهِ مَنْ يَشَاءُ ۚ وَاللَّهُ ذُو الْفَضْلِ الْعَظِيمِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Taha",
    "Al-Baqarah",
    "Az-Zukhruf",
    "An-Nur"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:106",
   "itemId": "quran-2-106-surah",
   "section": "surah-2",
   "ar": "۞ مَا نَنْسَخْ مِنْ آيَةٍ أَوْ نُنْسِهَا نَأْتِ بِخَيْرٍ مِنْهَا أَوْ مِثْلِهَا ۗ أَلَمْ تَعْلَمْ أَنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Luqman",
    "Al-Anbya",
    "Muhammad"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:107",
   "itemId": "quran-2-107-surah",
   "section": "surah-2",
   "ar": "أَلَمْ تَعْلَمْ أَنَّ اللَّهَ لَهُ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ ۗ وَمَا لَكُمْ مِنْ دُونِ اللَّهِ مِنْ وَلِيٍّ وَلَا نَصِيرٍ",
   "science": "quran",
   "game": "quran-surah-2-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qadr",
    "Al-Ahqaf",
    "Al-Baqarah",
    "Al-Mursalat"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:108",
   "itemId": "quran-2-108-surah",
   "section": "surah-2",
   "ar": "أَمْ تُرِيدُونَ أَنْ تَسْأَلُوا رَسُولَكُمْ كَمَا سُئِلَ مُوسَىٰ مِنْ قَبْلُ ۗ وَمَنْ يَتَبَدَّلِ الْكُفْرَ بِالْإِيمَانِ فَقَدْ ضَلَّ سَوَاءَ السَّبِيلِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "As-Sajdah",
    "Al-'Asr",
    "Ar-Rahman"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:109",
   "itemId": "quran-2-109-surah",
   "section": "surah-2",
   "ar": "وَدَّ كَثِيرٌ مِنْ أَهْلِ الْكِتَابِ لَوْ يَرُدُّونَكُمْ مِنْ بَعْدِ إِيمَانِكُمْ كُفَّارًا حَسَدًا مِنْ عِنْدِ أَنْفُسِهِمْ مِنْ بَعْدِ مَا تَبَيَّنَ لَهُمُ الْحَقُّ ۖ فَاعْفُوا وَاصْفَحُوا حَتَّىٰ يَأْتِيَ اللَّهُ بِأَمْرِهِ ۗ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Mulk",
    "Al-Baqarah",
    "An-Najm",
    "Al-Anfal"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:11",
   "itemId": "quran-2-11-surah",
   "section": "surah-2",
   "ar": "وَإِذَا قِيلَ لَهُمْ لَا تُفْسِدُوا فِي الْأَرْضِ قَالُوا إِنَّمَا نَحْنُ مُصْلِحُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Muddaththir",
    "Sad",
    "Al-Baqarah",
    "At-Tahrim"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:110",
   "itemId": "quran-2-110-surah",
   "section": "surah-2",
   "ar": "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ ۚ وَمَا تُقَدِّمُوا لِأَنْفُسِكُمْ مِنْ خَيْرٍ تَجِدُوهُ عِنْدَ اللَّهِ ۗ إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fatihah",
    "Al-Baqarah",
    "Al-Qasas",
    "Adh-Dhariyat"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:111",
   "itemId": "quran-2-111-surah",
   "section": "surah-2",
   "ar": "وَقَالُوا لَنْ يَدْخُلَ الْجَنَّةَ إِلَّا مَنْ كَانَ هُودًا أَوْ نَصَارَىٰ ۗ تِلْكَ أَمَانِيُّهُمْ ۗ قُلْ هَاتُوا بُرْهَانَكُمْ إِنْ كُنْتُمْ صَادِقِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-An'am",
    "Al-Baqarah",
    "Al-'Adiyat",
    "At-Tur"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:112",
   "itemId": "quran-2-112-surah",
   "section": "surah-2",
   "ar": "بَلَىٰ مَنْ أَسْلَمَ وَجْهَهُ لِلَّهِ وَهُوَ مُحْسِنٌ فَلَهُ أَجْرُهُ عِنْدَ رَبِّهِ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Hashr",
    "Al-Mumtahanah",
    "An-Nazi'at",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:113",
   "itemId": "quran-2-113-surah",
   "section": "surah-2",
   "ar": "وَقَالَتِ الْيَهُودُ لَيْسَتِ النَّصَارَىٰ عَلَىٰ شَيْءٍ وَقَالَتِ النَّصَارَىٰ لَيْسَتِ الْيَهُودُ عَلَىٰ شَيْءٍ وَهُمْ يَتْلُونَ الْكِتَابَ ۗ كَذَٰلِكَ قَالَ الَّذِينَ لَا يَعْلَمُونَ مِثْلَ قَوْلِهِمْ ۚ فَاللَّهُ يَحْكُمُ بَيْنَهُمْ يَوْمَ الْقِيَامَةِ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "An-Naml",
    "As-Saff",
    "Al-Hujurat"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:114",
   "itemId": "quran-2-114-surah",
   "section": "surah-2",
   "ar": "وَمَنْ أَظْلَمُ مِمَّنْ مَنَعَ مَسَاجِدَ اللَّهِ أَنْ يُذْكَرَ فِيهَا اسْمُهُ وَسَعَىٰ فِي خَرَابِهَا ۚ أُولَٰئِكَ مَا كَانَ لَهُمْ أَنْ يَدْخُلُوهَا إِلَّا خَائِفِينَ ۚ لَهُمْ فِي الدُّنْيَا خِزْيٌ وَلَهُمْ فِي الْآخِرَةِ عَذَابٌ عَظِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Hud",
    "Al-Hijr",
    "Al-Baqarah",
    "Ya-Sin"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:115",
   "itemId": "quran-2-115-surah",
   "section": "surah-2",
   "ar": "وَلِلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ ۚ فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ ۚ إِنَّ اللَّهَ وَاسِعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Jinn",
    "Al-Hajj",
    "Al-Baqarah",
    "Ad-Duhaa"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:116",
   "itemId": "quran-2-116-surah",
   "section": "surah-2",
   "ar": "وَقَالُوا اتَّخَذَ اللَّهُ وَلَدًا ۗ سُبْحَانَهُ ۖ بَلْ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ كُلٌّ لَهُ قَانِتُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Kahf",
    "Yunus",
    "Al-Baqarah",
    "Sad"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:117",
   "itemId": "quran-2-117-surah",
   "section": "surah-2",
   "ar": "بَدِيعُ السَّمَاوَاتِ وَالْأَرْضِ ۖ وَإِذَا قَضَىٰ أَمْرًا فَإِنَّمَا يَقُولُ لَهُ كُنْ فَيَكُونُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Fussilat",
    "Al-Baqarah",
    "Hud",
    "Al-Fil"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:118",
   "itemId": "quran-2-118-surah",
   "section": "surah-2",
   "ar": "وَقَالَ الَّذِينَ لَا يَعْلَمُونَ لَوْلَا يُكَلِّمُنَا اللَّهُ أَوْ تَأْتِينَا آيَةٌ ۗ كَذَٰلِكَ قَالَ الَّذِينَ مِنْ قَبْلِهِمْ مِثْلَ قَوْلِهِمْ ۘ تَشَابَهَتْ قُلُوبُهُمْ ۗ قَدْ بَيَّنَّا الْآيَاتِ لِقَوْمٍ يُوقِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Tawbah",
    "At-Takwir",
    "Al-Baqarah",
    "As-Sajdah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:119",
   "itemId": "quran-2-119-surah",
   "section": "surah-2",
   "ar": "إِنَّا أَرْسَلْنَاكَ بِالْحَقِّ بَشِيرًا وَنَذِيرًا ۖ وَلَا تُسْأَلُ عَنْ أَصْحَابِ الْجَحِيمِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-3"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمُفْسِدُونَ",
    "مُتَجَاوِرَاتٌ",
    "وَيَسْتَأْذِنُ",
    "أَمْوَالِنَا"
   ],
   "a": 0,
   "why": "The ayah reads: أَلَا إِنَّهُمْ هُمُ الْمُفْسِدُونَ وَلَٰكِنْ لَا يَشْعُرُونَ",
   "src": "Quran 2:12",
   "itemId": "quran-2-12-complete",
   "section": "surah-2",
   "ar": "أَلَا إِنَّهُمْ هُمُ ـــــــ وَلَٰكِنْ لَا يَشْعُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Nazi'at",
    "An-Nur",
    "Taha",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:12",
   "itemId": "quran-2-12-surah",
   "section": "surah-2",
   "ar": "أَلَا إِنَّهُمْ هُمُ الْمُفْسِدُونَ وَلَٰكِنْ لَا يَشْعُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Tur",
    "Al-Baqarah",
    "Ash-Sharh",
    "Al-Fajr"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:120",
   "itemId": "quran-2-120-surah",
   "section": "surah-2",
   "ar": "وَلَنْ تَرْضَىٰ عَنْكَ الْيَهُودُ وَلَا النَّصَارَىٰ حَتَّىٰ تَتَّبِعَ مِلَّتَهُمْ ۗ قُلْ إِنَّ هُدَى اللَّهِ هُوَ الْهُدَىٰ ۗ وَلَئِنِ اتَّبَعْتَ أَهْوَاءَهُمْ بَعْدَ الَّذِي جَاءَكَ مِنَ الْعِلْمِ ۙ مَا لَكَ مِنَ اللَّهِ مِنْ وَلِيٍّ وَلَا نَصِيرٍ",
   "science": "quran",
   "game": "quran-surah-2-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Humazah",
    "Al-Ma'arij",
    "Taha",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:121",
   "itemId": "quran-2-121-surah",
   "section": "surah-2",
   "ar": "الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَتْلُونَهُ حَقَّ تِلَاوَتِهِ أُولَٰئِكَ يُؤْمِنُونَ بِهِ ۗ وَمَنْ يَكْفُرْ بِهِ فَأُولَٰئِكَ هُمُ الْخَاسِرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "'Abasa",
    "Al-Baqarah",
    "Al-Qasas",
    "As-Saffat"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:123",
   "itemId": "quran-2-123-surah",
   "section": "surah-2",
   "ar": "وَاتَّقُوا يَوْمًا لَا تَجْزِي نَفْسٌ عَنْ نَفْسٍ شَيْئًا وَلَا يُقْبَلُ مِنْهَا عَدْلٌ وَلَا تَنْفَعُهَا شَفَاعَةٌ وَلَا هُمْ يُنْصَرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Naml",
    "Al-Ma'un",
    "Al-Baqarah",
    "Muhammad"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:124",
   "itemId": "quran-2-124-surah",
   "section": "surah-2",
   "ar": "۞ وَإِذِ ابْتَلَىٰ إِبْرَاهِيمَ رَبُّهُ بِكَلِمَاتٍ فَأَتَمَّهُنَّ ۖ قَالَ إِنِّي جَاعِلُكَ لِلنَّاسِ إِمَامًا ۖ قَالَ وَمِنْ ذُرِّيَّتِي ۖ قَالَ لَا يَنَالُ عَهْدِي الظَّالِمِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-A'raf",
    "Al-'Asr",
    "At-Taghabun"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:125",
   "itemId": "quran-2-125-surah",
   "section": "surah-2",
   "ar": "وَإِذْ جَعَلْنَا الْبَيْتَ مَثَابَةً لِلنَّاسِ وَأَمْنًا وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى ۖ وَعَهِدْنَا إِلَىٰ إِبْرَاهِيمَ وَإِسْمَاعِيلَ أَنْ طَهِّرَا بَيْتِيَ لِلطَّائِفِينَ وَالْعَاكِفِينَ وَالرُّكَّعِ السُّجُودِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Najm",
    "Maryam",
    "Al-Baqarah",
    "As-Sajdah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:126",
   "itemId": "quran-2-126-surah",
   "section": "surah-2",
   "ar": "وَإِذْ قَالَ إِبْرَاهِيمُ رَبِّ اجْعَلْ هَٰذَا بَلَدًا آمِنًا وَارْزُقْ أَهْلَهُ مِنَ الثَّمَرَاتِ مَنْ آمَنَ مِنْهُمْ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۖ قَالَ وَمَنْ كَفَرَ فَأُمَتِّعُهُ قَلِيلًا ثُمَّ أَضْطَرُّهُ إِلَىٰ عَذَابِ النَّارِ ۖ وَبِئْسَ الْمَصِيرُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ghafir",
    "Al-Ma'un",
    "Al-Ahqaf",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:127",
   "itemId": "quran-2-127-surah",
   "section": "surah-2",
   "ar": "وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ma'idah",
    "Al-Ahzab",
    "Al-Baqarah",
    "Al-A'la"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:128",
   "itemId": "quran-2-128-surah",
   "section": "surah-2",
   "ar": "رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِنْ ذُرِّيَّتِنَا أُمَّةً مُسْلِمَةً لَكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَا ۖ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Tawbah",
    "Yusuf",
    "An-Naml",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:129",
   "itemId": "quran-2-129-surah",
   "section": "surah-2",
   "ar": "رَبَّنَا وَابْعَثْ فِيهِمْ رَسُولًا مِنْهُمْ يَتْلُو عَلَيْهِمْ آيَاتِكَ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ وَيُزَكِّيهِمْ ۚ إِنَّكَ أَنْتَ الْعَزِيزُ الْحَكِيمُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Haqqah",
    "At-Takwir",
    "Qaf",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:13",
   "itemId": "quran-2-13-surah",
   "section": "surah-2",
   "ar": "وَإِذَا قِيلَ لَهُمْ آمِنُوا كَمَا آمَنَ النَّاسُ قَالُوا أَنُؤْمِنُ كَمَا آمَنَ السُّفَهَاءُ ۗ أَلَا إِنَّهُمْ هُمُ السُّفَهَاءُ وَلَٰكِنْ لَا يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Tawbah",
    "Al-Humazah",
    "Al-Baqarah",
    "At-Talaq"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:130",
   "itemId": "quran-2-130-surah",
   "section": "surah-2",
   "ar": "وَمَنْ يَرْغَبُ عَنْ مِلَّةِ إِبْرَاهِيمَ إِلَّا مَنْ سَفِهَ نَفْسَهُ ۚ وَلَقَدِ اصْطَفَيْنَاهُ فِي الدُّنْيَا ۖ وَإِنَّهُ فِي الْآخِرَةِ لَمِنَ الصَّالِحِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-4"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَأَوْرَثْنَا",
    "وَأَشْهِدُوا",
    "الْعَالَمِينَ",
    "وَلِيَدْخُلُوا"
   ],
   "a": 2,
   "why": "The ayah reads: إِذْ قَالَ لَهُ رَبُّهُ أَسْلِمْ ۖ قَالَ أَسْلَمْتُ لِرَبِّ الْعَالَمِينَ",
   "src": "Quran 2:131",
   "itemId": "quran-2-131-complete",
   "section": "surah-2",
   "ar": "إِذْ قَالَ لَهُ رَبُّهُ أَسْلِمْ ۖ قَالَ أَسْلَمْتُ لِرَبِّ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Hadid",
    "As-Saff",
    "Al-Mujadila",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:131",
   "itemId": "quran-2-131-surah",
   "section": "surah-2",
   "ar": "إِذْ قَالَ لَهُ رَبُّهُ أَسْلِمْ ۖ قَالَ أَسْلَمْتُ لِرَبِّ الْعَالَمِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "As-Saff",
    "Al-Balad",
    "Al-Haqqah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:132",
   "itemId": "quran-2-132-surah",
   "section": "surah-2",
   "ar": "وَوَصَّىٰ بِهَا إِبْرَاهِيمُ بَنِيهِ وَيَعْقُوبُ يَا بَنِيَّ إِنَّ اللَّهَ اصْطَفَىٰ لَكُمُ الدِّينَ فَلَا تَمُوتُنَّ إِلَّا وَأَنْتُمْ مُسْلِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Munafiqun",
    "Al-Fatihah",
    "Yusuf",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:133",
   "itemId": "quran-2-133-surah",
   "section": "surah-2",
   "ar": "أَمْ كُنْتُمْ شُهَدَاءَ إِذْ حَضَرَ يَعْقُوبَ الْمَوْتُ إِذْ قَالَ لِبَنِيهِ مَا تَعْبُدُونَ مِنْ بَعْدِي قَالُوا نَعْبُدُ إِلَٰهَكَ وَإِلَٰهَ آبَائِكَ إِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسْحَاقَ إِلَٰهًا وَاحِدًا وَنَحْنُ لَهُ مُسْلِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Infitar",
    "Al-Furqan",
    "Al-Baqarah",
    "Al-Hijr"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:135",
   "itemId": "quran-2-135-surah",
   "section": "surah-2",
   "ar": "وَقَالُوا كُونُوا هُودًا أَوْ نَصَارَىٰ تَهْتَدُوا ۗ قُلْ بَلْ مِلَّةَ إِبْرَاهِيمَ حَنِيفًا ۖ وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qari'ah",
    "Al-Infitar",
    "Al-Baqarah",
    "Ash-Sharh"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:136",
   "itemId": "quran-2-136-surah",
   "section": "surah-2",
   "ar": "قُولُوا آمَنَّا بِاللَّهِ وَمَا أُنْزِلَ إِلَيْنَا وَمَا أُنْزِلَ إِلَىٰ إِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسْحَاقَ وَيَعْقُوبَ وَالْأَسْبَاطِ وَمَا أُوتِيَ مُوسَىٰ وَعِيسَىٰ وَمَا أُوتِيَ النَّبِيُّونَ مِنْ رَبِّهِمْ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْهُمْ وَنَحْنُ لَهُ مُسْلِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fath",
    "Al-Baqarah",
    "Yunus",
    "Al-Haqqah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:137",
   "itemId": "quran-2-137-surah",
   "section": "surah-2",
   "ar": "فَإِنْ آمَنُوا بِمِثْلِ مَا آمَنْتُمْ بِهِ فَقَدِ اهْتَدَوْا ۖ وَإِنْ تَوَلَّوْا فَإِنَّمَا هُمْ فِي شِقَاقٍ ۖ فَسَيَكْفِيكَهُمُ اللَّهُ ۚ وَهُوَ السَّمِيعُ الْعَلِيمُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-'Asr",
    "An-Nazi'at",
    "Al-Baqarah",
    "Al-'Adiyat"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:138",
   "itemId": "quran-2-138-surah",
   "section": "surah-2",
   "ar": "صِبْغَةَ اللَّهِ ۖ وَمَنْ أَحْسَنُ مِنَ اللَّهِ صِبْغَةً ۖ وَنَحْنُ لَهُ عَابِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qalam",
    "An-Nas",
    "Al-'Asr",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:139",
   "itemId": "quran-2-139-surah",
   "section": "surah-2",
   "ar": "قُلْ أَتُحَاجُّونَنَا فِي اللَّهِ وَهُوَ رَبُّنَا وَرَبُّكُمْ وَلَنَا أَعْمَالُنَا وَلَكُمْ أَعْمَالُكُمْ وَنَحْنُ لَهُ مُخْلِصُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ghafir",
    "Al-Baqarah",
    "'Abasa",
    "Al-Masad"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:14",
   "itemId": "quran-2-14-surah",
   "section": "surah-2",
   "ar": "وَإِذَا لَقُوا الَّذِينَ آمَنُوا قَالُوا آمَنَّا وَإِذَا خَلَوْا إِلَىٰ شَيَاطِينِهِمْ قَالُوا إِنَّا مَعَكُمْ إِنَّمَا نَحْنُ مُسْتَهْزِئُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Jumu'ah",
    "Qaf",
    "Al-Balad"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:140",
   "itemId": "quran-2-140-surah",
   "section": "surah-2",
   "ar": "أَمْ تَقُولُونَ إِنَّ إِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسْحَاقَ وَيَعْقُوبَ وَالْأَسْبَاطَ كَانُوا هُودًا أَوْ نَصَارَىٰ ۗ قُلْ أَأَنْتُمْ أَعْلَمُ أَمِ اللَّهُ ۗ وَمَنْ أَظْلَمُ مِمَّنْ كَتَمَ شَهَادَةً عِنْدَهُ مِنَ اللَّهِ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ash-Shu'ara",
    "Yusuf",
    "Al-Layl",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:142",
   "itemId": "quran-2-142-surah",
   "section": "surah-2",
   "ar": "۞ سَيَقُولُ السُّفَهَاءُ مِنَ النَّاسِ مَا وَلَّاهُمْ عَنْ قِبْلَتِهِمُ الَّتِي كَانُوا عَلَيْهَا ۚ قُلْ لِلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ ۚ يَهْدِي مَنْ يَشَاءُ إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ",
   "science": "quran",
   "game": "quran-surah-2-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Mursalat",
    "Al-Ahzab",
    "Al-Baqarah",
    "Al-Fath"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:143",
   "itemId": "quran-2-143-surah",
   "section": "surah-2",
   "ar": "وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ وَيَكُونَ الرَّسُولُ عَلَيْكُمْ شَهِيدًا ۗ وَمَا جَعَلْنَا الْقِبْلَةَ الَّتِي كُنْتَ عَلَيْهَا إِلَّا لِنَعْلَمَ مَنْ يَتَّبِعُ الرَّسُولَ مِمَّنْ يَنْقَلِبُ عَلَىٰ عَقِبَيْهِ ۚ وَإِنْ كَانَتْ لَكَبِيرَةً إِلَّا عَلَى الَّذِينَ هَدَى اللَّهُ ۗ وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ ۚ إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Az-Zumar",
    "At-Takathur",
    "Al-Humazah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:144",
   "itemId": "quran-2-144-surah",
   "section": "surah-2",
   "ar": "قَدْ نَرَىٰ تَقَلُّبَ وَجْهِكَ فِي السَّمَاءِ ۖ فَلَنُوَلِّيَنَّكَ قِبْلَةً تَرْضَاهَا ۚ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنْتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ ۗ وَإِنَّ الَّذِينَ أُوتُوا الْكِتَابَ لَيَعْلَمُونَ أَنَّهُ الْحَقُّ مِنْ رَبِّهِمْ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا يَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Qasas",
    "Al-Ahqaf",
    "Ar-Rahman"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:145",
   "itemId": "quran-2-145-surah",
   "section": "surah-2",
   "ar": "وَلَئِنْ أَتَيْتَ الَّذِينَ أُوتُوا الْكِتَابَ بِكُلِّ آيَةٍ مَا تَبِعُوا قِبْلَتَكَ ۚ وَمَا أَنْتَ بِتَابِعٍ قِبْلَتَهُمْ ۚ وَمَا بَعْضُهُمْ بِتَابِعٍ قِبْلَةَ بَعْضٍ ۚ وَلَئِنِ اتَّبَعْتَ أَهْوَاءَهُمْ مِنْ بَعْدِ مَا جَاءَكَ مِنَ الْعِلْمِ ۙ إِنَّكَ إِذًا لَمِنَ الظَّالِمِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Layl",
    "Al-Waqi'ah",
    "Al-Ma'un",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:146",
   "itemId": "quran-2-146-surah",
   "section": "surah-2",
   "ar": "الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَعْرِفُونَهُ كَمَا يَعْرِفُونَ أَبْنَاءَهُمْ ۖ وَإِنَّ فَرِيقًا مِنْهُمْ لَيَكْتُمُونَ الْحَقَّ وَهُمْ يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-6"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمُمْتَرِينَ",
    "فَاسْمَعُونِ",
    "الْمُلْقِينَ",
    "تَنْهَرْهُمَا"
   ],
   "a": 0,
   "why": "The ayah reads: الْحَقُّ مِنْ رَبِّكَ ۖ فَلَا تَكُونَنَّ مِنَ الْمُمْتَرِينَ",
   "src": "Quran 2:147",
   "itemId": "quran-2-147-complete",
   "section": "surah-2",
   "ar": "الْحَقُّ مِنْ رَبِّكَ ۖ فَلَا تَكُونَنَّ مِنَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Bayyinah",
    "An-Nur",
    "Al-Hashr",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:147",
   "itemId": "quran-2-147-surah",
   "section": "surah-2",
   "ar": "الْحَقُّ مِنْ رَبِّكَ ۖ فَلَا تَكُونَنَّ مِنَ الْمُمْتَرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Buruj",
    "Al-Baqarah",
    "As-Saffat",
    "Al-Munafiqun"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:148",
   "itemId": "quran-2-148-surah",
   "section": "surah-2",
   "ar": "وَلِكُلٍّ وِجْهَةٌ هُوَ مُوَلِّيهَا ۖ فَاسْتَبِقُوا الْخَيْرَاتِ ۚ أَيْنَ مَا تَكُونُوا يَأْتِ بِكُمُ اللَّهُ جَمِيعًا ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Balad",
    "Maryam",
    "Al-Furqan",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:149",
   "itemId": "quran-2-149-surah",
   "section": "surah-2",
   "ar": "وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۖ وَإِنَّهُ لَلْحَقُّ مِنْ رَبِّكَ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-6"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "نَزِيدَكُمْ",
    "الْبَوَارِ",
    "طُغْيَانِهِمْ",
    "يَتَوَفَّاكُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: اللَّهُ يَسْتَهْزِئُ بِهِمْ وَيَمُدُّهُمْ فِي طُغْيَانِهِمْ يَعْمَهُونَ",
   "src": "Quran 2:15",
   "itemId": "quran-2-15-complete",
   "section": "surah-2",
   "ar": "اللَّهُ يَسْتَهْزِئُ بِهِمْ وَيَمُدُّهُمْ فِي ـــــــ يَعْمَهُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Anbya",
    "Al-A'la",
    "Al-Baqarah",
    "Al-Qasas"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:15",
   "itemId": "quran-2-15-surah",
   "section": "surah-2",
   "ar": "اللَّهُ يَسْتَهْزِئُ بِهِمْ وَيَمُدُّهُمْ فِي طُغْيَانِهِمْ يَعْمَهُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ahqaf",
    "Yusuf",
    "Hud",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:150",
   "itemId": "quran-2-150-surah",
   "section": "surah-2",
   "ar": "وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنْتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ لِئَلَّا يَكُونَ لِلنَّاسِ عَلَيْكُمْ حُجَّةٌ إِلَّا الَّذِينَ ظَلَمُوا مِنْهُمْ فَلَا تَخْشَوْهُمْ وَاخْشَوْنِي وَلِأُتِمَّ نِعْمَتِي عَلَيْكُمْ وَلَعَلَّكُمْ تَهْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Ahzab",
    "Al-Bayyinah",
    "Al-Insan"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:151",
   "itemId": "quran-2-151-surah",
   "section": "surah-2",
   "ar": "كَمَا أَرْسَلْنَا فِيكُمْ رَسُولًا مِنْكُمْ يَتْلُو عَلَيْكُمْ آيَاتِنَا وَيُزَكِّيكُمْ وَيُعَلِّمُكُمُ الْكِتَابَ وَالْحِكْمَةَ وَيُعَلِّمُكُمْ مَا لَمْ تَكُونُوا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-6"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَاذْكُرُونِي",
    "تَتَوَفَّاهُمُ",
    "وَلِأَنْعَامِكُمْ",
    "فَالْتَمِسُوا"
   ],
   "a": 0,
   "why": "The ayah reads: فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
   "src": "Quran 2:152",
   "itemId": "quran-2-152-complete",
   "section": "surah-2",
   "ar": "ـــــــ أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Kahf",
    "'Abasa",
    "Al-Layl"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:152",
   "itemId": "quran-2-152-surah",
   "section": "surah-2",
   "ar": "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Ar-Rahman",
    "Al-Kawthar",
    "Taha"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:153",
   "itemId": "quran-2-153-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Infitar",
    "Al-Jathiyah",
    "Muhammad",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:154",
   "itemId": "quran-2-154-surah",
   "section": "surah-2",
   "ar": "وَلَا تَقُولُوا لِمَنْ يُقْتَلُ فِي سَبِيلِ اللَّهِ أَمْوَاتٌ ۚ بَلْ أَحْيَاءٌ وَلَٰكِنْ لَا تَشْعُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Takwir",
    "Ibrahim",
    "Al-Qiyamah",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:155",
   "itemId": "quran-2-155-surah",
   "section": "surah-2",
   "ar": "وَلَنَبْلُوَنَّكُمْ بِشَيْءٍ مِنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِنَ الْأَمْوَالِ وَالْأَنْفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-7"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْقُبُورِ",
    "وَيَسْتَحْيُونَ",
    "وَأَوْفُوا",
    "أَصَابَتْهُمْ"
   ],
   "a": 3,
   "why": "The ayah reads: الَّذِينَ إِذَا أَصَابَتْهُمْ مُصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
   "src": "Quran 2:156",
   "itemId": "quran-2-156-complete",
   "section": "surah-2",
   "ar": "الَّذِينَ إِذَا ـــــــ مُصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ahzab",
    "Al-Baqarah",
    "Al-Fil",
    "Al-Hijr"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:156",
   "itemId": "quran-2-156-surah",
   "section": "surah-2",
   "ar": "الَّذِينَ إِذَا أَصَابَتْهُمْ مُصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-7"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَنْذَرْتُكُمْ",
    "وَالشَّجَرَةَ",
    "الْمُهْتَدُونَ",
    "بَلَوْنَاهُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِنْ رَبِّهِمْ وَرَحْمَةٌ ۖ وَأُولَٰئِكَ هُمُ الْمُهْتَدُونَ",
   "src": "Quran 2:157",
   "itemId": "quran-2-157-complete",
   "section": "surah-2",
   "ar": "أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِنْ رَبِّهِمْ وَرَحْمَةٌ ۖ وَأُولَٰئِكَ هُمُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Inshiqaq",
    "Ibrahim",
    "Qaf"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:157",
   "itemId": "quran-2-157-surah",
   "section": "surah-2",
   "ar": "أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِنْ رَبِّهِمْ وَرَحْمَةٌ ۖ وَأُولَٰئِكَ هُمُ الْمُهْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Mu'minun",
    "Al-Anbya",
    "Al-Hadid"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:158",
   "itemId": "quran-2-158-surah",
   "section": "surah-2",
   "ar": "۞ إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ ۖ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَنْ يَطَّوَّفَ بِهِمَا ۚ وَمَنْ تَطَوَّعَ خَيْرًا فَإِنَّ اللَّهَ شَاكِرٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Takwir",
    "Ar-Ra'd",
    "Al-Baqarah",
    "Al-Balad"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:159",
   "itemId": "quran-2-159-surah",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ يَكْتُمُونَ مَا أَنْزَلْنَا مِنَ الْبَيِّنَاتِ وَالْهُدَىٰ مِنْ بَعْدِ مَا بَيَّنَّاهُ لِلنَّاسِ فِي الْكِتَابِ ۙ أُولَٰئِكَ يَلْعَنُهُمُ اللَّهُ وَيَلْعَنُهُمُ اللَّاعِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-'Adiyat",
    "Al-'Alaq",
    "Al-Baqarah",
    "Al-Fatihah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:16",
   "itemId": "quran-2-16-surah",
   "section": "surah-2",
   "ar": "أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الضَّلَالَةَ بِالْهُدَىٰ فَمَا رَبِحَتْ تِجَارَتُهُمْ وَمَا كَانُوا مُهْتَدِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-8"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Muhammad",
    "Al-Qamar",
    "Al-Baqarah",
    "Ash-Shu'ara"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:160",
   "itemId": "quran-2-160-surah",
   "section": "surah-2",
   "ar": "إِلَّا الَّذِينَ تَابُوا وَأَصْلَحُوا وَبَيَّنُوا فَأُولَٰئِكَ أَتُوبُ عَلَيْهِمْ ۚ وَأَنَا التَّوَّابُ الرَّحِيمُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-8"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Ma'un",
    "An-Nazi'at",
    "Ali 'Imran"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:161",
   "itemId": "quran-2-161-surah",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ كَفَرُوا وَمَاتُوا وَهُمْ كُفَّارٌ أُولَٰئِكَ عَلَيْهِمْ لَعْنَةُ اللَّهِ وَالْمَلَائِكَةِ وَالنَّاسِ أَجْمَعِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-8"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "خَالِدِينَ",
    "فَثَبِّتُوا",
    "غِلْمَانٌ",
    "السِّنِينَ"
   ],
   "a": 0,
   "why": "The ayah reads: خَالِدِينَ فِيهَا ۖ لَا يُخَفَّفُ عَنْهُمُ الْعَذَابُ وَلَا هُمْ يُنْظَرُونَ",
   "src": "Quran 2:162",
   "itemId": "quran-2-162-complete",
   "section": "surah-2",
   "ar": "ـــــــ فِيهَا ۖ لَا يُخَفَّفُ عَنْهُمُ الْعَذَابُ وَلَا هُمْ يُنْظَرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-8"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَلْبِسُونَ",
    "وَإِلَٰهُكُمْ",
    "أُخْرِجُوا",
    "فَقَاتِلُوا"
   ],
   "a": 1,
   "why": "The ayah reads: وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ ۖ لَا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ",
   "src": "Quran 2:163",
   "itemId": "quran-2-163-complete",
   "section": "surah-2",
   "ar": "ـــــــ إِلَٰهٌ وَاحِدٌ ۖ لَا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-8"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Az-Zalzalah",
    "At-Tahrim",
    "Al-Falaq"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:163",
   "itemId": "quran-2-163-surah",
   "section": "surah-2",
   "ar": "وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ ۖ لَا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-8"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qasas",
    "Yunus",
    "Al-Baqarah",
    "Al-A'la"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:164",
   "itemId": "quran-2-164-surah",
   "section": "surah-2",
   "ar": "إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ وَالْفُلْكِ الَّتِي تَجْرِي فِي الْبَحْرِ بِمَا يَنْفَعُ النَّاسَ وَمَا أَنْزَلَ اللَّهُ مِنَ السَّمَاءِ مِنْ مَاءٍ فَأَحْيَا بِهِ الْأَرْضَ بَعْدَ مَوْتِهَا وَبَثَّ فِيهَا مِنْ كُلِّ دَابَّةٍ وَتَصْرِيفِ الرِّيَاحِ وَالسَّحَابِ الْمُسَخَّرِ بَيْنَ السَّمَاءِ وَالْأَرْضِ لَآيَاتٍ لِقَوْمٍ يَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-8"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "At-Taghabun",
    "Al-Kahf",
    "An-Nur"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:165",
   "itemId": "quran-2-165-surah",
   "section": "surah-2",
   "ar": "وَمِنَ النَّاسِ مَنْ يَتَّخِذُ مِنْ دُونِ اللَّهِ أَنْدَادًا يُحِبُّونَهُمْ كَحُبِّ اللَّهِ ۖ وَالَّذِينَ آمَنُوا أَشَدُّ حُبًّا لِلَّهِ ۗ وَلَوْ يَرَى الَّذِينَ ظَلَمُوا إِذْ يَرَوْنَ الْعَذَابَ أَنَّ الْقُوَّةَ لِلَّهِ جَمِيعًا وَأَنَّ اللَّهَ شَدِيدُ الْعَذَابِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-8"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Qadr",
    "As-Sajdah",
    "Al-Qalam"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:166",
   "itemId": "quran-2-166-surah",
   "section": "surah-2",
   "ar": "إِذْ تَبَرَّأَ الَّذِينَ اتُّبِعُوا مِنَ الَّذِينَ اتَّبَعُوا وَرَأَوُا الْعَذَابَ وَتَقَطَّعَتْ بِهِمُ الْأَسْبَابُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-8"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "As-Saffat",
    "Al-Baqarah",
    "An-Naba",
    "Al-Humazah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:167",
   "itemId": "quran-2-167-surah",
   "section": "surah-2",
   "ar": "وَقَالَ الَّذِينَ اتَّبَعُوا لَوْ أَنَّ لَنَا كَرَّةً فَنَتَبَرَّأَ مِنْهُمْ كَمَا تَبَرَّءُوا مِنَّا ۗ كَذَٰلِكَ يُرِيهِمُ اللَّهُ أَعْمَالَهُمْ حَسَرَاتٍ عَلَيْهِمْ ۖ وَمَا هُمْ بِخَارِجِينَ مِنَ النَّارِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-8"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Luqman",
    "Ad-Dukhan",
    "Al-Jathiyah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:168",
   "itemId": "quran-2-168-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا النَّاسُ كُلُوا مِمَّا فِي الْأَرْضِ حَلَالًا طَيِّبًا وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ ۚ إِنَّهُ لَكُمْ عَدُوٌّ مُبِينٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-9"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qiyamah",
    "As-Sajdah",
    "Al-Baqarah",
    "Ad-Dukhan"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:169",
   "itemId": "quran-2-169-surah",
   "section": "surah-2",
   "ar": "إِنَّمَا يَأْمُرُكُمْ بِالسُّوءِ وَالْفَحْشَاءِ وَأَنْ تَقُولُوا عَلَى اللَّهِ مَا لَا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-9"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Masad",
    "Al-Baqarah",
    "Muhammad",
    "Al-A'la"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:17",
   "itemId": "quran-2-17-surah",
   "section": "surah-2",
   "ar": "مَثَلُهُمْ كَمَثَلِ الَّذِي اسْتَوْقَدَ نَارًا فَلَمَّا أَضَاءَتْ مَا حَوْلَهُ ذَهَبَ اللَّهُ بِنُورِهِمْ وَتَرَكَهُمْ فِي ظُلُمَاتٍ لَا يُبْصِرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-9"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Maryam",
    "Al-Hadid",
    "Al-Baqarah",
    "Al-Qiyamah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:170",
   "itemId": "quran-2-170-surah",
   "section": "surah-2",
   "ar": "وَإِذَا قِيلَ لَهُمُ اتَّبِعُوا مَا أَنْزَلَ اللَّهُ قَالُوا بَلْ نَتَّبِعُ مَا أَلْفَيْنَا عَلَيْهِ آبَاءَنَا ۗ أَوَلَوْ كَانَ آبَاؤُهُمْ لَا يَعْقِلُونَ شَيْئًا وَلَا يَهْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-9"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fajr",
    "Al-Balad",
    "Al-Ahzab",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:171",
   "itemId": "quran-2-171-surah",
   "section": "surah-2",
   "ar": "وَمَثَلُ الَّذِينَ كَفَرُوا كَمَثَلِ الَّذِي يَنْعِقُ بِمَا لَا يَسْمَعُ إِلَّا دُعَاءً وَنِدَاءً ۚ صُمٌّ بُكْمٌ عُمْيٌ فَهُمْ لَا يَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-9"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qadr",
    "Al-Baqarah",
    "Al-Ma'un",
    "Al-Mulk"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:172",
   "itemId": "quran-2-172-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا كُلُوا مِنْ طَيِّبَاتِ مَا رَزَقْنَاكُمْ وَاشْكُرُوا لِلَّهِ إِنْ كُنْتُمْ إِيَّاهُ تَعْبُدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-9"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-A'la",
    "An-Nahl",
    "Al-Baqarah",
    "Al-Muzzammil"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:173",
   "itemId": "quran-2-173-surah",
   "section": "surah-2",
   "ar": "إِنَّمَا حَرَّمَ عَلَيْكُمُ الْمَيْتَةَ وَالدَّمَ وَلَحْمَ الْخِنْزِيرِ وَمَا أُهِلَّ بِهِ لِغَيْرِ اللَّهِ ۖ فَمَنِ اضْطُرَّ غَيْرَ بَاغٍ وَلَا عَادٍ فَلَا إِثْمَ عَلَيْهِ ۚ إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-9"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Takathur",
    "At-Talaq",
    "Al-A'la",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:174",
   "itemId": "quran-2-174-surah",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ يَكْتُمُونَ مَا أَنْزَلَ اللَّهُ مِنَ الْكِتَابِ وَيَشْتَرُونَ بِهِ ثَمَنًا قَلِيلًا ۙ أُولَٰئِكَ مَا يَأْكُلُونَ فِي بُطُونِهِمْ إِلَّا النَّارَ وَلَا يُكَلِّمُهُمُ اللَّهُ يَوْمَ الْقِيَامَةِ وَلَا يُزَكِّيهِمْ وَلَهُمْ عَذَابٌ أَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-9"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Najm",
    "Ar-Rahman",
    "Al-Baqarah",
    "Al-Ma'un"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:175",
   "itemId": "quran-2-175-surah",
   "section": "surah-2",
   "ar": "أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الضَّلَالَةَ بِالْهُدَىٰ وَالْعَذَابَ بِالْمَغْفِرَةِ ۚ فَمَا أَصْبَرَهُمْ عَلَى النَّارِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-9"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Hashr",
    "Al-Baqarah",
    "Az-Zalzalah",
    "As-Sajdah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:176",
   "itemId": "quran-2-176-surah",
   "section": "surah-2",
   "ar": "ذَٰلِكَ بِأَنَّ اللَّهَ نَزَّلَ الْكِتَابَ بِالْحَقِّ ۗ وَإِنَّ الَّذِينَ اخْتَلَفُوا فِي الْكِتَابِ لَفِي شِقَاقٍ بَعِيدٍ",
   "science": "quran",
   "game": "quran-surah-2-beginner-9"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Muzzammil",
    "Ad-Dukhan",
    "At-Tawbah",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:177",
   "itemId": "quran-2-177-surah",
   "section": "surah-2",
   "ar": "۞ لَيْسَ الْبِرَّ أَنْ تُوَلُّوا وُجُوهَكُمْ قِبَلَ الْمَشْرِقِ وَالْمَغْرِبِ وَلَٰكِنَّ الْبِرَّ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَالْمَلَائِكَةِ وَالْكِتَابِ وَالنَّبِيِّينَ وَآتَى الْمَالَ عَلَىٰ حُبِّهِ ذَوِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينَ وَابْنَ السَّبِيلِ وَالسَّائِلِينَ وَفِي الرِّقَابِ وَأَقَامَ الصَّلَاةَ وَآتَى الزَّكَاةَ وَالْمُوفُونَ بِعَهْدِهِمْ إِذَا عَاهَدُوا ۖ وَالصَّابِرِينَ فِي الْبَأْسَاءِ وَالضَّرَّاءِ وَحِينَ الْبَأْسِ ۗ أُولَٰئِكَ الَّذِينَ صَدَقُوا ۖ وَأُولَٰئِكَ هُمُ الْمُتَّقُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-10"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-'Alaq",
    "Al-Mutaffifin",
    "Al-Baqarah",
    "Luqman"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:178",
   "itemId": "quran-2-178-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الْقِصَاصُ فِي الْقَتْلَى ۖ الْحُرُّ بِالْحُرِّ وَالْعَبْدُ بِالْعَبْدِ وَالْأُنْثَىٰ بِالْأُنْثَىٰ ۚ فَمَنْ عُفِيَ لَهُ مِنْ أَخِيهِ شَيْءٌ فَاتِّبَاعٌ بِالْمَعْرُوفِ وَأَدَاءٌ إِلَيْهِ بِإِحْسَانٍ ۗ ذَٰلِكَ تَخْفِيفٌ مِنْ رَبِّكُمْ وَرَحْمَةٌ ۗ فَمَنِ اعْتَدَىٰ بَعْدَ ذَٰلِكَ فَلَهُ عَذَابٌ أَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-10"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يُرِيدَانِ",
    "الْأَلْبَابِ",
    "أَمْوَالُنَا",
    "يُضِلُّونَهُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: وَلَكُمْ فِي الْقِصَاصِ حَيَاةٌ يَا أُولِي الْأَلْبَابِ لَعَلَّكُمْ تَتَّقُونَ",
   "src": "Quran 2:179",
   "itemId": "quran-2-179-complete",
   "section": "surah-2",
   "ar": "وَلَكُمْ فِي الْقِصَاصِ حَيَاةٌ يَا أُولِي ـــــــ لَعَلَّكُمْ تَتَّقُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-10"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Insan",
    "An-Najm",
    "Al-Baqarah",
    "Ash-Shu'ara"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:179",
   "itemId": "quran-2-179-surah",
   "section": "surah-2",
   "ar": "وَلَكُمْ فِي الْقِصَاصِ حَيَاةٌ يَا أُولِي الْأَلْبَابِ لَعَلَّكُمْ تَتَّقُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-10"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَرْجِعُونَ",
    "أَعْمَالُنَا",
    "الْبَالِغَةُ",
    "قَلِيلُونَ"
   ],
   "a": 0,
   "why": "The ayah reads: صُمٌّ بُكْمٌ عُمْيٌ فَهُمْ لَا يَرْجِعُونَ",
   "src": "Quran 2:18",
   "itemId": "quran-2-18-complete",
   "section": "surah-2",
   "ar": "صُمٌّ بُكْمٌ عُمْيٌ فَهُمْ لَا ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-10"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Adh-Dhariyat",
    "At-Takwir",
    "At-Talaq"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:18",
   "itemId": "quran-2-18-surah",
   "section": "surah-2",
   "ar": "صُمٌّ بُكْمٌ عُمْيٌ فَهُمْ لَا يَرْجِعُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-10"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-'Ankabut",
    "Al-Hujurat",
    "Ash-Shuraa"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:180",
   "itemId": "quran-2-180-surah",
   "section": "surah-2",
   "ar": "كُتِبَ عَلَيْكُمْ إِذَا حَضَرَ أَحَدَكُمُ الْمَوْتُ إِنْ تَرَكَ خَيْرًا الْوَصِيَّةُ لِلْوَالِدَيْنِ وَالْأَقْرَبِينَ بِالْمَعْرُوفِ ۖ حَقًّا عَلَى الْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-10"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qasas",
    "Al-Baqarah",
    "Al-Hajj",
    "Ar-Rahman"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:181",
   "itemId": "quran-2-181-surah",
   "section": "surah-2",
   "ar": "فَمَنْ بَدَّلَهُ بَعْدَمَا سَمِعَهُ فَإِنَّمَا إِثْمُهُ عَلَى الَّذِينَ يُبَدِّلُونَهُ ۚ إِنَّ اللَّهَ سَمِيعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-10"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Saba",
    "Al-Baqarah",
    "At-Takathur",
    "An-Naml"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:182",
   "itemId": "quran-2-182-surah",
   "section": "surah-2",
   "ar": "فَمَنْ خَافَ مِنْ مُوصٍ جَنَفًا أَوْ إِثْمًا فَأَصْلَحَ بَيْنَهُمْ فَلَا إِثْمَ عَلَيْهِ ۚ إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-10"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-A'la",
    "Al-Fath",
    "Al-'Asr",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:183",
   "itemId": "quran-2-183-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-10"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Talaq",
    "An-Nazi'at",
    "Al-Qasas",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:184",
   "itemId": "quran-2-184-surah",
   "section": "surah-2",
   "ar": "أَيَّامًا مَعْدُودَاتٍ ۚ فَمَنْ كَانَ مِنْكُمْ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ ۚ وَعَلَى الَّذِينَ يُطِيقُونَهُ فِدْيَةٌ طَعَامُ مِسْكِينٍ ۖ فَمَنْ تَطَوَّعَ خَيْرًا فَهُوَ خَيْرٌ لَهُ ۚ وَأَنْ تَصُومُوا خَيْرٌ لَكُمْ ۖ إِنْ كُنْتُمْ تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-11"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-An'am",
    "Al-Kafirun",
    "Al-Mujadila",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:185",
   "itemId": "quran-2-185-surah",
   "section": "surah-2",
   "ar": "شَهْرُ رَمَضَانَ الَّذِي أُنْزِلَ فِيهِ الْقُرْآنُ هُدًى لِلنَّاسِ وَبَيِّنَاتٍ مِنَ الْهُدَىٰ وَالْفُرْقَانِ ۚ فَمَنْ شَهِدَ مِنْكُمُ الشَّهْرَ فَلْيَصُمْهُ ۖ وَمَنْ كَانَ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ ۗ يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ وَلِتُكْمِلُوا الْعِدَّةَ وَلِتُكَبِّرُوا اللَّهَ عَلَىٰ مَا هَدَاكُمْ وَلَعَلَّكُمْ تَشْكُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-11"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Hashr",
    "Al-Baqarah",
    "Fatir",
    "Al-Humazah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:186",
   "itemId": "quran-2-186-surah",
   "section": "surah-2",
   "ar": "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-11"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Hijr",
    "Al-Baqarah",
    "An-Nur",
    "Ash-Shams"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:187",
   "itemId": "quran-2-187-surah",
   "section": "surah-2",
   "ar": "أُحِلَّ لَكُمْ لَيْلَةَ الصِّيَامِ الرَّفَثُ إِلَىٰ نِسَائِكُمْ ۚ هُنَّ لِبَاسٌ لَكُمْ وَأَنْتُمْ لِبَاسٌ لَهُنَّ ۗ عَلِمَ اللَّهُ أَنَّكُمْ كُنْتُمْ تَخْتَانُونَ أَنْفُسَكُمْ فَتَابَ عَلَيْكُمْ وَعَفَا عَنْكُمْ ۖ فَالْآنَ بَاشِرُوهُنَّ وَابْتَغُوا مَا كَتَبَ اللَّهُ لَكُمْ ۚ وَكُلُوا وَاشْرَبُوا حَتَّىٰ يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ ۖ ثُمَّ أَتِمُّوا الصِّيَامَ إِلَى اللَّيْلِ ۚ وَلَا تُبَاشِرُوهُنَّ وَأَنْتُمْ عَاكِفُونَ فِي الْمَسَاجِدِ ۗ تِلْكَ حُدُودُ اللَّهِ فَلَا تَقْرَبُوهَا ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ آيَاتِهِ لِلنَّاسِ لَعَلَّهُمْ يَتَّقُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-11"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Infitar",
    "Al-Baqarah",
    "An-Nazi'at",
    "Az-Zalzalah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:188",
   "itemId": "quran-2-188-surah",
   "section": "surah-2",
   "ar": "وَلَا تَأْكُلُوا أَمْوَالَكُمْ بَيْنَكُمْ بِالْبَاطِلِ وَتُدْلُوا بِهَا إِلَى الْحُكَّامِ لِتَأْكُلُوا فَرِيقًا مِنْ أَمْوَالِ النَّاسِ بِالْإِثْمِ وَأَنْتُمْ تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-11"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Takathur",
    "At-Talaq",
    "Al-'Asr",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:189",
   "itemId": "quran-2-189-surah",
   "section": "surah-2",
   "ar": "۞ يَسْأَلُونَكَ عَنِ الْأَهِلَّةِ ۖ قُلْ هِيَ مَوَاقِيتُ لِلنَّاسِ وَالْحَجِّ ۗ وَلَيْسَ الْبِرُّ بِأَنْ تَأْتُوا الْبُيُوتَ مِنْ ظُهُورِهَا وَلَٰكِنَّ الْبِرَّ مَنِ اتَّقَىٰ ۗ وَأْتُوا الْبُيُوتَ مِنْ أَبْوَابِهَا ۚ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-11"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Takathur",
    "Al-Jathiyah",
    "Al-A'la",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:19",
   "itemId": "quran-2-19-surah",
   "section": "surah-2",
   "ar": "أَوْ كَصَيِّبٍ مِنَ السَّمَاءِ فِيهِ ظُلُمَاتٌ وَرَعْدٌ وَبَرْقٌ يَجْعَلُونَ أَصَابِعَهُمْ فِي آذَانِهِمْ مِنَ الصَّوَاعِقِ حَذَرَ الْمَوْتِ ۚ وَاللَّهُ مُحِيطٌ بِالْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-11"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Quraysh",
    "Al-Jumu'ah",
    "Ad-Duhaa"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:190",
   "itemId": "quran-2-190-surah",
   "section": "surah-2",
   "ar": "وَقَاتِلُوا فِي سَبِيلِ اللَّهِ الَّذِينَ يُقَاتِلُونَكُمْ وَلَا تَعْتَدُوا ۚ إِنَّ اللَّهَ لَا يُحِبُّ الْمُعْتَدِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-11"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ghafir",
    "Az-Zumar",
    "Al-Mutaffifin",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:191",
   "itemId": "quran-2-191-surah",
   "section": "surah-2",
   "ar": "وَاقْتُلُوهُمْ حَيْثُ ثَقِفْتُمُوهُمْ وَأَخْرِجُوهُمْ مِنْ حَيْثُ أَخْرَجُوكُمْ ۚ وَالْفِتْنَةُ أَشَدُّ مِنَ الْقَتْلِ ۚ وَلَا تُقَاتِلُوهُمْ عِنْدَ الْمَسْجِدِ الْحَرَامِ حَتَّىٰ يُقَاتِلُوكُمْ فِيهِ ۖ فَإِنْ قَاتَلُوكُمْ فَاقْتُلُوهُمْ ۗ كَذَٰلِكَ جَزَاءُ الْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-11"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْقَيِّمَةِ",
    "انْتَهَوْا",
    "الْقَوْلُ",
    "كَفَّارَةٌ"
   ],
   "a": 1,
   "why": "The ayah reads: فَإِنِ انْتَهَوْا فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "src": "Quran 2:192",
   "itemId": "quran-2-192-complete",
   "section": "surah-2",
   "ar": "فَإِنِ ـــــــ فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-11"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Bayyinah",
    "Fatir",
    "At-Talaq",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:192",
   "itemId": "quran-2-192-surah",
   "section": "surah-2",
   "ar": "فَإِنِ انْتَهَوْا فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-12"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ma'idah",
    "Al-Qiyamah",
    "Al-Baqarah",
    "Al-Inshiqaq"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:193",
   "itemId": "quran-2-193-surah",
   "section": "surah-2",
   "ar": "وَقَاتِلُوهُمْ حَتَّىٰ لَا تَكُونَ فِتْنَةٌ وَيَكُونَ الدِّينُ لِلَّهِ ۖ فَإِنِ انْتَهَوْا فَلَا عُدْوَانَ إِلَّا عَلَى الظَّالِمِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-12"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Mujadila",
    "As-Saff",
    "Al-Jinn"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:194",
   "itemId": "quran-2-194-surah",
   "section": "surah-2",
   "ar": "الشَّهْرُ الْحَرَامُ بِالشَّهْرِ الْحَرَامِ وَالْحُرُمَاتُ قِصَاصٌ ۚ فَمَنِ اعْتَدَىٰ عَلَيْكُمْ فَاعْتَدُوا عَلَيْهِ بِمِثْلِ مَا اعْتَدَىٰ عَلَيْكُمْ ۚ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ مَعَ الْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-12"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Hujurat",
    "At-Takwir",
    "Nuh"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:195",
   "itemId": "quran-2-195-surah",
   "section": "surah-2",
   "ar": "وَأَنْفِقُوا فِي سَبِيلِ اللَّهِ وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ ۛ وَأَحْسِنُوا ۛ إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-12"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qiyamah",
    "Al-Falaq",
    "Al-Hujurat",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:196",
   "itemId": "quran-2-196-surah",
   "section": "surah-2",
   "ar": "وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ ۚ فَإِنْ أُحْصِرْتُمْ فَمَا اسْتَيْسَرَ مِنَ الْهَدْيِ ۖ وَلَا تَحْلِقُوا رُءُوسَكُمْ حَتَّىٰ يَبْلُغَ الْهَدْيُ مَحِلَّهُ ۚ فَمَنْ كَانَ مِنْكُمْ مَرِيضًا أَوْ بِهِ أَذًى مِنْ رَأْسِهِ فَفِدْيَةٌ مِنْ صِيَامٍ أَوْ صَدَقَةٍ أَوْ نُسُكٍ ۚ فَإِذَا أَمِنْتُمْ فَمَنْ تَمَتَّعَ بِالْعُمْرَةِ إِلَى الْحَجِّ فَمَا اسْتَيْسَرَ مِنَ الْهَدْيِ ۚ فَمَنْ لَمْ يَجِدْ فَصِيَامُ ثَلَاثَةِ أَيَّامٍ فِي الْحَجِّ وَسَبْعَةٍ إِذَا رَجَعْتُمْ ۗ تِلْكَ عَشَرَةٌ كَامِلَةٌ ۗ ذَٰلِكَ لِمَنْ لَمْ يَكُنْ أَهْلُهُ حَاضِرِي الْمَسْجِدِ الْحَرَامِ ۚ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ شَدِيدُ الْعِقَابِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-12"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Muhammad",
    "Al-Baqarah",
    "An-Nahl",
    "An-Naml"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:197",
   "itemId": "quran-2-197-surah",
   "section": "surah-2",
   "ar": "الْحَجُّ أَشْهُرٌ مَعْلُومَاتٌ ۚ فَمَنْ فَرَضَ فِيهِنَّ الْحَجَّ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ ۗ وَمَا تَفْعَلُوا مِنْ خَيْرٍ يَعْلَمْهُ اللَّهُ ۗ وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَىٰ ۚ وَاتَّقُونِ يَا أُولِي الْأَلْبَابِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-12"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Taghabun",
    "Ibrahim",
    "Al-'Adiyat",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:198",
   "itemId": "quran-2-198-surah",
   "section": "surah-2",
   "ar": "لَيْسَ عَلَيْكُمْ جُنَاحٌ أَنْ تَبْتَغُوا فَضْلًا مِنْ رَبِّكُمْ ۚ فَإِذَا أَفَضْتُمْ مِنْ عَرَفَاتٍ فَاذْكُرُوا اللَّهَ عِنْدَ الْمَشْعَرِ الْحَرَامِ ۖ وَاذْكُرُوهُ كَمَا هَدَاكُمْ وَإِنْ كُنْتُمْ مِنْ قَبْلِهِ لَمِنَ الضَّالِّينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-12"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Nas",
    "Al-Masad",
    "Ash-Shams",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:199",
   "itemId": "quran-2-199-surah",
   "section": "surah-2",
   "ar": "ثُمَّ أَفِيضُوا مِنْ حَيْثُ أَفَاضَ النَّاسُ وَاسْتَغْفِرُوا اللَّهَ ۚ إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-12"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بُيُوتِكُمْ",
    "يُطِيعُكُمْ",
    "وَيَقْبِضْنَ",
    "لِلْمُتَّقِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ",
   "src": "Quran 2:2",
   "itemId": "quran-2-2-complete",
   "section": "surah-2",
   "ar": "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-12"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Infitar",
    "At-Talaq",
    "Yunus",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:2",
   "itemId": "quran-2-2-surah",
   "section": "surah-2",
   "ar": "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-12"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Kafirun",
    "Ash-Shams",
    "Al-Jinn",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:20",
   "itemId": "quran-2-20-surah",
   "section": "surah-2",
   "ar": "يَكَادُ الْبَرْقُ يَخْطَفُ أَبْصَارَهُمْ ۖ كُلَّمَا أَضَاءَ لَهُمْ مَشَوْا فِيهِ وَإِذَا أَظْلَمَ عَلَيْهِمْ قَامُوا ۚ وَلَوْ شَاءَ اللَّهُ لَذَهَبَ بِسَمْعِهِمْ وَأَبْصَارِهِمْ ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-13"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Hijr",
    "Saba",
    "'Abasa"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:200",
   "itemId": "quran-2-200-surah",
   "section": "surah-2",
   "ar": "فَإِذَا قَضَيْتُمْ مَنَاسِكَكُمْ فَاذْكُرُوا اللَّهَ كَذِكْرِكُمْ آبَاءَكُمْ أَوْ أَشَدَّ ذِكْرًا ۗ فَمِنَ النَّاسِ مَنْ يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا وَمَا لَهُ فِي الْآخِرَةِ مِنْ خَلَاقٍ",
   "science": "quran",
   "game": "quran-surah-2-beginner-13"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Naml",
    "Al-Mu'minun",
    "An-Naba",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:201",
   "itemId": "quran-2-201-surah",
   "section": "surah-2",
   "ar": "وَمِنْهُمْ مَنْ يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-13"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "مَلَكُوتِ",
    "الْحِسَابِ",
    "الْعُقَدِ",
    "وَسَنَزِيدُ"
   ],
   "a": 1,
   "why": "The ayah reads: أُولَٰئِكَ لَهُمْ نَصِيبٌ مِمَّا كَسَبُوا ۚ وَاللَّهُ سَرِيعُ الْحِسَابِ",
   "src": "Quran 2:202",
   "itemId": "quran-2-202-complete",
   "section": "surah-2",
   "ar": "أُولَٰئِكَ لَهُمْ نَصِيبٌ مِمَّا كَسَبُوا ۚ وَاللَّهُ سَرِيعُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-13"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Az-Zukhruf",
    "Ash-Sharh",
    "'Abasa"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:202",
   "itemId": "quran-2-202-surah",
   "section": "surah-2",
   "ar": "أُولَٰئِكَ لَهُمْ نَصِيبٌ مِمَّا كَسَبُوا ۚ وَاللَّهُ سَرِيعُ الْحِسَابِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-13"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Muzzammil",
    "Al-Baqarah",
    "Al-'Ankabut",
    "An-Nur"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:203",
   "itemId": "quran-2-203-surah",
   "section": "surah-2",
   "ar": "۞ وَاذْكُرُوا اللَّهَ فِي أَيَّامٍ مَعْدُودَاتٍ ۚ فَمَنْ تَعَجَّلَ فِي يَوْمَيْنِ فَلَا إِثْمَ عَلَيْهِ وَمَنْ تَأَخَّرَ فَلَا إِثْمَ عَلَيْهِ ۚ لِمَنِ اتَّقَىٰ ۗ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّكُمْ إِلَيْهِ تُحْشَرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-13"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qalam",
    "Yusuf",
    "Al-Baqarah",
    "Al-Jathiyah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:204",
   "itemId": "quran-2-204-surah",
   "section": "surah-2",
   "ar": "وَمِنَ النَّاسِ مَنْ يُعْجِبُكَ قَوْلُهُ فِي الْحَيَاةِ الدُّنْيَا وَيُشْهِدُ اللَّهَ عَلَىٰ مَا فِي قَلْبِهِ وَهُوَ أَلَدُّ الْخِصَامِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-13"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "At-Tariq",
    "Al-'Alaq",
    "Nuh"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:205",
   "itemId": "quran-2-205-surah",
   "section": "surah-2",
   "ar": "وَإِذَا تَوَلَّىٰ سَعَىٰ فِي الْأَرْضِ لِيُفْسِدَ فِيهَا وَيُهْلِكَ الْحَرْثَ وَالنَّسْلَ ۗ وَاللَّهُ لَا يُحِبُّ الْفَسَادَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-13"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "As-Sajdah",
    "Al-Baqarah",
    "Az-Zukhruf",
    "Al-Mutaffifin"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:206",
   "itemId": "quran-2-206-surah",
   "section": "surah-2",
   "ar": "وَإِذَا قِيلَ لَهُ اتَّقِ اللَّهَ أَخَذَتْهُ الْعِزَّةُ بِالْإِثْمِ ۚ فَحَسْبُهُ جَهَنَّمُ ۚ وَلَبِئْسَ الْمِهَادُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-13"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "As-Sajdah",
    "Ash-Sharh",
    "Al-Baqarah",
    "Muhammad"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:207",
   "itemId": "quran-2-207-surah",
   "section": "surah-2",
   "ar": "وَمِنَ النَّاسِ مَنْ يَشْرِي نَفْسَهُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ ۗ وَاللَّهُ رَءُوفٌ بِالْعِبَادِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-13"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fil",
    "Al-Masad",
    "Al-'Asr",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:208",
   "itemId": "quran-2-208-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا ادْخُلُوا فِي السِّلْمِ كَافَّةً وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ ۚ إِنَّهُ لَكُمْ عَدُوٌّ مُبِينٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-14"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fath",
    "Al-Baqarah",
    "At-Takwir",
    "Al-Kawthar"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:209",
   "itemId": "quran-2-209-surah",
   "section": "surah-2",
   "ar": "فَإِنْ زَلَلْتُمْ مِنْ بَعْدِ مَا جَاءَتْكُمُ الْبَيِّنَاتُ فَاعْلَمُوا أَنَّ اللَّهَ عَزِيزٌ حَكِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-14"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Muhammad",
    "Al-A'la",
    "Al-Baqarah",
    "Al-Qari'ah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:21",
   "itemId": "quran-2-21-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا النَّاسُ اعْبُدُوا رَبَّكُمُ الَّذِي خَلَقَكُمْ وَالَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-14"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Balad",
    "Sad",
    "Al-Hijr"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:210",
   "itemId": "quran-2-210-surah",
   "section": "surah-2",
   "ar": "هَلْ يَنْظُرُونَ إِلَّا أَنْ يَأْتِيَهُمُ اللَّهُ فِي ظُلَلٍ مِنَ الْغَمَامِ وَالْمَلَائِكَةُ وَقُضِيَ الْأَمْرُ ۚ وَإِلَى اللَّهِ تُرْجَعُ الْأُمُورُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-14"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "An-Nasr",
    "An-Naml",
    "Muhammad"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:211",
   "itemId": "quran-2-211-surah",
   "section": "surah-2",
   "ar": "سَلْ بَنِي إِسْرَائِيلَ كَمْ آتَيْنَاهُمْ مِنْ آيَةٍ بَيِّنَةٍ ۗ وَمَنْ يُبَدِّلْ نِعْمَةَ اللَّهِ مِنْ بَعْدِ مَا جَاءَتْهُ فَإِنَّ اللَّهَ شَدِيدُ الْعِقَابِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-14"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Hud",
    "As-Saffat",
    "Al-Mursalat"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:212",
   "itemId": "quran-2-212-surah",
   "section": "surah-2",
   "ar": "زُيِّنَ لِلَّذِينَ كَفَرُوا الْحَيَاةُ الدُّنْيَا وَيَسْخَرُونَ مِنَ الَّذِينَ آمَنُوا ۘ وَالَّذِينَ اتَّقَوْا فَوْقَهُمْ يَوْمَ الْقِيَامَةِ ۗ وَاللَّهُ يَرْزُقُ مَنْ يَشَاءُ بِغَيْرِ حِسَابٍ",
   "science": "quran",
   "game": "quran-surah-2-beginner-14"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Mursalat",
    "Ad-Dukhan",
    "Al-Baqarah",
    "Al-Qalam"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:213",
   "itemId": "quran-2-213-surah",
   "section": "surah-2",
   "ar": "كَانَ النَّاسُ أُمَّةً وَاحِدَةً فَبَعَثَ اللَّهُ النَّبِيِّينَ مُبَشِّرِينَ وَمُنْذِرِينَ وَأَنْزَلَ مَعَهُمُ الْكِتَابَ بِالْحَقِّ لِيَحْكُمَ بَيْنَ النَّاسِ فِيمَا اخْتَلَفُوا فِيهِ ۚ وَمَا اخْتَلَفَ فِيهِ إِلَّا الَّذِينَ أُوتُوهُ مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَاتُ بَغْيًا بَيْنَهُمْ ۖ فَهَدَى اللَّهُ الَّذِينَ آمَنُوا لِمَا اخْتَلَفُوا فِيهِ مِنَ الْحَقِّ بِإِذْنِهِ ۗ وَاللَّهُ يَهْدِي مَنْ يَشَاءُ إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ",
   "science": "quran",
   "game": "quran-surah-2-beginner-14"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "'Abasa",
    "Al-Isra",
    "Al-Baqarah",
    "Al-Kafirun"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:214",
   "itemId": "quran-2-214-surah",
   "section": "surah-2",
   "ar": "أَمْ حَسِبْتُمْ أَنْ تَدْخُلُوا الْجَنَّةَ وَلَمَّا يَأْتِكُمْ مَثَلُ الَّذِينَ خَلَوْا مِنْ قَبْلِكُمْ ۖ مَسَّتْهُمُ الْبَأْسَاءُ وَالضَّرَّاءُ وَزُلْزِلُوا حَتَّىٰ يَقُولَ الرَّسُولُ وَالَّذِينَ آمَنُوا مَعَهُ مَتَىٰ نَصْرُ اللَّهِ ۗ أَلَا إِنَّ نَصْرَ اللَّهِ قَرِيبٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-14"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "As-Saff",
    "Al-Qamar",
    "Al-Muddaththir"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:215",
   "itemId": "quran-2-215-surah",
   "section": "surah-2",
   "ar": "يَسْأَلُونَكَ مَاذَا يُنْفِقُونَ ۖ قُلْ مَا أَنْفَقْتُمْ مِنْ خَيْرٍ فَلِلْوَالِدَيْنِ وَالْأَقْرَبِينَ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَابْنِ السَّبِيلِ ۗ وَمَا تَفْعَلُوا مِنْ خَيْرٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-14"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Anbya",
    "Al-Infitar",
    "Saba",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:216",
   "itemId": "quran-2-216-surah",
   "section": "surah-2",
   "ar": "كُتِبَ عَلَيْكُمُ الْقِتَالُ وَهُوَ كُرْهٌ لَكُمْ ۖ وَعَسَىٰ أَنْ تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَكُمْ ۖ وَعَسَىٰ أَنْ تُحِبُّوا شَيْئًا وَهُوَ شَرٌّ لَكُمْ ۗ وَاللَّهُ يَعْلَمُ وَأَنْتُمْ لَا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-14"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Maryam",
    "Al-Hijr",
    "An-Naba",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:217",
   "itemId": "quran-2-217-surah",
   "section": "surah-2",
   "ar": "يَسْأَلُونَكَ عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ ۖ قُلْ قِتَالٌ فِيهِ كَبِيرٌ ۖ وَصَدٌّ عَنْ سَبِيلِ اللَّهِ وَكُفْرٌ بِهِ وَالْمَسْجِدِ الْحَرَامِ وَإِخْرَاجُ أَهْلِهِ مِنْهُ أَكْبَرُ عِنْدَ اللَّهِ ۚ وَالْفِتْنَةُ أَكْبَرُ مِنَ الْقَتْلِ ۗ وَلَا يَزَالُونَ يُقَاتِلُونَكُمْ حَتَّىٰ يَرُدُّوكُمْ عَنْ دِينِكُمْ إِنِ اسْتَطَاعُوا ۚ وَمَنْ يَرْتَدِدْ مِنْكُمْ عَنْ دِينِهِ فَيَمُتْ وَهُوَ كَافِرٌ فَأُولَٰئِكَ حَبِطَتْ أَعْمَالُهُمْ فِي الدُّنْيَا وَالْآخِرَةِ ۖ وَأُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-15"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Fussilat",
    "Al-Balad",
    "Qaf"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:218",
   "itemId": "quran-2-218-surah",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ آمَنُوا وَالَّذِينَ هَاجَرُوا وَجَاهَدُوا فِي سَبِيلِ اللَّهِ أُولَٰئِكَ يَرْجُونَ رَحْمَتَ اللَّهِ ۚ وَاللَّهُ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-15"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ikhlas",
    "Al-Baqarah",
    "Al-Buruj",
    "Ash-Shu'ara"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:219",
   "itemId": "quran-2-219-surah",
   "section": "surah-2",
   "ar": "۞ يَسْأَلُونَكَ عَنِ الْخَمْرِ وَالْمَيْسِرِ ۖ قُلْ فِيهِمَا إِثْمٌ كَبِيرٌ وَمَنَافِعُ لِلنَّاسِ وَإِثْمُهُمَا أَكْبَرُ مِنْ نَفْعِهِمَا ۗ وَيَسْأَلُونَكَ مَاذَا يُنْفِقُونَ قُلِ الْعَفْوَ ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمُ الْآيَاتِ لَعَلَّكُمْ تَتَفَكَّرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-15"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Adh-Dhariyat",
    "At-Tahrim",
    "Al-Fajr"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:22",
   "itemId": "quran-2-22-surah",
   "section": "surah-2",
   "ar": "الَّذِي جَعَلَ لَكُمُ الْأَرْضَ فِرَاشًا وَالسَّمَاءَ بِنَاءً وَأَنْزَلَ مِنَ السَّمَاءِ مَاءً فَأَخْرَجَ بِهِ مِنَ الثَّمَرَاتِ رِزْقًا لَكُمْ ۖ فَلَا تَجْعَلُوا لِلَّهِ أَنْدَادًا وَأَنْتُمْ تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-15"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Yusuf",
    "Al-Fajr",
    "Al-Baqarah",
    "Al-Inshiqaq"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:220",
   "itemId": "quran-2-220-surah",
   "section": "surah-2",
   "ar": "فِي الدُّنْيَا وَالْآخِرَةِ ۗ وَيَسْأَلُونَكَ عَنِ الْيَتَامَىٰ ۖ قُلْ إِصْلَاحٌ لَهُمْ خَيْرٌ ۖ وَإِنْ تُخَالِطُوهُمْ فَإِخْوَانُكُمْ ۚ وَاللَّهُ يَعْلَمُ الْمُفْسِدَ مِنَ الْمُصْلِحِ ۚ وَلَوْ شَاءَ اللَّهُ لَأَعْنَتَكُمْ ۚ إِنَّ اللَّهَ عَزِيزٌ حَكِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-15"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Qaf",
    "Ali 'Imran",
    "Al-Baqarah",
    "Al-Hujurat"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:221",
   "itemId": "quran-2-221-surah",
   "section": "surah-2",
   "ar": "وَلَا تَنْكِحُوا الْمُشْرِكَاتِ حَتَّىٰ يُؤْمِنَّ ۚ وَلَأَمَةٌ مُؤْمِنَةٌ خَيْرٌ مِنْ مُشْرِكَةٍ وَلَوْ أَعْجَبَتْكُمْ ۗ وَلَا تُنْكِحُوا الْمُشْرِكِينَ حَتَّىٰ يُؤْمِنُوا ۚ وَلَعَبْدٌ مُؤْمِنٌ خَيْرٌ مِنْ مُشْرِكٍ وَلَوْ أَعْجَبَكُمْ ۗ أُولَٰئِكَ يَدْعُونَ إِلَى النَّارِ ۖ وَاللَّهُ يَدْعُو إِلَى الْجَنَّةِ وَالْمَغْفِرَةِ بِإِذْنِهِ ۖ وَيُبَيِّنُ آيَاتِهِ لِلنَّاسِ لَعَلَّهُمْ يَتَذَكَّرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-15"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Furqan",
    "Al-Baqarah",
    "As-Sajdah",
    "Al-Fajr"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:222",
   "itemId": "quran-2-222-surah",
   "section": "surah-2",
   "ar": "وَيَسْأَلُونَكَ عَنِ الْمَحِيضِ ۖ قُلْ هُوَ أَذًى فَاعْتَزِلُوا النِّسَاءَ فِي الْمَحِيضِ ۖ وَلَا تَقْرَبُوهُنَّ حَتَّىٰ يَطْهُرْنَ ۖ فَإِذَا تَطَهَّرْنَ فَأْتُوهُنَّ مِنْ حَيْثُ أَمَرَكُمُ اللَّهُ ۚ إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-15"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Taha",
    "An-Nahl",
    "Ash-Shams"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:223",
   "itemId": "quran-2-223-surah",
   "section": "surah-2",
   "ar": "نِسَاؤُكُمْ حَرْثٌ لَكُمْ فَأْتُوا حَرْثَكُمْ أَنَّىٰ شِئْتُمْ ۖ وَقَدِّمُوا لِأَنْفُسِكُمْ ۚ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّكُمْ مُلَاقُوهُ ۗ وَبَشِّرِ الْمُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-15"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Tur",
    "Al-Jathiyah",
    "Al-Baqarah",
    "As-Sajdah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:224",
   "itemId": "quran-2-224-surah",
   "section": "surah-2",
   "ar": "وَلَا تَجْعَلُوا اللَّهَ عُرْضَةً لِأَيْمَانِكُمْ أَنْ تَبَرُّوا وَتَتَّقُوا وَتُصْلِحُوا بَيْنَ النَّاسِ ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-15"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Jathiyah",
    "Al-Baqarah",
    "At-Tariq",
    "Al-Balad"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:225",
   "itemId": "quran-2-225-surah",
   "section": "surah-2",
   "ar": "لَا يُؤَاخِذُكُمُ اللَّهُ بِاللَّغْوِ فِي أَيْمَانِكُمْ وَلَٰكِنْ يُؤَاخِذُكُمْ بِمَا كَسَبَتْ قُلُوبُكُمْ ۗ وَاللَّهُ غَفُورٌ حَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-15"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Az-Zumar",
    "Al-Baqarah",
    "Ad-Dukhan",
    "Al-Hashr"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:226",
   "itemId": "quran-2-226-surah",
   "section": "surah-2",
   "ar": "لِلَّذِينَ يُؤْلُونَ مِنْ نِسَائِهِمْ تَرَبُّصُ أَرْبَعَةِ أَشْهُرٍ ۖ فَإِنْ فَاءُوا فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-16"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "طُغْيَانًا",
    "الطَّلَاقَ",
    "انْفُخُوا",
    "يُنَادِي"
   ],
   "a": 1,
   "why": "The ayah reads: وَإِنْ عَزَمُوا الطَّلَاقَ فَإِنَّ اللَّهَ سَمِيعٌ عَلِيمٌ",
   "src": "Quran 2:227",
   "itemId": "quran-2-227-complete",
   "section": "surah-2",
   "ar": "وَإِنْ عَزَمُوا ـــــــ فَإِنَّ اللَّهَ سَمِيعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-16"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Muhammad",
    "Al-Mulk",
    "Al-Baqarah",
    "Al-Mumtahanah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:227",
   "itemId": "quran-2-227-surah",
   "section": "surah-2",
   "ar": "وَإِنْ عَزَمُوا الطَّلَاقَ فَإِنَّ اللَّهَ سَمِيعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-16"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Infitar",
    "Al-Humazah",
    "Al-Balad",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:228",
   "itemId": "quran-2-228-surah",
   "section": "surah-2",
   "ar": "وَالْمُطَلَّقَاتُ يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ ثَلَاثَةَ قُرُوءٍ ۚ وَلَا يَحِلُّ لَهُنَّ أَنْ يَكْتُمْنَ مَا خَلَقَ اللَّهُ فِي أَرْحَامِهِنَّ إِنْ كُنَّ يُؤْمِنَّ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۚ وَبُعُولَتُهُنَّ أَحَقُّ بِرَدِّهِنَّ فِي ذَٰلِكَ إِنْ أَرَادُوا إِصْلَاحًا ۚ وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ ۚ وَلِلرِّجَالِ عَلَيْهِنَّ دَرَجَةٌ ۗ وَاللَّهُ عَزِيزٌ حَكِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-16"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Insan",
    "At-Takathur",
    "At-Tin"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:229",
   "itemId": "quran-2-229-surah",
   "section": "surah-2",
   "ar": "الطَّلَاقُ مَرَّتَانِ ۖ فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ ۗ وَلَا يَحِلُّ لَكُمْ أَنْ تَأْخُذُوا مِمَّا آتَيْتُمُوهُنَّ شَيْئًا إِلَّا أَنْ يَخَافَا أَلَّا يُقِيمَا حُدُودَ اللَّهِ ۖ فَإِنْ خِفْتُمْ أَلَّا يُقِيمَا حُدُودَ اللَّهِ فَلَا جُنَاحَ عَلَيْهِمَا فِيمَا افْتَدَتْ بِهِ ۗ تِلْكَ حُدُودُ اللَّهِ فَلَا تَعْتَدُوهَا ۚ وَمَنْ يَتَعَدَّ حُدُودَ اللَّهِ فَأُولَٰئِكَ هُمُ الظَّالِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-16"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Kahf",
    "Al-Baqarah",
    "Saba",
    "Muhammad"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:23",
   "itemId": "quran-2-23-surah",
   "section": "surah-2",
   "ar": "وَإِنْ كُنْتُمْ فِي رَيْبٍ مِمَّا نَزَّلْنَا عَلَىٰ عَبْدِنَا فَأْتُوا بِسُورَةٍ مِنْ مِثْلِهِ وَادْعُوا شُهَدَاءَكُمْ مِنْ دُونِ اللَّهِ إِنْ كُنْتُمْ صَادِقِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-16"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "As-Saffat",
    "Al-Buruj",
    "At-Takathur",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:230",
   "itemId": "quran-2-230-surah",
   "section": "surah-2",
   "ar": "فَإِنْ طَلَّقَهَا فَلَا تَحِلُّ لَهُ مِنْ بَعْدُ حَتَّىٰ تَنْكِحَ زَوْجًا غَيْرَهُ ۗ فَإِنْ طَلَّقَهَا فَلَا جُنَاحَ عَلَيْهِمَا أَنْ يَتَرَاجَعَا إِنْ ظَنَّا أَنْ يُقِيمَا حُدُودَ اللَّهِ ۗ وَتِلْكَ حُدُودُ اللَّهِ يُبَيِّنُهَا لِقَوْمٍ يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-16"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-An'am",
    "Al-Jumu'ah",
    "Al-Hajj",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:231",
   "itemId": "quran-2-231-surah",
   "section": "surah-2",
   "ar": "وَإِذَا طَلَّقْتُمُ النِّسَاءَ فَبَلَغْنَ أَجَلَهُنَّ فَأَمْسِكُوهُنَّ بِمَعْرُوفٍ أَوْ سَرِّحُوهُنَّ بِمَعْرُوفٍ ۚ وَلَا تُمْسِكُوهُنَّ ضِرَارًا لِتَعْتَدُوا ۚ وَمَنْ يَفْعَلْ ذَٰلِكَ فَقَدْ ظَلَمَ نَفْسَهُ ۚ وَلَا تَتَّخِذُوا آيَاتِ اللَّهِ هُزُوًا ۚ وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ وَمَا أَنْزَلَ عَلَيْكُمْ مِنَ الْكِتَابِ وَالْحِكْمَةِ يَعِظُكُمْ بِهِ ۚ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ بِكُلِّ شَيْءٍ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-16"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Fatir",
    "Al-Baqarah",
    "An-Naba",
    "At-Talaq"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:232",
   "itemId": "quran-2-232-surah",
   "section": "surah-2",
   "ar": "وَإِذَا طَلَّقْتُمُ النِّسَاءَ فَبَلَغْنَ أَجَلَهُنَّ فَلَا تَعْضُلُوهُنَّ أَنْ يَنْكِحْنَ أَزْوَاجَهُنَّ إِذَا تَرَاضَوْا بَيْنَهُمْ بِالْمَعْرُوفِ ۗ ذَٰلِكَ يُوعَظُ بِهِ مَنْ كَانَ مِنْكُمْ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۗ ذَٰلِكُمْ أَزْكَىٰ لَكُمْ وَأَطْهَرُ ۗ وَاللَّهُ يَعْلَمُ وَأَنْتُمْ لَا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-16"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Humazah",
    "Al-Fatihah",
    "Al-Isra",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:233",
   "itemId": "quran-2-233-surah",
   "section": "surah-2",
   "ar": "۞ وَالْوَالِدَاتُ يُرْضِعْنَ أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ ۖ لِمَنْ أَرَادَ أَنْ يُتِمَّ الرَّضَاعَةَ ۚ وَعَلَى الْمَوْلُودِ لَهُ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ ۚ لَا تُكَلَّفُ نَفْسٌ إِلَّا وُسْعَهَا ۚ لَا تُضَارَّ وَالِدَةٌ بِوَلَدِهَا وَلَا مَوْلُودٌ لَهُ بِوَلَدِهِ ۚ وَعَلَى الْوَارِثِ مِثْلُ ذَٰلِكَ ۗ فَإِنْ أَرَادَا فِصَالًا عَنْ تَرَاضٍ مِنْهُمَا وَتَشَاوُرٍ فَلَا جُنَاحَ عَلَيْهِمَا ۗ وَإِنْ أَرَدْتُمْ أَنْ تَسْتَرْضِعُوا أَوْلَادَكُمْ فَلَا جُنَاحَ عَلَيْكُمْ إِذَا سَلَّمْتُمْ مَا آتَيْتُمْ بِالْمَعْرُوفِ ۗ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-16"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Az-Zumar",
    "Al-Fath",
    "Al-Baqarah",
    "Al-Qasas"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:234",
   "itemId": "quran-2-234-surah",
   "section": "surah-2",
   "ar": "وَالَّذِينَ يُتَوَفَّوْنَ مِنْكُمْ وَيَذَرُونَ أَزْوَاجًا يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ أَرْبَعَةَ أَشْهُرٍ وَعَشْرًا ۖ فَإِذَا بَلَغْنَ أَجَلَهُنَّ فَلَا جُنَاحَ عَلَيْكُمْ فِيمَا فَعَلْنَ فِي أَنْفُسِهِنَّ بِالْمَعْرُوفِ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-17"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Nas",
    "Al-Baqarah",
    "Ash-Shuraa",
    "Muhammad"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:235",
   "itemId": "quran-2-235-surah",
   "section": "surah-2",
   "ar": "وَلَا جُنَاحَ عَلَيْكُمْ فِيمَا عَرَّضْتُمْ بِهِ مِنْ خِطْبَةِ النِّسَاءِ أَوْ أَكْنَنْتُمْ فِي أَنْفُسِكُمْ ۚ عَلِمَ اللَّهُ أَنَّكُمْ سَتَذْكُرُونَهُنَّ وَلَٰكِنْ لَا تُوَاعِدُوهُنَّ سِرًّا إِلَّا أَنْ تَقُولُوا قَوْلًا مَعْرُوفًا ۚ وَلَا تَعْزِمُوا عُقْدَةَ النِّكَاحِ حَتَّىٰ يَبْلُغَ الْكِتَابُ أَجَلَهُ ۚ وَاعْلَمُوا أَنَّ اللَّهَ يَعْلَمُ مَا فِي أَنْفُسِكُمْ فَاحْذَرُوهُ ۚ وَاعْلَمُوا أَنَّ اللَّهَ غَفُورٌ حَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-17"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ibrahim",
    "Al-Baqarah",
    "Al-Ma'arij",
    "Al-Qalam"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:236",
   "itemId": "quran-2-236-surah",
   "section": "surah-2",
   "ar": "لَا جُنَاحَ عَلَيْكُمْ إِنْ طَلَّقْتُمُ النِّسَاءَ مَا لَمْ تَمَسُّوهُنَّ أَوْ تَفْرِضُوا لَهُنَّ فَرِيضَةً ۚ وَمَتِّعُوهُنَّ عَلَى الْمُوسِعِ قَدَرُهُ وَعَلَى الْمُقْتِرِ قَدَرُهُ مَتَاعًا بِالْمَعْرُوفِ ۖ حَقًّا عَلَى الْمُحْسِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-17"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Balad",
    "Al-Baqarah",
    "Al-Muddaththir",
    "Al-Mu'minun"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:237",
   "itemId": "quran-2-237-surah",
   "section": "surah-2",
   "ar": "وَإِنْ طَلَّقْتُمُوهُنَّ مِنْ قَبْلِ أَنْ تَمَسُّوهُنَّ وَقَدْ فَرَضْتُمْ لَهُنَّ فَرِيضَةً فَنِصْفُ مَا فَرَضْتُمْ إِلَّا أَنْ يَعْفُونَ أَوْ يَعْفُوَ الَّذِي بِيَدِهِ عُقْدَةُ النِّكَاحِ ۚ وَأَنْ تَعْفُوا أَقْرَبُ لِلتَّقْوَىٰ ۚ وَلَا تَنْسَوُا الْفَضْلَ بَيْنَكُمْ ۚ إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-17"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَشَهِدُوا",
    "الصَّلَوَاتِ",
    "أَطْعَمَهُمْ",
    "وَامْتَازُوا"
   ],
   "a": 1,
   "why": "The ayah reads: حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ",
   "src": "Quran 2:238",
   "itemId": "quran-2-238-complete",
   "section": "surah-2",
   "ar": "حَافِظُوا عَلَى ـــــــ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-17"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Bayyinah",
    "Al-Baqarah",
    "Al-Fatihah",
    "At-Tahrim"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:238",
   "itemId": "quran-2-238-surah",
   "section": "surah-2",
   "ar": "حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-17"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ahqaf",
    "Al-Fajr",
    "Al-Mumtahanah",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:239",
   "itemId": "quran-2-239-surah",
   "section": "surah-2",
   "ar": "فَإِنْ خِفْتُمْ فَرِجَالًا أَوْ رُكْبَانًا ۖ فَإِذَا أَمِنْتُمْ فَاذْكُرُوا اللَّهَ كَمَا عَلَّمَكُمْ مَا لَمْ تَكُونُوا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-17"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Buruj",
    "Al-Ma'un",
    "Al-Falaq",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:24",
   "itemId": "quran-2-24-surah",
   "section": "surah-2",
   "ar": "فَإِنْ لَمْ تَفْعَلُوا وَلَنْ تَفْعَلُوا فَاتَّقُوا النَّارَ الَّتِي وَقُودُهَا النَّاسُ وَالْحِجَارَةُ ۖ أُعِدَّتْ لِلْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-17"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Mu'minun",
    "Al-Baqarah",
    "At-Takathur",
    "Al-Jumu'ah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:240",
   "itemId": "quran-2-240-surah",
   "section": "surah-2",
   "ar": "وَالَّذِينَ يُتَوَفَّوْنَ مِنْكُمْ وَيَذَرُونَ أَزْوَاجًا وَصِيَّةً لِأَزْوَاجِهِمْ مَتَاعًا إِلَى الْحَوْلِ غَيْرَ إِخْرَاجٍ ۚ فَإِنْ خَرَجْنَ فَلَا جُنَاحَ عَلَيْكُمْ فِي مَا فَعَلْنَ فِي أَنْفُسِهِنَّ مِنْ مَعْرُوفٍ ۗ وَاللَّهُ عَزِيزٌ حَكِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-17"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الصَّالِحَاتِ",
    "الْأَقْدَمُونَ",
    "وَلِلْمُطَلَّقَاتِ",
    "وَالشَّهَادَةِ"
   ],
   "a": 2,
   "why": "The ayah reads: وَلِلْمُطَلَّقَاتِ مَتَاعٌ بِالْمَعْرُوفِ ۖ حَقًّا عَلَى الْمُتَّقِينَ",
   "src": "Quran 2:241",
   "itemId": "quran-2-241-complete",
   "section": "surah-2",
   "ar": "ـــــــ مَتَاعٌ بِالْمَعْرُوفِ ۖ حَقًّا عَلَى الْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-17"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Fatihah",
    "Maryam",
    "Al-Ma'idah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:241",
   "itemId": "quran-2-241-surah",
   "section": "surah-2",
   "ar": "وَلِلْمُطَلَّقَاتِ مَتَاعٌ بِالْمَعْرُوفِ ۖ حَقًّا عَلَى الْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-18"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَنْتَصِرُونَ",
    "فَعَلْنَا",
    "إِيَّانَا",
    "تَعْقِلُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمْ آيَاتِهِ لَعَلَّكُمْ تَعْقِلُونَ",
   "src": "Quran 2:242",
   "itemId": "quran-2-242-complete",
   "section": "surah-2",
   "ar": "كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمْ آيَاتِهِ لَعَلَّكُمْ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-18"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Mulk",
    "Maryam",
    "Al-Baqarah",
    "Al-Haqqah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:242",
   "itemId": "quran-2-242-surah",
   "section": "surah-2",
   "ar": "كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمْ آيَاتِهِ لَعَلَّكُمْ تَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-18"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Ad-Duhaa",
    "An-Naml",
    "Al-A'raf"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:243",
   "itemId": "quran-2-243-surah",
   "section": "surah-2",
   "ar": "۞ أَلَمْ تَرَ إِلَى الَّذِينَ خَرَجُوا مِنْ دِيَارِهِمْ وَهُمْ أُلُوفٌ حَذَرَ الْمَوْتِ فَقَالَ لَهُمُ اللَّهُ مُوتُوا ثُمَّ أَحْيَاهُمْ ۚ إِنَّ اللَّهَ لَذُو فَضْلٍ عَلَى النَّاسِ وَلَٰكِنَّ أَكْثَرَ النَّاسِ لَا يَشْكُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-18"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَبَاطِنَهُ",
    "بِالْجَنَّةِ",
    "وَقَاتِلُوا",
    "فَدَمَّرْنَاهُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: وَقَاتِلُوا فِي سَبِيلِ اللَّهِ وَاعْلَمُوا أَنَّ اللَّهَ سَمِيعٌ عَلِيمٌ",
   "src": "Quran 2:244",
   "itemId": "quran-2-244-complete",
   "section": "surah-2",
   "ar": "ـــــــ فِي سَبِيلِ اللَّهِ وَاعْلَمُوا أَنَّ اللَّهَ سَمِيعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-18"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ash-Shu'ara",
    "Al-Baqarah",
    "Al-Bayyinah",
    "Al-Muddaththir"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:244",
   "itemId": "quran-2-244-surah",
   "section": "surah-2",
   "ar": "وَقَاتِلُوا فِي سَبِيلِ اللَّهِ وَاعْلَمُوا أَنَّ اللَّهَ سَمِيعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-18"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-A'raf",
    "Al-Baqarah",
    "An-Nazi'at",
    "Al-Furqan"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:245",
   "itemId": "quran-2-245-surah",
   "section": "surah-2",
   "ar": "مَنْ ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً ۚ وَاللَّهُ يَقْبِضُ وَيَبْسُطُ وَإِلَيْهِ تُرْجَعُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-18"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Jumu'ah",
    "Al-Baqarah",
    "Fatir",
    "Al-Balad"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:246",
   "itemId": "quran-2-246-surah",
   "section": "surah-2",
   "ar": "أَلَمْ تَرَ إِلَى الْمَلَإِ مِنْ بَنِي إِسْرَائِيلَ مِنْ بَعْدِ مُوسَىٰ إِذْ قَالُوا لِنَبِيٍّ لَهُمُ ابْعَثْ لَنَا مَلِكًا نُقَاتِلْ فِي سَبِيلِ اللَّهِ ۖ قَالَ هَلْ عَسَيْتُمْ إِنْ كُتِبَ عَلَيْكُمُ الْقِتَالُ أَلَّا تُقَاتِلُوا ۖ قَالُوا وَمَا لَنَا أَلَّا نُقَاتِلَ فِي سَبِيلِ اللَّهِ وَقَدْ أُخْرِجْنَا مِنْ دِيَارِنَا وَأَبْنَائِنَا ۖ فَلَمَّا كُتِبَ عَلَيْهِمُ الْقِتَالُ تَوَلَّوْا إِلَّا قَلِيلًا مِنْهُمْ ۗ وَاللَّهُ عَلِيمٌ بِالظَّالِمِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-18"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ma'arij",
    "Ar-Ra'd",
    "Al-Baqarah",
    "At-Tawbah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:247",
   "itemId": "quran-2-247-surah",
   "section": "surah-2",
   "ar": "وَقَالَ لَهُمْ نَبِيُّهُمْ إِنَّ اللَّهَ قَدْ بَعَثَ لَكُمْ طَالُوتَ مَلِكًا ۚ قَالُوا أَنَّىٰ يَكُونُ لَهُ الْمُلْكُ عَلَيْنَا وَنَحْنُ أَحَقُّ بِالْمُلْكِ مِنْهُ وَلَمْ يُؤْتَ سَعَةً مِنَ الْمَالِ ۚ قَالَ إِنَّ اللَّهَ اصْطَفَاهُ عَلَيْكُمْ وَزَادَهُ بَسْطَةً فِي الْعِلْمِ وَالْجِسْمِ ۖ وَاللَّهُ يُؤْتِي مُلْكَهُ مَنْ يَشَاءُ ۚ وَاللَّهُ وَاسِعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-18"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fajr",
    "Al-Mursalat",
    "Nuh",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:248",
   "itemId": "quran-2-248-surah",
   "section": "surah-2",
   "ar": "وَقَالَ لَهُمْ نَبِيُّهُمْ إِنَّ آيَةَ مُلْكِهِ أَنْ يَأْتِيَكُمُ التَّابُوتُ فِيهِ سَكِينَةٌ مِنْ رَبِّكُمْ وَبَقِيَّةٌ مِمَّا تَرَكَ آلُ مُوسَىٰ وَآلُ هَارُونَ تَحْمِلُهُ الْمَلَائِكَةُ ۚ إِنَّ فِي ذَٰلِكَ لَآيَةً لَكُمْ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-18"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Az-Zumar",
    "Ad-Duhaa",
    "At-Tur",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:249",
   "itemId": "quran-2-249-surah",
   "section": "surah-2",
   "ar": "فَلَمَّا فَصَلَ طَالُوتُ بِالْجُنُودِ قَالَ إِنَّ اللَّهَ مُبْتَلِيكُمْ بِنَهَرٍ فَمَنْ شَرِبَ مِنْهُ فَلَيْسَ مِنِّي وَمَنْ لَمْ يَطْعَمْهُ فَإِنَّهُ مِنِّي إِلَّا مَنِ اغْتَرَفَ غُرْفَةً بِيَدِهِ ۚ فَشَرِبُوا مِنْهُ إِلَّا قَلِيلًا مِنْهُمْ ۚ فَلَمَّا جَاوَزَهُ هُوَ وَالَّذِينَ آمَنُوا مَعَهُ قَالُوا لَا طَاقَةَ لَنَا الْيَوْمَ بِجَالُوتَ وَجُنُودِهِ ۚ قَالَ الَّذِينَ يَظُنُّونَ أَنَّهُمْ مُلَاقُو اللَّهِ كَمْ مِنْ فِئَةٍ قَلِيلَةٍ غَلَبَتْ فِئَةً كَثِيرَةً بِإِذْنِ اللَّهِ ۗ وَاللَّهُ مَعَ الصَّابِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-19"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Saba",
    "An-Nazi'at",
    "Fussilat",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:25",
   "itemId": "quran-2-25-surah",
   "section": "surah-2",
   "ar": "وَبَشِّرِ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أَنَّ لَهُمْ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ ۖ كُلَّمَا رُزِقُوا مِنْهَا مِنْ ثَمَرَةٍ رِزْقًا ۙ قَالُوا هَٰذَا الَّذِي رُزِقْنَا مِنْ قَبْلُ ۖ وَأُتُوا بِهِ مُتَشَابِهًا ۖ وَلَهُمْ فِيهَا أَزْوَاجٌ مُطَهَّرَةٌ ۖ وَهُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-19"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-An'am",
    "Taha",
    "At-Tur"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:250",
   "itemId": "quran-2-250-surah",
   "section": "surah-2",
   "ar": "وَلَمَّا بَرَزُوا لِجَالُوتَ وَجُنُودِهِ قَالُوا رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-19"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ar-Rahman",
    "Al-Baqarah",
    "An-Nur",
    "Al-Haqqah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:251",
   "itemId": "quran-2-251-surah",
   "section": "surah-2",
   "ar": "فَهَزَمُوهُمْ بِإِذْنِ اللَّهِ وَقَتَلَ دَاوُودُ جَالُوتَ وَآتَاهُ اللَّهُ الْمُلْكَ وَالْحِكْمَةَ وَعَلَّمَهُ مِمَّا يَشَاءُ ۗ وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ بَعْضَهُمْ بِبَعْضٍ لَفَسَدَتِ الْأَرْضُ وَلَٰكِنَّ اللَّهَ ذُو فَضْلٍ عَلَى الْعَالَمِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-19"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْأَنْبِيَاءَ",
    "لِلْغَاوِينَ",
    "الْمُرْسَلِينَ",
    "الْمُسْرِفِينَ"
   ],
   "a": 2,
   "why": "The ayah reads: تِلْكَ آيَاتُ اللَّهِ نَتْلُوهَا عَلَيْكَ بِالْحَقِّ ۚ وَإِنَّكَ لَمِنَ الْمُرْسَلِينَ",
   "src": "Quran 2:252",
   "itemId": "quran-2-252-complete",
   "section": "surah-2",
   "ar": "تِلْكَ آيَاتُ اللَّهِ نَتْلُوهَا عَلَيْكَ بِالْحَقِّ ۚ وَإِنَّكَ لَمِنَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-19"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "As-Sajdah",
    "Al-Ahqaf",
    "Al-Infitar"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:252",
   "itemId": "quran-2-252-surah",
   "section": "surah-2",
   "ar": "تِلْكَ آيَاتُ اللَّهِ نَتْلُوهَا عَلَيْكَ بِالْحَقِّ ۚ وَإِنَّكَ لَمِنَ الْمُرْسَلِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-19"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Jinn",
    "Al-Baqarah",
    "Taha",
    "'Abasa"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:253",
   "itemId": "quran-2-253-surah",
   "section": "surah-2",
   "ar": "۞ تِلْكَ الرُّسُلُ فَضَّلْنَا بَعْضَهُمْ عَلَىٰ بَعْضٍ ۘ مِنْهُمْ مَنْ كَلَّمَ اللَّهُ ۖ وَرَفَعَ بَعْضَهُمْ دَرَجَاتٍ ۚ وَآتَيْنَا عِيسَى ابْنَ مَرْيَمَ الْبَيِّنَاتِ وَأَيَّدْنَاهُ بِرُوحِ الْقُدُسِ ۗ وَلَوْ شَاءَ اللَّهُ مَا اقْتَتَلَ الَّذِينَ مِنْ بَعْدِهِمْ مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَاتُ وَلَٰكِنِ اخْتَلَفُوا فَمِنْهُمْ مَنْ آمَنَ وَمِنْهُمْ مَنْ كَفَرَ ۚ وَلَوْ شَاءَ اللَّهُ مَا اقْتَتَلُوا وَلَٰكِنَّ اللَّهَ يَفْعَلُ مَا يُرِيدُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-19"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Nuh",
    "Al-Muddaththir",
    "Al-Kafirun",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:254",
   "itemId": "quran-2-254-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا أَنْفِقُوا مِمَّا رَزَقْنَاكُمْ مِنْ قَبْلِ أَنْ يَأْتِيَ يَوْمٌ لَا بَيْعٌ فِيهِ وَلَا خُلَّةٌ وَلَا شَفَاعَةٌ ۗ وَالْكَافِرُونَ هُمُ الظَّالِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-19"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Mujadila",
    "As-Saffat",
    "Ad-Duhaa"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:255",
   "itemId": "quran-2-255-surah",
   "section": "surah-2",
   "ar": "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-19"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Infitar",
    "Al-Baqarah",
    "'Abasa",
    "An-Nazi'at"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:256",
   "itemId": "quran-2-256-surah",
   "section": "surah-2",
   "ar": "لَا إِكْرَاهَ فِي الدِّينِ ۖ قَدْ تَبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ ۚ فَمَنْ يَكْفُرْ بِالطَّاغُوتِ وَيُؤْمِنْ بِاللَّهِ فَقَدِ اسْتَمْسَكَ بِالْعُرْوَةِ الْوُثْقَىٰ لَا انْفِصَامَ لَهَا ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-19"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Waqi'ah",
    "Al-Anbya",
    "Al-Baqarah",
    "Al-Furqan"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:257",
   "itemId": "quran-2-257-surah",
   "section": "surah-2",
   "ar": "اللَّهُ وَلِيُّ الَّذِينَ آمَنُوا يُخْرِجُهُمْ مِنَ الظُّلُمَاتِ إِلَى النُّورِ ۖ وَالَّذِينَ كَفَرُوا أَوْلِيَاؤُهُمُ الطَّاغُوتُ يُخْرِجُونَهُمْ مِنَ النُّورِ إِلَى الظُّلُمَاتِ ۗ أُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-20"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Mulk",
    "Al-Qasas",
    "Al-Baqarah",
    "Al-A'la"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:258",
   "itemId": "quran-2-258-surah",
   "section": "surah-2",
   "ar": "أَلَمْ تَرَ إِلَى الَّذِي حَاجَّ إِبْرَاهِيمَ فِي رَبِّهِ أَنْ آتَاهُ اللَّهُ الْمُلْكَ إِذْ قَالَ إِبْرَاهِيمُ رَبِّيَ الَّذِي يُحْيِي وَيُمِيتُ قَالَ أَنَا أُحْيِي وَأُمِيتُ ۖ قَالَ إِبْرَاهِيمُ فَإِنَّ اللَّهَ يَأْتِي بِالشَّمْسِ مِنَ الْمَشْرِقِ فَأْتِ بِهَا مِنَ الْمَغْرِبِ فَبُهِتَ الَّذِي كَفَرَ ۗ وَاللَّهُ لَا يَهْدِي الْقَوْمَ الظَّالِمِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-20"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Jumu'ah",
    "Al-Kahf",
    "Al-Infitar"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:259",
   "itemId": "quran-2-259-surah",
   "section": "surah-2",
   "ar": "أَوْ كَالَّذِي مَرَّ عَلَىٰ قَرْيَةٍ وَهِيَ خَاوِيَةٌ عَلَىٰ عُرُوشِهَا قَالَ أَنَّىٰ يُحْيِي هَٰذِهِ اللَّهُ بَعْدَ مَوْتِهَا ۖ فَأَمَاتَهُ اللَّهُ مِائَةَ عَامٍ ثُمَّ بَعَثَهُ ۖ قَالَ كَمْ لَبِثْتَ ۖ قَالَ لَبِثْتُ يَوْمًا أَوْ بَعْضَ يَوْمٍ ۖ قَالَ بَلْ لَبِثْتَ مِائَةَ عَامٍ فَانْظُرْ إِلَىٰ طَعَامِكَ وَشَرَابِكَ لَمْ يَتَسَنَّهْ ۖ وَانْظُرْ إِلَىٰ حِمَارِكَ وَلِنَجْعَلَكَ آيَةً لِلنَّاسِ ۖ وَانْظُرْ إِلَى الْعِظَامِ كَيْفَ نُنْشِزُهَا ثُمَّ نَكْسُوهَا لَحْمًا ۚ فَلَمَّا تَبَيَّنَ لَهُ قَالَ أَعْلَمُ أَنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-20"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Luqman",
    "At-Tahrim",
    "Hud"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:26",
   "itemId": "quran-2-26-surah",
   "section": "surah-2",
   "ar": "۞ إِنَّ اللَّهَ لَا يَسْتَحْيِي أَنْ يَضْرِبَ مَثَلًا مَا بَعُوضَةً فَمَا فَوْقَهَا ۚ فَأَمَّا الَّذِينَ آمَنُوا فَيَعْلَمُونَ أَنَّهُ الْحَقُّ مِنْ رَبِّهِمْ ۖ وَأَمَّا الَّذِينَ كَفَرُوا فَيَقُولُونَ مَاذَا أَرَادَ اللَّهُ بِهَٰذَا مَثَلًا ۘ يُضِلُّ بِهِ كَثِيرًا وَيَهْدِي بِهِ كَثِيرًا ۚ وَمَا يُضِلُّ بِهِ إِلَّا الْفَاسِقِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-20"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Nur",
    "Al-Fil",
    "Al-Jathiyah",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:260",
   "itemId": "quran-2-260-surah",
   "section": "surah-2",
   "ar": "وَإِذْ قَالَ إِبْرَاهِيمُ رَبِّ أَرِنِي كَيْفَ تُحْيِي الْمَوْتَىٰ ۖ قَالَ أَوَلَمْ تُؤْمِنْ ۖ قَالَ بَلَىٰ وَلَٰكِنْ لِيَطْمَئِنَّ قَلْبِي ۖ قَالَ فَخُذْ أَرْبَعَةً مِنَ الطَّيْرِ فَصُرْهُنَّ إِلَيْكَ ثُمَّ اجْعَلْ عَلَىٰ كُلِّ جَبَلٍ مِنْهُنَّ جُزْءًا ثُمَّ ادْعُهُنَّ يَأْتِينَكَ سَعْيًا ۚ وَاعْلَمْ أَنَّ اللَّهَ عَزِيزٌ حَكِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-20"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Nuh",
    "Al-Baqarah",
    "Al-Muddaththir",
    "Al-Kahf"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:261",
   "itemId": "quran-2-261-surah",
   "section": "surah-2",
   "ar": "مَثَلُ الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنْبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنْبُلَةٍ مِائَةُ حَبَّةٍ ۗ وَاللَّهُ يُضَاعِفُ لِمَنْ يَشَاءُ ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-20"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Hujurat",
    "At-Takathur",
    "Ar-Ra'd",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:262",
   "itemId": "quran-2-262-surah",
   "section": "surah-2",
   "ar": "الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ ثُمَّ لَا يُتْبِعُونَ مَا أَنْفَقُوا مَنًّا وَلَا أَذًى ۙ لَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-20"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Jinn",
    "Ar-Ra'd",
    "Al-Kahf"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:263",
   "itemId": "quran-2-263-surah",
   "section": "surah-2",
   "ar": "۞ قَوْلٌ مَعْرُوفٌ وَمَغْفِرَةٌ خَيْرٌ مِنْ صَدَقَةٍ يَتْبَعُهَا أَذًى ۗ وَاللَّهُ غَنِيٌّ حَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-20"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Tahrim",
    "Al-Baqarah",
    "Al-Insan",
    "Quraysh"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:264",
   "itemId": "quran-2-264-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُبْطِلُوا صَدَقَاتِكُمْ بِالْمَنِّ وَالْأَذَىٰ كَالَّذِي يُنْفِقُ مَالَهُ رِئَاءَ النَّاسِ وَلَا يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۖ فَمَثَلُهُ كَمَثَلِ صَفْوَانٍ عَلَيْهِ تُرَابٌ فَأَصَابَهُ وَابِلٌ فَتَرَكَهُ صَلْدًا ۖ لَا يَقْدِرُونَ عَلَىٰ شَيْءٍ مِمَّا كَسَبُوا ۗ وَاللَّهُ لَا يَهْدِي الْقَوْمَ الْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-20"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Muddaththir",
    "Al-Hijr",
    "Al-Baqarah",
    "Az-Zalzalah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:265",
   "itemId": "quran-2-265-surah",
   "section": "surah-2",
   "ar": "وَمَثَلُ الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ وَتَثْبِيتًا مِنْ أَنْفُسِهِمْ كَمَثَلِ جَنَّةٍ بِرَبْوَةٍ أَصَابَهَا وَابِلٌ فَآتَتْ أُكُلَهَا ضِعْفَيْنِ فَإِنْ لَمْ يُصِبْهَا وَابِلٌ فَطَلٌّ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-20"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Waqi'ah",
    "Al-Jathiyah",
    "At-Takathur",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:266",
   "itemId": "quran-2-266-surah",
   "section": "surah-2",
   "ar": "أَيَوَدُّ أَحَدُكُمْ أَنْ تَكُونَ لَهُ جَنَّةٌ مِنْ نَخِيلٍ وَأَعْنَابٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ لَهُ فِيهَا مِنْ كُلِّ الثَّمَرَاتِ وَأَصَابَهُ الْكِبَرُ وَلَهُ ذُرِّيَّةٌ ضُعَفَاءُ فَأَصَابَهَا إِعْصَارٌ فِيهِ نَارٌ فَاحْتَرَقَتْ ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمُ الْآيَاتِ لَعَلَّكُمْ تَتَفَكَّرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-21"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ma'arij",
    "Al-Haqqah",
    "Al-Baqarah",
    "At-Talaq"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:267",
   "itemId": "quran-2-267-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا أَنْفِقُوا مِنْ طَيِّبَاتِ مَا كَسَبْتُمْ وَمِمَّا أَخْرَجْنَا لَكُمْ مِنَ الْأَرْضِ ۖ وَلَا تَيَمَّمُوا الْخَبِيثَ مِنْهُ تُنْفِقُونَ وَلَسْتُمْ بِآخِذِيهِ إِلَّا أَنْ تُغْمِضُوا فِيهِ ۚ وَاعْلَمُوا أَنَّ اللَّهَ غَنِيٌّ حَمِيدٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-21"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Mulk",
    "Al-'Alaq",
    "Al-Baqarah",
    "Al-Ma'idah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:268",
   "itemId": "quran-2-268-surah",
   "section": "surah-2",
   "ar": "الشَّيْطَانُ يَعِدُكُمُ الْفَقْرَ وَيَأْمُرُكُمْ بِالْفَحْشَاءِ ۖ وَاللَّهُ يَعِدُكُمْ مَغْفِرَةً مِنْهُ وَفَضْلًا ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-21"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Naba",
    "Al-Baqarah",
    "Adh-Dhariyat",
    "Al-An'am"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:269",
   "itemId": "quran-2-269-surah",
   "section": "surah-2",
   "ar": "يُؤْتِي الْحِكْمَةَ مَنْ يَشَاءُ ۚ وَمَنْ يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا ۗ وَمَا يَذَّكَّرُ إِلَّا أُولُو الْأَلْبَابِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-21"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-'Alaq",
    "Fatir",
    "Al-Baqarah",
    "At-Takwir"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:27",
   "itemId": "quran-2-27-surah",
   "section": "surah-2",
   "ar": "الَّذِينَ يَنْقُضُونَ عَهْدَ اللَّهِ مِنْ بَعْدِ مِيثَاقِهِ وَيَقْطَعُونَ مَا أَمَرَ اللَّهُ بِهِ أَنْ يُوصَلَ وَيُفْسِدُونَ فِي الْأَرْضِ ۚ أُولَٰئِكَ هُمُ الْخَاسِرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-21"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ghafir",
    "Al-Qari'ah",
    "Al-Baqarah",
    "At-Tur"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:270",
   "itemId": "quran-2-270-surah",
   "section": "surah-2",
   "ar": "وَمَا أَنْفَقْتُمْ مِنْ نَفَقَةٍ أَوْ نَذَرْتُمْ مِنْ نَذْرٍ فَإِنَّ اللَّهَ يَعْلَمُهُ ۗ وَمَا لِلظَّالِمِينَ مِنْ أَنْصَارٍ",
   "science": "quran",
   "game": "quran-surah-2-beginner-21"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Tahrim",
    "Al-Baqarah",
    "Al-Mu'minun",
    "Al-Muddaththir"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:271",
   "itemId": "quran-2-271-surah",
   "section": "surah-2",
   "ar": "إِنْ تُبْدُوا الصَّدَقَاتِ فَنِعِمَّا هِيَ ۖ وَإِنْ تُخْفُوهَا وَتُؤْتُوهَا الْفُقَرَاءَ فَهُوَ خَيْرٌ لَكُمْ ۚ وَيُكَفِّرُ عَنْكُمْ مِنْ سَيِّئَاتِكُمْ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-21"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "'Abasa",
    "Al-Baqarah",
    "Al-Kahf",
    "Al-Mu'minun"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:272",
   "itemId": "quran-2-272-surah",
   "section": "surah-2",
   "ar": "۞ لَيْسَ عَلَيْكَ هُدَاهُمْ وَلَٰكِنَّ اللَّهَ يَهْدِي مَنْ يَشَاءُ ۗ وَمَا تُنْفِقُوا مِنْ خَيْرٍ فَلِأَنْفُسِكُمْ ۚ وَمَا تُنْفِقُونَ إِلَّا ابْتِغَاءَ وَجْهِ اللَّهِ ۚ وَمَا تُنْفِقُوا مِنْ خَيْرٍ يُوَفَّ إِلَيْكُمْ وَأَنْتُمْ لَا تُظْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-21"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Anbya",
    "Al-Baqarah",
    "'Abasa",
    "An-Nasr"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:273",
   "itemId": "quran-2-273-surah",
   "section": "surah-2",
   "ar": "لِلْفُقَرَاءِ الَّذِينَ أُحْصِرُوا فِي سَبِيلِ اللَّهِ لَا يَسْتَطِيعُونَ ضَرْبًا فِي الْأَرْضِ يَحْسَبُهُمُ الْجَاهِلُ أَغْنِيَاءَ مِنَ التَّعَفُّفِ تَعْرِفُهُمْ بِسِيمَاهُمْ لَا يَسْأَلُونَ النَّاسَ إِلْحَافًا ۗ وَمَا تُنْفِقُوا مِنْ خَيْرٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-21"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Hashr",
    "Al-Mujadila",
    "Al-Ikhlas"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:274",
   "itemId": "quran-2-274-surah",
   "section": "surah-2",
   "ar": "الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمْ بِاللَّيْلِ وَالنَّهَارِ سِرًّا وَعَلَانِيَةً فَلَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-21"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Tahrim",
    "At-Tawbah",
    "Al-Baqarah",
    "Al-Isra"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:275",
   "itemId": "quran-2-275-surah",
   "section": "surah-2",
   "ar": "الَّذِينَ يَأْكُلُونَ الرِّبَا لَا يَقُومُونَ إِلَّا كَمَا يَقُومُ الَّذِي يَتَخَبَّطُهُ الشَّيْطَانُ مِنَ الْمَسِّ ۚ ذَٰلِكَ بِأَنَّهُمْ قَالُوا إِنَّمَا الْبَيْعُ مِثْلُ الرِّبَا ۗ وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا ۚ فَمَنْ جَاءَهُ مَوْعِظَةٌ مِنْ رَبِّهِ فَانْتَهَىٰ فَلَهُ مَا سَلَفَ وَأَمْرُهُ إِلَى اللَّهِ ۖ وَمَنْ عَادَ فَأُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-22"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Nisa",
    "Al-Baqarah",
    "Fatir",
    "Al-Haqqah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:276",
   "itemId": "quran-2-276-surah",
   "section": "surah-2",
   "ar": "يَمْحَقُ اللَّهُ الرِّبَا وَيُرْبِي الصَّدَقَاتِ ۗ وَاللَّهُ لَا يُحِبُّ كُلَّ كَفَّارٍ أَثِيمٍ",
   "science": "quran",
   "game": "quran-surah-2-beginner-22"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Infitar",
    "Al-Baqarah",
    "An-Najm",
    "Maryam"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:277",
   "itemId": "quran-2-277-surah",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَأَقَامُوا الصَّلَاةَ وَآتَوُا الزَّكَاةَ لَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-22"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Haqqah",
    "Yunus",
    "Al-Baqarah",
    "An-Nahl"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:278",
   "itemId": "quran-2-278-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَذَرُوا مَا بَقِيَ مِنَ الرِّبَا إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-22"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-'Adiyat",
    "Al-Baqarah",
    "Al-Ahzab",
    "Al-Qadr"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:279",
   "itemId": "quran-2-279-surah",
   "section": "surah-2",
   "ar": "فَإِنْ لَمْ تَفْعَلُوا فَأْذَنُوا بِحَرْبٍ مِنَ اللَّهِ وَرَسُولِهِ ۖ وَإِنْ تُبْتُمْ فَلَكُمْ رُءُوسُ أَمْوَالِكُمْ لَا تَظْلِمُونَ وَلَا تُظْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-22"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Humazah",
    "Al-Balad",
    "Al-Baqarah",
    "Al-Ma'arij"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:28",
   "itemId": "quran-2-28-surah",
   "section": "surah-2",
   "ar": "كَيْفَ تَكْفُرُونَ بِاللَّهِ وَكُنْتُمْ أَمْوَاتًا فَأَحْيَاكُمْ ۖ ثُمَّ يُمِيتُكُمْ ثُمَّ يُحْيِيكُمْ ثُمَّ إِلَيْهِ تُرْجَعُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-22"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Takathur",
    "Al-Baqarah",
    "Al-Qadr",
    "Az-Zukhruf"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:280",
   "itemId": "quran-2-280-surah",
   "section": "surah-2",
   "ar": "وَإِنْ كَانَ ذُو عُسْرَةٍ فَنَظِرَةٌ إِلَىٰ مَيْسَرَةٍ ۚ وَأَنْ تَصَدَّقُوا خَيْرٌ لَكُمْ ۖ إِنْ كُنْتُمْ تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-22"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Furqan",
    "Al-Baqarah",
    "Al-Ma'arij",
    "Al-Fil"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:281",
   "itemId": "quran-2-281-surah",
   "section": "surah-2",
   "ar": "وَاتَّقُوا يَوْمًا تُرْجَعُونَ فِيهِ إِلَى اللَّهِ ۖ ثُمَّ تُوَفَّىٰ كُلُّ نَفْسٍ مَا كَسَبَتْ وَهُمْ لَا يُظْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-22"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Nuh",
    "Al-Munafiqun",
    "An-Naba"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:282",
   "itemId": "quran-2-282-surah",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا تَدَايَنْتُمْ بِدَيْنٍ إِلَىٰ أَجَلٍ مُسَمًّى فَاكْتُبُوهُ ۚ وَلْيَكْتُبْ بَيْنَكُمْ كَاتِبٌ بِالْعَدْلِ ۚ وَلَا يَأْبَ كَاتِبٌ أَنْ يَكْتُبَ كَمَا عَلَّمَهُ اللَّهُ ۚ فَلْيَكْتُبْ وَلْيُمْلِلِ الَّذِي عَلَيْهِ الْحَقُّ وَلْيَتَّقِ اللَّهَ رَبَّهُ وَلَا يَبْخَسْ مِنْهُ شَيْئًا ۚ فَإِنْ كَانَ الَّذِي عَلَيْهِ الْحَقُّ سَفِيهًا أَوْ ضَعِيفًا أَوْ لَا يَسْتَطِيعُ أَنْ يُمِلَّ هُوَ فَلْيُمْلِلْ وَلِيُّهُ بِالْعَدْلِ ۚ وَاسْتَشْهِدُوا شَهِيدَيْنِ مِنْ رِجَالِكُمْ ۖ فَإِنْ لَمْ يَكُونَا رَجُلَيْنِ فَرَجُلٌ وَامْرَأَتَانِ مِمَّنْ تَرْضَوْنَ مِنَ الشُّهَدَاءِ أَنْ تَضِلَّ إِحْدَاهُمَا فَتُذَكِّرَ إِحْدَاهُمَا الْأُخْرَىٰ ۚ وَلَا يَأْبَ الشُّهَدَاءُ إِذَا مَا دُعُوا ۚ وَلَا تَسْأَمُوا أَنْ تَكْتُبُوهُ صَغِيرًا أَوْ كَبِيرًا إِلَىٰ أَجَلِهِ ۚ ذَٰلِكُمْ أَقْسَطُ عِنْدَ اللَّهِ وَأَقْوَمُ لِلشَّهَادَةِ وَأَدْنَىٰ أَلَّا تَرْتَابُوا ۖ إِلَّا أَنْ تَكُونَ تِجَارَةً حَاضِرَةً تُدِيرُونَهَا بَيْنَكُمْ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَلَّا تَكْتُبُوهَا ۗ وَأَشْهِدُوا إِذَا تَبَايَعْتُمْ ۚ وَلَا يُضَارَّ كَاتِبٌ وَلَا شَهِيدٌ ۚ وَإِنْ تَفْعَلُوا فَإِنَّهُ فُسُوقٌ بِكُمْ ۗ وَاتَّقُوا اللَّهَ ۖ وَيُعَلِّمُكُمُ اللَّهُ ۗ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-22"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Hijr",
    "Al-Buruj",
    "Fussilat"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:283",
   "itemId": "quran-2-283-surah",
   "section": "surah-2",
   "ar": "۞ وَإِنْ كُنْتُمْ عَلَىٰ سَفَرٍ وَلَمْ تَجِدُوا كَاتِبًا فَرِهَانٌ مَقْبُوضَةٌ ۖ فَإِنْ أَمِنَ بَعْضُكُمْ بَعْضًا فَلْيُؤَدِّ الَّذِي اؤْتُمِنَ أَمَانَتَهُ وَلْيَتَّقِ اللَّهَ رَبَّهُ ۗ وَلَا تَكْتُمُوا الشَّهَادَةَ ۚ وَمَنْ يَكْتُمْهَا فَإِنَّهُ آثِمٌ قَلْبُهُ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-22"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Ash-Shu'ara",
    "Al-Ikhlas",
    "Al-Qadr"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:284",
   "itemId": "quran-2-284-surah",
   "section": "surah-2",
   "ar": "لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ وَإِنْ تُبْدُوا مَا فِي أَنْفُسِكُمْ أَوْ تُخْفُوهُ يُحَاسِبْكُمْ بِهِ اللَّهُ ۖ فَيَغْفِرُ لِمَنْ يَشَاءُ وَيُعَذِّبُ مَنْ يَشَاءُ ۗ وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-23"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fatihah",
    "Ibrahim",
    "Al-Baqarah",
    "Al-Buruj"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:285",
   "itemId": "quran-2-285-surah",
   "section": "surah-2",
   "ar": "آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-23"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ash-Shu'ara",
    "An-Nazi'at",
    "Al-Baqarah",
    "Al-Muzzammil"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:286",
   "itemId": "quran-2-286-surah",
   "section": "surah-2",
   "ar": "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-23"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Inshiqaq",
    "Ar-Rahman",
    "At-Taghabun",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:29",
   "itemId": "quran-2-29-surah",
   "section": "surah-2",
   "ar": "هُوَ الَّذِي خَلَقَ لَكُمْ مَا فِي الْأَرْضِ جَمِيعًا ثُمَّ اسْتَوَىٰ إِلَى السَّمَاءِ فَسَوَّاهُنَّ سَبْعَ سَمَاوَاتٍ ۚ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-23"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَسَيُحْبِطُ",
    "وَيُقِيمُونَ",
    "فَانْشُزُوا",
    "قَادِرِينَ"
   ],
   "a": 1,
   "why": "The ayah reads: الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ",
   "src": "Quran 2:3",
   "itemId": "quran-2-3-complete",
   "section": "surah-2",
   "ar": "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ ـــــــ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-23"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Najm",
    "Al-Baqarah",
    "Al-Fatihah",
    "Al-Kafirun"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:3",
   "itemId": "quran-2-3-surah",
   "section": "surah-2",
   "ar": "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-23"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Nahl",
    "Al-Hashr",
    "Maryam",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:30",
   "itemId": "quran-2-30-surah",
   "section": "surah-2",
   "ar": "وَإِذْ قَالَ رَبُّكَ لِلْمَلَائِكَةِ إِنِّي جَاعِلٌ فِي الْأَرْضِ خَلِيفَةً ۖ قَالُوا أَتَجْعَلُ فِيهَا مَنْ يُفْسِدُ فِيهَا وَيَسْفِكُ الدِّمَاءَ وَنَحْنُ نُسَبِّحُ بِحَمْدِكَ وَنُقَدِّسُ لَكَ ۖ قَالَ إِنِّي أَعْلَمُ مَا لَا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-23"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "As-Sajdah",
    "Al-Jinn",
    "Al-Layl",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:31",
   "itemId": "quran-2-31-surah",
   "section": "surah-2",
   "ar": "وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى الْمَلَائِكَةِ فَقَالَ أَنْبِئُونِي بِأَسْمَاءِ هَٰؤُلَاءِ إِنْ كُنْتُمْ صَادِقِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-23"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Ghashiyah",
    "Al-Qadr",
    "Al-Jathiyah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:32",
   "itemId": "quran-2-32-surah",
   "section": "surah-2",
   "ar": "قَالُوا سُبْحَانَكَ لَا عِلْمَ لَنَا إِلَّا مَا عَلَّمْتَنَا ۖ إِنَّكَ أَنْتَ الْعَلِيمُ الْحَكِيمُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-23"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Maryam",
    "As-Sajdah",
    "Al-Baqarah",
    "Ghafir"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:33",
   "itemId": "quran-2-33-surah",
   "section": "surah-2",
   "ar": "قَالَ يَا آدَمُ أَنْبِئْهُمْ بِأَسْمَائِهِمْ ۖ فَلَمَّا أَنْبَأَهُمْ بِأَسْمَائِهِمْ قَالَ أَلَمْ أَقُلْ لَكُمْ إِنِّي أَعْلَمُ غَيْبَ السَّمَاوَاتِ وَالْأَرْضِ وَأَعْلَمُ مَا تُبْدُونَ وَمَا كُنْتُمْ تَكْتُمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-23"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "An-Nur",
    "Al-Jathiyah",
    "Al-Munafiqun"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:34",
   "itemId": "quran-2-34-surah",
   "section": "surah-2",
   "ar": "وَإِذْ قُلْنَا لِلْمَلَائِكَةِ اسْجُدُوا لِآدَمَ فَسَجَدُوا إِلَّا إِبْلِيسَ أَبَىٰ وَاسْتَكْبَرَ وَكَانَ مِنَ الْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-24"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Takathur",
    "As-Sajdah",
    "Al-Baqarah",
    "Saba"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:35",
   "itemId": "quran-2-35-surah",
   "section": "surah-2",
   "ar": "وَقُلْنَا يَا آدَمُ اسْكُنْ أَنْتَ وَزَوْجُكَ الْجَنَّةَ وَكُلَا مِنْهَا رَغَدًا حَيْثُ شِئْتُمَا وَلَا تَقْرَبَا هَٰذِهِ الشَّجَرَةَ فَتَكُونَا مِنَ الظَّالِمِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-24"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "An-Nur",
    "At-Tin",
    "At-Tawbah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:36",
   "itemId": "quran-2-36-surah",
   "section": "surah-2",
   "ar": "فَأَزَلَّهُمَا الشَّيْطَانُ عَنْهَا فَأَخْرَجَهُمَا مِمَّا كَانَا فِيهِ ۖ وَقُلْنَا اهْبِطُوا بَعْضُكُمْ لِبَعْضٍ عَدُوٌّ ۖ وَلَكُمْ فِي الْأَرْضِ مُسْتَقَرٌّ وَمَتَاعٌ إِلَىٰ حِينٍ",
   "science": "quran",
   "game": "quran-surah-2-beginner-24"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Munafiqun",
    "Al-Ahzab",
    "Al-Baqarah",
    "Al-Fath"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:37",
   "itemId": "quran-2-37-surah",
   "section": "surah-2",
   "ar": "فَتَلَقَّىٰ آدَمُ مِنْ رَبِّهِ كَلِمَاتٍ فَتَابَ عَلَيْهِ ۚ إِنَّهُ هُوَ التَّوَّابُ الرَّحِيمُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-24"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Haqqah",
    "Al-Anbya",
    "Al-Baqarah",
    "Yusuf"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:38",
   "itemId": "quran-2-38-surah",
   "section": "surah-2",
   "ar": "قُلْنَا اهْبِطُوا مِنْهَا جَمِيعًا ۖ فَإِمَّا يَأْتِيَنَّكُمْ مِنِّي هُدًى فَمَنْ تَبِعَ هُدَايَ فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-24"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "At-Takwir",
    "Al-Qasas",
    "Al-Muzzammil"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:39",
   "itemId": "quran-2-39-surah",
   "section": "surah-2",
   "ar": "وَالَّذِينَ كَفَرُوا وَكَذَّبُوا بِآيَاتِنَا أُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-24"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Taghabun",
    "Az-Zalzalah",
    "Al-Baqarah",
    "Al-Jathiyah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:4",
   "itemId": "quran-2-4-surah",
   "section": "surah-2",
   "ar": "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنْزِلَ إِلَيْكَ وَمَا أُنْزِلَ مِنْ قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-24"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Tawbah",
    "Al-Hashr",
    "Al-Buruj",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:40",
   "itemId": "quran-2-40-surah",
   "section": "surah-2",
   "ar": "يَا بَنِي إِسْرَائِيلَ اذْكُرُوا نِعْمَتِيَ الَّتِي أَنْعَمْتُ عَلَيْكُمْ وَأَوْفُوا بِعَهْدِي أُوفِ بِعَهْدِكُمْ وَإِيَّايَ فَارْهَبُونِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-24"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-A'raf",
    "Al-Hujurat",
    "Luqman",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:41",
   "itemId": "quran-2-41-surah",
   "section": "surah-2",
   "ar": "وَآمِنُوا بِمَا أَنْزَلْتُ مُصَدِّقًا لِمَا مَعَكُمْ وَلَا تَكُونُوا أَوَّلَ كَافِرٍ بِهِ ۖ وَلَا تَشْتَرُوا بِآيَاتِي ثَمَنًا قَلِيلًا وَإِيَّايَ فَاتَّقُونِ",
   "science": "quran",
   "game": "quran-surah-2-beginner-24"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِالْبَاطِلِ",
    "وَصَرَّفْنَا",
    "أَآلِهَتُنَا",
    "تَلُومُونِي"
   ],
   "a": 0,
   "why": "The ayah reads: وَلَا تَلْبِسُوا الْحَقَّ بِالْبَاطِلِ وَتَكْتُمُوا الْحَقَّ وَأَنْتُمْ تَعْلَمُونَ",
   "src": "Quran 2:42",
   "itemId": "quran-2-42-complete",
   "section": "surah-2",
   "ar": "وَلَا تَلْبِسُوا الْحَقَّ ـــــــ وَتَكْتُمُوا الْحَقَّ وَأَنْتُمْ تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-24"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Tahrim",
    "Taha",
    "Al-Baqarah",
    "Ash-Shuraa"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:42",
   "itemId": "quran-2-42-surah",
   "section": "surah-2",
   "ar": "وَلَا تَلْبِسُوا الْحَقَّ بِالْبَاطِلِ وَتَكْتُمُوا الْحَقَّ وَأَنْتُمْ تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-25"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "إِيمَانُهَا",
    "الرَّاكِعِينَ",
    "لِإِخْوَانِهِمُ",
    "شُرَكَاؤُكُمُ"
   ],
   "a": 1,
   "why": "The ayah reads: وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ",
   "src": "Quran 2:43",
   "itemId": "quran-2-43-complete",
   "section": "surah-2",
   "ar": "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-25"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Buruj",
    "Al-Insan",
    "Al-Baqarah",
    "Al-Qiyamah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:43",
   "itemId": "quran-2-43-surah",
   "section": "surah-2",
   "ar": "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-25"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qamar",
    "Sad",
    "Al-Baqarah",
    "Al-Mutaffifin"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:44",
   "itemId": "quran-2-44-surah",
   "section": "surah-2",
   "ar": "۞ أَتَأْمُرُونَ النَّاسَ بِالْبِرِّ وَتَنْسَوْنَ أَنْفُسَكُمْ وَأَنْتُمْ تَتْلُونَ الْكِتَابَ ۚ أَفَلَا تَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-25"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "تَحْبِسُونَهُمَا",
    "تُوَاعِدُوهُنَّ",
    "وَاسْتَعِينُوا",
    "وَمَلَائِكَتُهُ"
   ],
   "a": 2,
   "why": "The ayah reads: وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ",
   "src": "Quran 2:45",
   "itemId": "quran-2-45-complete",
   "section": "surah-2",
   "ar": "ـــــــ بِالصَّبْرِ وَالصَّلَاةِ ۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-25"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Infitar",
    "As-Saffat",
    "Al-Anfal"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:45",
   "itemId": "quran-2-45-surah",
   "section": "surah-2",
   "ar": "وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-25"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَأَنْبَتْنَا",
    "بِآنِيَةٍ",
    "بَعْدَمَا",
    "رَاجِعُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: الَّذِينَ يَظُنُّونَ أَنَّهُمْ مُلَاقُو رَبِّهِمْ وَأَنَّهُمْ إِلَيْهِ رَاجِعُونَ",
   "src": "Quran 2:46",
   "itemId": "quran-2-46-complete",
   "section": "surah-2",
   "ar": "الَّذِينَ يَظُنُّونَ أَنَّهُمْ مُلَاقُو رَبِّهِمْ وَأَنَّهُمْ إِلَيْهِ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-25"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Ma'un",
    "Al-Muddaththir",
    "Al-Waqi'ah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:46",
   "itemId": "quran-2-46-surah",
   "section": "surah-2",
   "ar": "الَّذِينَ يَظُنُّونَ أَنَّهُمْ مُلَاقُو رَبِّهِمْ وَأَنَّهُمْ إِلَيْهِ رَاجِعُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-25"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qadr",
    "Saba",
    "Al-Qasas",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:48",
   "itemId": "quran-2-48-surah",
   "section": "surah-2",
   "ar": "وَاتَّقُوا يَوْمًا لَا تَجْزِي نَفْسٌ عَنْ نَفْسٍ شَيْئًا وَلَا يُقْبَلُ مِنْهَا شَفَاعَةٌ وَلَا يُؤْخَذُ مِنْهَا عَدْلٌ وَلَا هُمْ يُنْصَرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-25"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-'Adiyat",
    "Al-Anbya",
    "Al-Insan"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:49",
   "itemId": "quran-2-49-surah",
   "section": "surah-2",
   "ar": "وَإِذْ نَجَّيْنَاكُمْ مِنْ آلِ فِرْعَوْنَ يَسُومُونَكُمْ سُوءَ الْعَذَابِ يُذَبِّحُونَ أَبْنَاءَكُمْ وَيَسْتَحْيُونَ نِسَاءَكُمْ ۚ وَفِي ذَٰلِكُمْ بَلَاءٌ مِنْ رَبِّكُمْ عَظِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-25"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَجَعَلْنَاهُمْ",
    "وَالْأَبْصَارَ",
    "الْمُنْتَظِرِينَ",
    "الْمُفْلِحُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: أُولَٰئِكَ عَلَىٰ هُدًى مِنْ رَبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ",
   "src": "Quran 2:5",
   "itemId": "quran-2-5-complete",
   "section": "surah-2",
   "ar": "أُولَٰئِكَ عَلَىٰ هُدًى مِنْ رَبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-26"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَأَنْجَيْنَاكُمْ",
    "وَلَنَبْلُوَنَّكُمْ",
    "وَيَدْعُونَنَا",
    "الْمُهْلَكِينَ"
   ],
   "a": 0,
   "why": "The ayah reads: وَإِذْ فَرَقْنَا بِكُمُ الْبَحْرَ فَأَنْجَيْنَاكُمْ وَأَغْرَقْنَا آلَ فِرْعَوْنَ وَأَنْتُمْ تَنْظُرُونَ",
   "src": "Quran 2:50",
   "itemId": "quran-2-50-complete",
   "section": "surah-2",
   "ar": "وَإِذْ فَرَقْنَا بِكُمُ الْبَحْرَ ـــــــ وَأَغْرَقْنَا آلَ فِرْعَوْنَ وَأَنْتُمْ تَنْظُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-26"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Waqi'ah",
    "Ya-Sin",
    "Al-Baqarah",
    "Al-Qiyamah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:50",
   "itemId": "quran-2-50-surah",
   "section": "surah-2",
   "ar": "وَإِذْ فَرَقْنَا بِكُمُ الْبَحْرَ فَأَنْجَيْنَاكُمْ وَأَغْرَقْنَا آلَ فِرْعَوْنَ وَأَنْتُمْ تَنْظُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-26"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Az-Zumar",
    "Sad",
    "Al-Hijr",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:51",
   "itemId": "quran-2-51-surah",
   "section": "surah-2",
   "ar": "وَإِذْ وَاعَدْنَا مُوسَىٰ أَرْبَعِينَ لَيْلَةً ثُمَّ اتَّخَذْتُمُ الْعِجْلَ مِنْ بَعْدِهِ وَأَنْتُمْ ظَالِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-26"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "قَوَامًا",
    "تُدْرِكُهُ",
    "يَعْلَمُهُمْ",
    "تَشْكُرُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: ثُمَّ عَفَوْنَا عَنْكُمْ مِنْ بَعْدِ ذَٰلِكَ لَعَلَّكُمْ تَشْكُرُونَ",
   "src": "Quran 2:52",
   "itemId": "quran-2-52-complete",
   "section": "surah-2",
   "ar": "ثُمَّ عَفَوْنَا عَنْكُمْ مِنْ بَعْدِ ذَٰلِكَ لَعَلَّكُمْ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-26"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Nas",
    "Yusuf",
    "Al-Baqarah",
    "Al-Mumtahanah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:52",
   "itemId": "quran-2-52-surah",
   "section": "surah-2",
   "ar": "ثُمَّ عَفَوْنَا عَنْكُمْ مِنْ بَعْدِ ذَٰلِكَ لَعَلَّكُمْ تَشْكُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-26"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَأَجْمَعُوا",
    "وَالصَّائِمَاتِ",
    "أَعْجَبَتْكُمْ",
    "وَالْفُرْقَانَ"
   ],
   "a": 3,
   "why": "The ayah reads: وَإِذْ آتَيْنَا مُوسَى الْكِتَابَ وَالْفُرْقَانَ لَعَلَّكُمْ تَهْتَدُونَ",
   "src": "Quran 2:53",
   "itemId": "quran-2-53-complete",
   "section": "surah-2",
   "ar": "وَإِذْ آتَيْنَا مُوسَى الْكِتَابَ ـــــــ لَعَلَّكُمْ تَهْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-26"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Muzzammil",
    "Al-Muddaththir",
    "Al-Ghashiyah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:53",
   "itemId": "quran-2-53-surah",
   "section": "surah-2",
   "ar": "وَإِذْ آتَيْنَا مُوسَى الْكِتَابَ وَالْفُرْقَانَ لَعَلَّكُمْ تَهْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-26"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Mulk",
    "Al-Anbya",
    "Al-Hashr"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:54",
   "itemId": "quran-2-54-surah",
   "section": "surah-2",
   "ar": "وَإِذْ قَالَ مُوسَىٰ لِقَوْمِهِ يَا قَوْمِ إِنَّكُمْ ظَلَمْتُمْ أَنْفُسَكُمْ بِاتِّخَاذِكُمُ الْعِجْلَ فَتُوبُوا إِلَىٰ بَارِئِكُمْ فَاقْتُلُوا أَنْفُسَكُمْ ذَٰلِكُمْ خَيْرٌ لَكُمْ عِنْدَ بَارِئِكُمْ فَتَابَ عَلَيْكُمْ ۚ إِنَّهُ هُوَ التَّوَّابُ الرَّحِيمُ",
   "science": "quran",
   "game": "quran-surah-2-beginner-26"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ahzab",
    "An-Najm",
    "Luqman",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:55",
   "itemId": "quran-2-55-surah",
   "section": "surah-2",
   "ar": "وَإِذْ قُلْتُمْ يَا مُوسَىٰ لَنْ نُؤْمِنَ لَكَ حَتَّىٰ نَرَى اللَّهَ جَهْرَةً فَأَخَذَتْكُمُ الصَّاعِقَةُ وَأَنْتُمْ تَنْظُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-26"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "تَهْتَدُوا",
    "ثِيَابَهُنَّ",
    "بَعَثْنَاكُمْ",
    "لِيَهْدِيَهُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: ثُمَّ بَعَثْنَاكُمْ مِنْ بَعْدِ مَوْتِكُمْ لَعَلَّكُمْ تَشْكُرُونَ",
   "src": "Quran 2:56",
   "itemId": "quran-2-56-complete",
   "section": "surah-2",
   "ar": "ثُمَّ ـــــــ مِنْ بَعْدِ مَوْتِكُمْ لَعَلَّكُمْ تَشْكُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-27"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fatihah",
    "Al-Baqarah",
    "An-Nazi'at",
    "Al-Ma'idah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:56",
   "itemId": "quran-2-56-surah",
   "section": "surah-2",
   "ar": "ثُمَّ بَعَثْنَاكُمْ مِنْ بَعْدِ مَوْتِكُمْ لَعَلَّكُمْ تَشْكُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-27"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ghashiyah",
    "Al-Baqarah",
    "An-Nazi'at",
    "Al-Fajr"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:57",
   "itemId": "quran-2-57-surah",
   "section": "surah-2",
   "ar": "وَظَلَّلْنَا عَلَيْكُمُ الْغَمَامَ وَأَنْزَلْنَا عَلَيْكُمُ الْمَنَّ وَالسَّلْوَىٰ ۖ كُلُوا مِنْ طَيِّبَاتِ مَا رَزَقْنَاكُمْ ۖ وَمَا ظَلَمُونَا وَلَٰكِنْ كَانُوا أَنْفُسَهُمْ يَظْلِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-27"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Bayyinah",
    "Al-Baqarah",
    "Al-Jathiyah",
    "Al-Haqqah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:58",
   "itemId": "quran-2-58-surah",
   "section": "surah-2",
   "ar": "وَإِذْ قُلْنَا ادْخُلُوا هَٰذِهِ الْقَرْيَةَ فَكُلُوا مِنْهَا حَيْثُ شِئْتُمْ رَغَدًا وَادْخُلُوا الْبَابَ سُجَّدًا وَقُولُوا حِطَّةٌ نَغْفِرْ لَكُمْ خَطَايَاكُمْ ۚ وَسَنَزِيدُ الْمُحْسِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-27"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qalam",
    "Al-Qari'ah",
    "Al-Baqarah",
    "Al-Hujurat"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:59",
   "itemId": "quran-2-59-surah",
   "section": "surah-2",
   "ar": "فَبَدَّلَ الَّذِينَ ظَلَمُوا قَوْلًا غَيْرَ الَّذِي قِيلَ لَهُمْ فَأَنْزَلْنَا عَلَى الَّذِينَ ظَلَمُوا رِجْزًا مِنَ السَّمَاءِ بِمَا كَانُوا يَفْسُقُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-27"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Yusuf",
    "As-Saff",
    "Al-Baqarah",
    "An-Nasr"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:6",
   "itemId": "quran-2-6-surah",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ كَفَرُوا سَوَاءٌ عَلَيْهِمْ أَأَنْذَرْتَهُمْ أَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-27"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Nasr",
    "As-Saff",
    "Al-Jumu'ah",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:60",
   "itemId": "quran-2-60-surah",
   "section": "surah-2",
   "ar": "۞ وَإِذِ اسْتَسْقَىٰ مُوسَىٰ لِقَوْمِهِ فَقُلْنَا اضْرِبْ بِعَصَاكَ الْحَجَرَ ۖ فَانْفَجَرَتْ مِنْهُ اثْنَتَا عَشْرَةَ عَيْنًا ۖ قَدْ عَلِمَ كُلُّ أُنَاسٍ مَشْرَبَهُمْ ۖ كُلُوا وَاشْرَبُوا مِنْ رِزْقِ اللَّهِ وَلَا تَعْثَوْا فِي الْأَرْضِ مُفْسِدِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-27"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Inshiqaq",
    "Al-'Ankabut",
    "Al-Falaq"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:61",
   "itemId": "quran-2-61-surah",
   "section": "surah-2",
   "ar": "وَإِذْ قُلْتُمْ يَا مُوسَىٰ لَنْ نَصْبِرَ عَلَىٰ طَعَامٍ وَاحِدٍ فَادْعُ لَنَا رَبَّكَ يُخْرِجْ لَنَا مِمَّا تُنْبِتُ الْأَرْضُ مِنْ بَقْلِهَا وَقِثَّائِهَا وَفُومِهَا وَعَدَسِهَا وَبَصَلِهَا ۖ قَالَ أَتَسْتَبْدِلُونَ الَّذِي هُوَ أَدْنَىٰ بِالَّذِي هُوَ خَيْرٌ ۚ اهْبِطُوا مِصْرًا فَإِنَّ لَكُمْ مَا سَأَلْتُمْ ۗ وَضُرِبَتْ عَلَيْهِمُ الذِّلَّةُ وَالْمَسْكَنَةُ وَبَاءُوا بِغَضَبٍ مِنَ اللَّهِ ۗ ذَٰلِكَ بِأَنَّهُمْ كَانُوا يَكْفُرُونَ بِآيَاتِ اللَّهِ وَيَقْتُلُونَ النَّبِيِّينَ بِغَيْرِ الْحَقِّ ۗ ذَٰلِكَ بِمَا عَصَوْا وَكَانُوا يَعْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-27"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Taghabun",
    "Al-Baqarah",
    "Nuh",
    "Ad-Duhaa"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:62",
   "itemId": "quran-2-62-surah",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ آمَنُوا وَالَّذِينَ هَادُوا وَالنَّصَارَىٰ وَالصَّابِئِينَ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَعَمِلَ صَالِحًا فَلَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-27"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-'Asr",
    "Adh-Dhariyat",
    "Al-Mujadila",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:63",
   "itemId": "quran-2-63-surah",
   "section": "surah-2",
   "ar": "وَإِذْ أَخَذْنَا مِيثَاقَكُمْ وَرَفَعْنَا فَوْقَكُمُ الطُّورَ خُذُوا مَا آتَيْنَاكُمْ بِقُوَّةٍ وَاذْكُرُوا مَا فِيهِ لَعَلَّكُمْ تَتَّقُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-27"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Najm",
    "Al-Baqarah",
    "Sad",
    "'Abasa"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:64",
   "itemId": "quran-2-64-surah",
   "section": "surah-2",
   "ar": "ثُمَّ تَوَلَّيْتُمْ مِنْ بَعْدِ ذَٰلِكَ ۖ فَلَوْلَا فَضْلُ اللَّهِ عَلَيْكُمْ وَرَحْمَتُهُ لَكُنْتُمْ مِنَ الْخَاسِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-28"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Hadid",
    "Al-Inshiqaq",
    "Adh-Dhariyat"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:65",
   "itemId": "quran-2-65-surah",
   "section": "surah-2",
   "ar": "وَلَقَدْ عَلِمْتُمُ الَّذِينَ اعْتَدَوْا مِنْكُمْ فِي السَّبْتِ فَقُلْنَا لَهُمْ كُونُوا قِرَدَةً خَاسِئِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-28"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَجَعَلْنَاهَا",
    "يَسْتَفِزَّهُمْ",
    "تَثْقَفَنَّهُمْ",
    "وَرَأَيْتَهُمْ"
   ],
   "a": 0,
   "why": "The ayah reads: فَجَعَلْنَاهَا نَكَالًا لِمَا بَيْنَ يَدَيْهَا وَمَا خَلْفَهَا وَمَوْعِظَةً لِلْمُتَّقِينَ",
   "src": "Quran 2:66",
   "itemId": "quran-2-66-complete",
   "section": "surah-2",
   "ar": "ـــــــ نَكَالًا لِمَا بَيْنَ يَدَيْهَا وَمَا خَلْفَهَا وَمَوْعِظَةً لِلْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-28"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Ali 'Imran",
    "Adh-Dhariyat",
    "Al-Ahzab"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:66",
   "itemId": "quran-2-66-surah",
   "section": "surah-2",
   "ar": "فَجَعَلْنَاهَا نَكَالًا لِمَا بَيْنَ يَدَيْهَا وَمَا خَلْفَهَا وَمَوْعِظَةً لِلْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-28"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Fussilat",
    "Al-Ahzab",
    "At-Takwir"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:67",
   "itemId": "quran-2-67-surah",
   "section": "surah-2",
   "ar": "وَإِذْ قَالَ مُوسَىٰ لِقَوْمِهِ إِنَّ اللَّهَ يَأْمُرُكُمْ أَنْ تَذْبَحُوا بَقَرَةً ۖ قَالُوا أَتَتَّخِذُنَا هُزُوًا ۖ قَالَ أَعُوذُ بِاللَّهِ أَنْ أَكُونَ مِنَ الْجَاهِلِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-28"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Az-Zukhruf",
    "Al-Baqarah",
    "Ad-Duhaa",
    "Al-Qari'ah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:68",
   "itemId": "quran-2-68-surah",
   "section": "surah-2",
   "ar": "قَالُوا ادْعُ لَنَا رَبَّكَ يُبَيِّنْ لَنَا مَا هِيَ ۚ قَالَ إِنَّهُ يَقُولُ إِنَّهَا بَقَرَةٌ لَا فَارِضٌ وَلَا بِكْرٌ عَوَانٌ بَيْنَ ذَٰلِكَ ۖ فَافْعَلُوا مَا تُؤْمَرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-28"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Kafirun",
    "Al-Baqarah",
    "Al-Qamar",
    "Al-Furqan"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:69",
   "itemId": "quran-2-69-surah",
   "section": "surah-2",
   "ar": "قَالُوا ادْعُ لَنَا رَبَّكَ يُبَيِّنْ لَنَا مَا لَوْنُهَا ۚ قَالَ إِنَّهُ يَقُولُ إِنَّهَا بَقَرَةٌ صَفْرَاءُ فَاقِعٌ لَوْنُهَا تَسُرُّ النَّاظِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-28"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Ma'arij",
    "Al-Bayyinah",
    "Al-Ahzab"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:7",
   "itemId": "quran-2-7-surah",
   "section": "surah-2",
   "ar": "خَتَمَ اللَّهُ عَلَىٰ قُلُوبِهِمْ وَعَلَىٰ سَمْعِهِمْ ۖ وَعَلَىٰ أَبْصَارِهِمْ غِشَاوَةٌ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-28"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Luqman",
    "Al-A'la",
    "Al-Baqarah",
    "An-Naba"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:70",
   "itemId": "quran-2-70-surah",
   "section": "surah-2",
   "ar": "قَالُوا ادْعُ لَنَا رَبَّكَ يُبَيِّنْ لَنَا مَا هِيَ إِنَّ الْبَقَرَ تَشَابَهَ عَلَيْنَا وَإِنَّا إِنْ شَاءَ اللَّهُ لَمُهْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-28"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Hadid",
    "Al-Layl",
    "Al-Baqarah",
    "Al-Ahqaf"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:71",
   "itemId": "quran-2-71-surah",
   "section": "surah-2",
   "ar": "قَالَ إِنَّهُ يَقُولُ إِنَّهَا بَقَرَةٌ لَا ذَلُولٌ تُثِيرُ الْأَرْضَ وَلَا تَسْقِي الْحَرْثَ مُسَلَّمَةٌ لَا شِيَةَ فِيهَا ۚ قَالُوا الْآنَ جِئْتَ بِالْحَقِّ ۚ فَذَبَحُوهَا وَمَا كَادُوا يَفْعَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-28"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Luqman",
    "Al-Fatihah",
    "Al-Baqarah",
    "Al-Munafiqun"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:72",
   "itemId": "quran-2-72-surah",
   "section": "surah-2",
   "ar": "وَإِذْ قَتَلْتُمْ نَفْسًا فَادَّارَأْتُمْ فِيهَا ۖ وَاللَّهُ مُخْرِجٌ مَا كُنْتُمْ تَكْتُمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-29"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Mujadila",
    "Al-Qalam",
    "Maryam"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:73",
   "itemId": "quran-2-73-surah",
   "section": "surah-2",
   "ar": "فَقُلْنَا اضْرِبُوهُ بِبَعْضِهَا ۚ كَذَٰلِكَ يُحْيِي اللَّهُ الْمَوْتَىٰ وَيُرِيكُمْ آيَاتِهِ لَعَلَّكُمْ تَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-29"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Anbya",
    "At-Tur",
    "Al-Baqarah",
    "Al-Fil"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:74",
   "itemId": "quran-2-74-surah",
   "section": "surah-2",
   "ar": "ثُمَّ قَسَتْ قُلُوبُكُمْ مِنْ بَعْدِ ذَٰلِكَ فَهِيَ كَالْحِجَارَةِ أَوْ أَشَدُّ قَسْوَةً ۚ وَإِنَّ مِنَ الْحِجَارَةِ لَمَا يَتَفَجَّرُ مِنْهُ الْأَنْهَارُ ۚ وَإِنَّ مِنْهَا لَمَا يَشَّقَّقُ فَيَخْرُجُ مِنْهُ الْمَاءُ ۚ وَإِنَّ مِنْهَا لَمَا يَهْبِطُ مِنْ خَشْيَةِ اللَّهِ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-29"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "At-Tariq",
    "Al-'Asr",
    "An-Nasr"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:75",
   "itemId": "quran-2-75-surah",
   "section": "surah-2",
   "ar": "۞ أَفَتَطْمَعُونَ أَنْ يُؤْمِنُوا لَكُمْ وَقَدْ كَانَ فَرِيقٌ مِنْهُمْ يَسْمَعُونَ كَلَامَ اللَّهِ ثُمَّ يُحَرِّفُونَهُ مِنْ بَعْدِ مَا عَقَلُوهُ وَهُمْ يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-29"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Az-Zumar",
    "Al-Baqarah",
    "As-Saff",
    "Al-Ghashiyah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:76",
   "itemId": "quran-2-76-surah",
   "section": "surah-2",
   "ar": "وَإِذَا لَقُوا الَّذِينَ آمَنُوا قَالُوا آمَنَّا وَإِذَا خَلَا بَعْضُهُمْ إِلَىٰ بَعْضٍ قَالُوا أَتُحَدِّثُونَهُمْ بِمَا فَتَحَ اللَّهُ عَلَيْكُمْ لِيُحَاجُّوكُمْ بِهِ عِنْدَ رَبِّكُمْ ۚ أَفَلَا تَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-29"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِسُكَارَىٰ",
    "جَعَلَهَا",
    "الْعِبَادِ",
    "يَعْلَمُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: أَوَلَا يَعْلَمُونَ أَنَّ اللَّهَ يَعْلَمُ مَا يُسِرُّونَ وَمَا يُعْلِنُونَ",
   "src": "Quran 2:77",
   "itemId": "quran-2-77-complete",
   "section": "surah-2",
   "ar": "أَوَلَا ـــــــ أَنَّ اللَّهَ يَعْلَمُ مَا يُسِرُّونَ وَمَا يُعْلِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-29"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Mumtahanah",
    "Al-Ahqaf",
    "Al-Baqarah",
    "Ash-Shams"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:77",
   "itemId": "quran-2-77-surah",
   "section": "surah-2",
   "ar": "أَوَلَا يَعْلَمُونَ أَنَّ اللَّهَ يَعْلَمُ مَا يُسِرُّونَ وَمَا يُعْلِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-29"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Yunus",
    "Al-Baqarah",
    "Al-Anfal",
    "Al-Kahf"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:78",
   "itemId": "quran-2-78-surah",
   "section": "surah-2",
   "ar": "وَمِنْهُمْ أُمِّيُّونَ لَا يَعْلَمُونَ الْكِتَابَ إِلَّا أَمَانِيَّ وَإِنْ هُمْ إِلَّا يَظُنُّونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-29"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "'Abasa",
    "Al-Kawthar",
    "Al-Baqarah",
    "At-Takathur"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:79",
   "itemId": "quran-2-79-surah",
   "section": "surah-2",
   "ar": "فَوَيْلٌ لِلَّذِينَ يَكْتُبُونَ الْكِتَابَ بِأَيْدِيهِمْ ثُمَّ يَقُولُونَ هَٰذَا مِنْ عِنْدِ اللَّهِ لِيَشْتَرُوا بِهِ ثَمَنًا قَلِيلًا ۖ فَوَيْلٌ لَهُمْ مِمَّا كَتَبَتْ أَيْدِيهِمْ وَوَيْلٌ لَهُمْ مِمَّا يَكْسِبُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-29"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Az-Zumar",
    "Al-Ahqaf",
    "Al-Baqarah",
    "Al-Ma'un"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:8",
   "itemId": "quran-2-8-surah",
   "section": "surah-2",
   "ar": "وَمِنَ النَّاسِ مَنْ يَقُولُ آمَنَّا بِاللَّهِ وَبِالْيَوْمِ الْآخِرِ وَمَا هُمْ بِمُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-29"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ad-Duhaa",
    "Al-Baqarah",
    "Muhammad",
    "At-Taghabun"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:80",
   "itemId": "quran-2-80-surah",
   "section": "surah-2",
   "ar": "وَقَالُوا لَنْ تَمَسَّنَا النَّارُ إِلَّا أَيَّامًا مَعْدُودَةً ۚ قُلْ أَتَّخَذْتُمْ عِنْدَ اللَّهِ عَهْدًا فَلَنْ يُخْلِفَ اللَّهُ عَهْدَهُ ۖ أَمْ تَقُولُونَ عَلَى اللَّهِ مَا لَا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-30"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ash-Shams",
    "Al-Jinn",
    "Al-Qiyamah",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:81",
   "itemId": "quran-2-81-surah",
   "section": "surah-2",
   "ar": "بَلَىٰ مَنْ كَسَبَ سَيِّئَةً وَأَحَاطَتْ بِهِ خَطِيئَتُهُ فَأُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-30"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Furqan",
    "Al-Layl",
    "Al-Baqarah",
    "Al-Mutaffifin"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:82",
   "itemId": "quran-2-82-surah",
   "section": "surah-2",
   "ar": "وَالَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أُولَٰئِكَ أَصْحَابُ الْجَنَّةِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-30"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ma'arij",
    "Al-'Alaq",
    "An-Naml",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:83",
   "itemId": "quran-2-83-surah",
   "section": "surah-2",
   "ar": "وَإِذْ أَخَذْنَا مِيثَاقَ بَنِي إِسْرَائِيلَ لَا تَعْبُدُونَ إِلَّا اللَّهَ وَبِالْوَالِدَيْنِ إِحْسَانًا وَذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَقُولُوا لِلنَّاسِ حُسْنًا وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ ثُمَّ تَوَلَّيْتُمْ إِلَّا قَلِيلًا مِنْكُمْ وَأَنْتُمْ مُعْرِضُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-30"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Najm",
    "Al-Baqarah",
    "Ar-Rahman",
    "Ad-Duhaa"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:84",
   "itemId": "quran-2-84-surah",
   "section": "surah-2",
   "ar": "وَإِذْ أَخَذْنَا مِيثَاقَكُمْ لَا تَسْفِكُونَ دِمَاءَكُمْ وَلَا تُخْرِجُونَ أَنْفُسَكُمْ مِنْ دِيَارِكُمْ ثُمَّ أَقْرَرْتُمْ وَأَنْتُمْ تَشْهَدُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-30"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Hijr",
    "Al-An'am",
    "Al-Baqarah",
    "Al-'Alaq"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:85",
   "itemId": "quran-2-85-surah",
   "section": "surah-2",
   "ar": "ثُمَّ أَنْتُمْ هَٰؤُلَاءِ تَقْتُلُونَ أَنْفُسَكُمْ وَتُخْرِجُونَ فَرِيقًا مِنْكُمْ مِنْ دِيَارِهِمْ تَظَاهَرُونَ عَلَيْهِمْ بِالْإِثْمِ وَالْعُدْوَانِ وَإِنْ يَأْتُوكُمْ أُسَارَىٰ تُفَادُوهُمْ وَهُوَ مُحَرَّمٌ عَلَيْكُمْ إِخْرَاجُهُمْ ۚ أَفَتُؤْمِنُونَ بِبَعْضِ الْكِتَابِ وَتَكْفُرُونَ بِبَعْضٍ ۚ فَمَا جَزَاءُ مَنْ يَفْعَلُ ذَٰلِكَ مِنْكُمْ إِلَّا خِزْيٌ فِي الْحَيَاةِ الدُّنْيَا ۖ وَيَوْمَ الْقِيَامَةِ يُرَدُّونَ إِلَىٰ أَشَدِّ الْعَذَابِ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-30"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Masad",
    "Ad-Dukhan",
    "Al-Baqarah",
    "Al-Ahzab"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:86",
   "itemId": "quran-2-86-surah",
   "section": "surah-2",
   "ar": "أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الْحَيَاةَ الدُّنْيَا بِالْآخِرَةِ ۖ فَلَا يُخَفَّفُ عَنْهُمُ الْعَذَابُ وَلَا هُمْ يُنْصَرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-30"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Hud",
    "An-Naba",
    "Al-Ahzab"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:87",
   "itemId": "quran-2-87-surah",
   "section": "surah-2",
   "ar": "وَلَقَدْ آتَيْنَا مُوسَى الْكِتَابَ وَقَفَّيْنَا مِنْ بَعْدِهِ بِالرُّسُلِ ۖ وَآتَيْنَا عِيسَى ابْنَ مَرْيَمَ الْبَيِّنَاتِ وَأَيَّدْنَاهُ بِرُوحِ الْقُدُسِ ۗ أَفَكُلَّمَا جَاءَكُمْ رَسُولٌ بِمَا لَا تَهْوَىٰ أَنْفُسُكُمُ اسْتَكْبَرْتُمْ فَفَرِيقًا كَذَّبْتُمْ وَفَرِيقًا تَقْتُلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-30"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Nisa",
    "Az-Zukhruf",
    "Al-A'raf",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:88",
   "itemId": "quran-2-88-surah",
   "section": "surah-2",
   "ar": "وَقَالُوا قُلُوبُنَا غُلْفٌ ۚ بَلْ لَعَنَهُمُ اللَّهُ بِكُفْرِهِمْ فَقَلِيلًا مَا يُؤْمِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-30"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Ma'idah",
    "Ya-Sin",
    "Al-A'la"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:89",
   "itemId": "quran-2-89-surah",
   "section": "surah-2",
   "ar": "وَلَمَّا جَاءَهُمْ كِتَابٌ مِنْ عِنْدِ اللَّهِ مُصَدِّقٌ لِمَا مَعَهُمْ وَكَانُوا مِنْ قَبْلُ يَسْتَفْتِحُونَ عَلَى الَّذِينَ كَفَرُوا فَلَمَّا جَاءَهُمْ مَا عَرَفُوا كَفَرُوا بِهِ ۚ فَلَعْنَةُ اللَّهِ عَلَى الْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-31"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِالصَّلَاةِ",
    "يُخَادِعُونَ",
    "فَغُلِبُوا",
    "أَهْوَاءَهُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: يُخَادِعُونَ اللَّهَ وَالَّذِينَ آمَنُوا وَمَا يَخْدَعُونَ إِلَّا أَنْفُسَهُمْ وَمَا يَشْعُرُونَ",
   "src": "Quran 2:9",
   "itemId": "quran-2-9-complete",
   "section": "surah-2",
   "ar": "ـــــــ اللَّهَ وَالَّذِينَ آمَنُوا وَمَا يَخْدَعُونَ إِلَّا أَنْفُسَهُمْ وَمَا يَشْعُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-31"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Hashr",
    "Al-Baqarah",
    "Al-Ghashiyah",
    "Az-Zalzalah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:9",
   "itemId": "quran-2-9-surah",
   "section": "surah-2",
   "ar": "يُخَادِعُونَ اللَّهَ وَالَّذِينَ آمَنُوا وَمَا يَخْدَعُونَ إِلَّا أَنْفُسَهُمْ وَمَا يَشْعُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-31"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Mu'minun",
    "At-Tin",
    "Al-Baqarah",
    "Al-Qari'ah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:90",
   "itemId": "quran-2-90-surah",
   "section": "surah-2",
   "ar": "بِئْسَمَا اشْتَرَوْا بِهِ أَنْفُسَهُمْ أَنْ يَكْفُرُوا بِمَا أَنْزَلَ اللَّهُ بَغْيًا أَنْ يُنَزِّلَ اللَّهُ مِنْ فَضْلِهِ عَلَىٰ مَنْ يَشَاءُ مِنْ عِبَادِهِ ۖ فَبَاءُوا بِغَضَبٍ عَلَىٰ غَضَبٍ ۚ وَلِلْكَافِرِينَ عَذَابٌ مُهِينٌ",
   "science": "quran",
   "game": "quran-surah-2-beginner-31"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-'Alaq",
    "Al-Masad",
    "At-Tur"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:91",
   "itemId": "quran-2-91-surah",
   "section": "surah-2",
   "ar": "وَإِذَا قِيلَ لَهُمْ آمِنُوا بِمَا أَنْزَلَ اللَّهُ قَالُوا نُؤْمِنُ بِمَا أُنْزِلَ عَلَيْنَا وَيَكْفُرُونَ بِمَا وَرَاءَهُ وَهُوَ الْحَقُّ مُصَدِّقًا لِمَا مَعَهُمْ ۗ قُلْ فَلِمَ تَقْتُلُونَ أَنْبِيَاءَ اللَّهِ مِنْ قَبْلُ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-31"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Isra",
    "Ad-Duhaa",
    "Al-Inshiqaq",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:92",
   "itemId": "quran-2-92-surah",
   "section": "surah-2",
   "ar": "۞ وَلَقَدْ جَاءَكُمْ مُوسَىٰ بِالْبَيِّنَاتِ ثُمَّ اتَّخَذْتُمُ الْعِجْلَ مِنْ بَعْدِهِ وَأَنْتُمْ ظَالِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-31"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Jinn",
    "Al-Baqarah",
    "Al-Humazah",
    "Al-Fil"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:93",
   "itemId": "quran-2-93-surah",
   "section": "surah-2",
   "ar": "وَإِذْ أَخَذْنَا مِيثَاقَكُمْ وَرَفَعْنَا فَوْقَكُمُ الطُّورَ خُذُوا مَا آتَيْنَاكُمْ بِقُوَّةٍ وَاسْمَعُوا ۖ قَالُوا سَمِعْنَا وَعَصَيْنَا وَأُشْرِبُوا فِي قُلُوبِهِمُ الْعِجْلَ بِكُفْرِهِمْ ۚ قُلْ بِئْسَمَا يَأْمُرُكُمْ بِهِ إِيمَانُكُمْ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-31"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Balad",
    "Al-Baqarah",
    "Al-Fatihah",
    "Al-Hashr"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:94",
   "itemId": "quran-2-94-surah",
   "section": "surah-2",
   "ar": "قُلْ إِنْ كَانَتْ لَكُمُ الدَّارُ الْآخِرَةُ عِنْدَ اللَّهِ خَالِصَةً مِنْ دُونِ النَّاسِ فَتَمَنَّوُا الْمَوْتَ إِنْ كُنْتُمْ صَادِقِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-31"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَالصَّالِحَاتُ",
    "وَنَجَّيْنَاهُمْ",
    "بِالظَّالِمِينَ",
    "الْأَحَادِيثِ"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَنْ يَتَمَنَّوْهُ أَبَدًا بِمَا قَدَّمَتْ أَيْدِيهِمْ ۗ وَاللَّهُ عَلِيمٌ بِالظَّالِمِينَ",
   "src": "Quran 2:95",
   "itemId": "quran-2-95-complete",
   "section": "surah-2",
   "ar": "وَلَنْ يَتَمَنَّوْهُ أَبَدًا بِمَا قَدَّمَتْ أَيْدِيهِمْ ۗ وَاللَّهُ عَلِيمٌ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-beginner-31"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qalam",
    "Al-Mulk",
    "Ash-Shams",
    "Al-Baqarah"
   ],
   "a": 3,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:95",
   "itemId": "quran-2-95-surah",
   "section": "surah-2",
   "ar": "وَلَنْ يَتَمَنَّوْهُ أَبَدًا بِمَا قَدَّمَتْ أَيْدِيهِمْ ۗ وَاللَّهُ عَلِيمٌ بِالظَّالِمِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-32"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Az-Zalzalah",
    "Az-Zukhruf",
    "Al-Baqarah",
    "An-Nazi'at"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:96",
   "itemId": "quran-2-96-surah",
   "section": "surah-2",
   "ar": "وَلَتَجِدَنَّهُمْ أَحْرَصَ النَّاسِ عَلَىٰ حَيَاةٍ وَمِنَ الَّذِينَ أَشْرَكُوا ۚ يَوَدُّ أَحَدُهُمْ لَوْ يُعَمَّرُ أَلْفَ سَنَةٍ وَمَا هُوَ بِمُزَحْزِحِهِ مِنَ الْعَذَابِ أَنْ يُعَمَّرَ ۗ وَاللَّهُ بَصِيرٌ بِمَا يَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-32"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Baqarah",
    "Al-Kahf",
    "Al-Isra",
    "Qaf"
   ],
   "a": 0,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:97",
   "itemId": "quran-2-97-surah",
   "section": "surah-2",
   "ar": "قُلْ مَنْ كَانَ عَدُوًّا لِجِبْرِيلَ فَإِنَّهُ نَزَّلَهُ عَلَىٰ قَلْبِكَ بِإِذْنِ اللَّهِ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَهُدًى وَبُشْرَىٰ لِلْمُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-32"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qari'ah",
    "Al-Baqarah",
    "An-Naml",
    "An-Nisa"
   ],
   "a": 1,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:98",
   "itemId": "quran-2-98-surah",
   "section": "surah-2",
   "ar": "مَنْ كَانَ عَدُوًّا لِلَّهِ وَمَلَائِكَتِهِ وَرُسُلِهِ وَجِبْرِيلَ وَمِيكَالَ فَإِنَّ اللَّهَ عَدُوٌّ لِلْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-32"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ar-Rum",
    "Ash-Shuraa",
    "Al-Baqarah",
    "At-Tin"
   ],
   "a": 2,
   "why": "This ayah is from Surah Al-Baqarah (2).",
   "src": "Quran 2:99",
   "itemId": "quran-2-99-surah",
   "section": "surah-2",
   "ar": "وَلَقَدْ أَنْزَلْنَا إِلَيْكَ آيَاتٍ بَيِّنَاتٍ ۖ وَمَا يَكْفُرُ بِهَا إِلَّا الْفَاسِقُونَ",
   "science": "quran",
   "game": "quran-surah-2-beginner-32"
  },
  {
   "q": "How many ayahs are in Surah Al-Baqarah?",
   "opts": [
    "286",
    "287",
    "285",
    "288"
   ],
   "a": 0,
   "why": "Surah Al-Baqarah has 286 ayahs.",
   "src": "The standard mushaf (surah 2)",
   "itemId": "quran-2-meta-count",
   "section": "surah-2",
   "science": "quran",
   "game": "quran-surah-2-beginner-32"
  },
  {
   "q": "Which surah comes right after Surah Al-Baqarah?",
   "opts": [
    "Al-Muzzammil",
    "Al-Fatihah",
    "Ali 'Imran",
    "Al-Masad"
   ],
   "a": 2,
   "why": "It is followed by Surah Ali 'Imran (3).",
   "src": "The standard mushaf (surah 2)",
   "itemId": "quran-2-meta-next",
   "section": "surah-2",
   "science": "quran",
   "game": "quran-surah-2-beginner-32"
  },
  {
   "q": "Which surah comes right before Surah Al-Baqarah?",
   "opts": [
    "Al-Fatihah",
    "At-Tur",
    "Al-Inshiqaq",
    "An-Nisa"
   ],
   "a": 0,
   "why": "It comes after Surah Al-Fatihah (1).",
   "src": "The standard mushaf (surah 2)",
   "itemId": "quran-2-meta-prev",
   "section": "surah-2",
   "science": "quran",
   "game": "quran-surah-2-beginner-32"
  },
  {
   "q": "Which of these surahs was revealed in Madinah?",
   "opts": [
    "Al-Haqqah",
    "Al-Baqarah",
    "Al-Waqi'ah",
    "Ash-Shu'ara"
   ],
   "a": 1,
   "why": "Surah Al-Baqarah was revealed in Madinah.",
   "src": "The standard mushaf (surah 2)",
   "itemId": "quran-2-meta-rev",
   "section": "surah-2",
   "science": "quran",
   "game": "quran-surah-2-beginner-32"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Mumtahanah",
    "Ali 'Imran",
    "As-Saff",
    "Al-Qasas"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:10",
   "itemId": "quran-3-10-surah",
   "section": "surah-3",
   "ar": "إِنَّ الَّذِينَ كَفَرُوا لَنْ تُغْنِيَ عَنْهُمْ أَمْوَالُهُمْ وَلَا أَوْلَادُهُمْ مِنَ اللَّهِ شَيْئًا ۖ وَأُولَٰئِكَ هُمْ وَقُودُ النَّارِ",
   "science": "quran",
   "game": "quran-surah-3-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Az-Zukhruf",
    "Ali 'Imran",
    "An-Naml",
    "Al-Anbya"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:100",
   "itemId": "quran-3-100-surah",
   "section": "surah-3",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا إِنْ تُطِيعُوا فَرِيقًا مِنَ الَّذِينَ أُوتُوا الْكِتَابَ يَرُدُّوكُمْ بَعْدَ إِيمَانِكُمْ كَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Yusuf",
    "Saba",
    "Al-Jathiyah",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:101",
   "itemId": "quran-3-101-surah",
   "section": "surah-3",
   "ar": "وَكَيْفَ تَكْفُرُونَ وَأَنْتُمْ تُتْلَىٰ عَلَيْكُمْ آيَاتُ اللَّهِ وَفِيكُمْ رَسُولُهُ ۗ وَمَنْ يَعْتَصِمْ بِاللَّهِ فَقَدْ هُدِيَ إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ",
   "science": "quran",
   "game": "quran-surah-3-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Taha",
    "Al-Ikhlas",
    "Ali 'Imran",
    "Al-Ma'idah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:102",
   "itemId": "quran-3-102-surah",
   "section": "surah-3",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ وَلَا تَمُوتُنَّ إِلَّا وَأَنْتُمْ مُسْلِمُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Az-Zukhruf",
    "Al-Furqan",
    "Yunus",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:103",
   "itemId": "quran-3-103-surah",
   "section": "surah-3",
   "ar": "وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا ۚ وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ إِذْ كُنْتُمْ أَعْدَاءً فَأَلَّفَ بَيْنَ قُلُوبِكُمْ فَأَصْبَحْتُمْ بِنِعْمَتِهِ إِخْوَانًا وَكُنْتُمْ عَلَىٰ شَفَا حُفْرَةٍ مِنَ النَّارِ فَأَنْقَذَكُمْ مِنْهَا ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمْ آيَاتِهِ لَعَلَّكُمْ تَهْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fil",
    "Al-'Adiyat",
    "Al-Ikhlas",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:104",
   "itemId": "quran-3-104-surah",
   "section": "surah-3",
   "ar": "وَلْتَكُنْ مِنْكُمْ أُمَّةٌ يَدْعُونَ إِلَى الْخَيْرِ وَيَأْمُرُونَ بِالْمَعْرُوفِ وَيَنْهَوْنَ عَنِ الْمُنْكَرِ ۚ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qadr",
    "Al-Hujurat",
    "Ibrahim",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:105",
   "itemId": "quran-3-105-surah",
   "section": "surah-3",
   "ar": "وَلَا تَكُونُوا كَالَّذِينَ تَفَرَّقُوا وَاخْتَلَفُوا مِنْ بَعْدِ مَا جَاءَهُمُ الْبَيِّنَاتُ ۚ وَأُولَٰئِكَ لَهُمْ عَذَابٌ عَظِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "As-Saffat",
    "Qaf",
    "Al-A'raf",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:106",
   "itemId": "quran-3-106-surah",
   "section": "surah-3",
   "ar": "يَوْمَ تَبْيَضُّ وُجُوهٌ وَتَسْوَدُّ وُجُوهٌ ۚ فَأَمَّا الَّذِينَ اسْوَدَّتْ وُجُوهُهُمْ أَكَفَرْتُمْ بَعْدَ إِيمَانِكُمْ فَذُوقُوا الْعَذَابَ بِمَا كُنْتُمْ تَكْفُرُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-1"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "فَآتِهِمْ",
    "وُجُوهُهُمْ",
    "أَمْثَلُهُمْ",
    "أَخَّرْتَنِي"
   ],
   "a": 1,
   "why": "The ayah reads: وَأَمَّا الَّذِينَ ابْيَضَّتْ وُجُوهُهُمْ فَفِي رَحْمَةِ اللَّهِ هُمْ فِيهَا خَالِدُونَ",
   "src": "Quran 3:107",
   "itemId": "quran-3-107-complete",
   "section": "surah-3",
   "ar": "وَأَمَّا الَّذِينَ ابْيَضَّتْ ـــــــ فَفِي رَحْمَةِ اللَّهِ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fath",
    "Al-Mulk",
    "Al-Ghashiyah",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:107",
   "itemId": "quran-3-107-surah",
   "section": "surah-3",
   "ar": "وَأَمَّا الَّذِينَ ابْيَضَّتْ وُجُوهُهُمْ فَفِي رَحْمَةِ اللَّهِ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-1"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fath",
    "Al-Jinn",
    "Ali 'Imran",
    "Al-Humazah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:108",
   "itemId": "quran-3-108-surah",
   "section": "surah-3",
   "ar": "تِلْكَ آيَاتُ اللَّهِ نَتْلُوهَا عَلَيْكَ بِالْحَقِّ ۗ وَمَا اللَّهُ يُرِيدُ ظُلْمًا لِلْعَالَمِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "Hud",
    "Taha",
    "Al-Jathiyah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:109",
   "itemId": "quran-3-109-surah",
   "section": "surah-3",
   "ar": "وَلِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۚ وَإِلَى اللَّهِ تُرْجَعُ الْأُمُورُ",
   "science": "quran",
   "game": "quran-surah-3-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "At-Tariq",
    "Az-Zalzalah",
    "Muhammad"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:11",
   "itemId": "quran-3-11-surah",
   "section": "surah-3",
   "ar": "كَدَأْبِ آلِ فِرْعَوْنَ وَالَّذِينَ مِنْ قَبْلِهِمْ ۚ كَذَّبُوا بِآيَاتِنَا فَأَخَذَهُمُ اللَّهُ بِذُنُوبِهِمْ ۗ وَاللَّهُ شَدِيدُ الْعِقَابِ",
   "science": "quran",
   "game": "quran-surah-3-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ikhlas",
    "Al-Ma'idah",
    "Ar-Rum",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:110",
   "itemId": "quran-3-110-surah",
   "section": "surah-3",
   "ar": "كُنْتُمْ خَيْرَ أُمَّةٍ أُخْرِجَتْ لِلنَّاسِ تَأْمُرُونَ بِالْمَعْرُوفِ وَتَنْهَوْنَ عَنِ الْمُنْكَرِ وَتُؤْمِنُونَ بِاللَّهِ ۗ وَلَوْ آمَنَ أَهْلُ الْكِتَابِ لَكَانَ خَيْرًا لَهُمْ ۚ مِنْهُمُ الْمُؤْمِنُونَ وَأَكْثَرُهُمُ الْفَاسِقُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Fatir",
    "Az-Zukhruf",
    "Ali 'Imran",
    "An-Naml"
   ],
   "a": 2,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:111",
   "itemId": "quran-3-111-surah",
   "section": "surah-3",
   "ar": "لَنْ يَضُرُّوكُمْ إِلَّا أَذًى ۖ وَإِنْ يُقَاتِلُوكُمْ يُوَلُّوكُمُ الْأَدْبَارَ ثُمَّ لَا يُنْصَرُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "Az-Zumar",
    "Al-Humazah",
    "Al-Fatihah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:112",
   "itemId": "quran-3-112-surah",
   "section": "surah-3",
   "ar": "ضُرِبَتْ عَلَيْهِمُ الذِّلَّةُ أَيْنَ مَا ثُقِفُوا إِلَّا بِحَبْلٍ مِنَ اللَّهِ وَحَبْلٍ مِنَ النَّاسِ وَبَاءُوا بِغَضَبٍ مِنَ اللَّهِ وَضُرِبَتْ عَلَيْهِمُ الْمَسْكَنَةُ ۚ ذَٰلِكَ بِأَنَّهُمْ كَانُوا يَكْفُرُونَ بِآيَاتِ اللَّهِ وَيَقْتُلُونَ الْأَنْبِيَاءَ بِغَيْرِ حَقٍّ ۚ ذَٰلِكَ بِمَا عَصَوْا وَكَانُوا يَعْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Jumu'ah",
    "Al-Qiyamah",
    "Ali 'Imran",
    "Ash-Shuraa"
   ],
   "a": 2,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:113",
   "itemId": "quran-3-113-surah",
   "section": "surah-3",
   "ar": "۞ لَيْسُوا سَوَاءً ۗ مِنْ أَهْلِ الْكِتَابِ أُمَّةٌ قَائِمَةٌ يَتْلُونَ آيَاتِ اللَّهِ آنَاءَ اللَّيْلِ وَهُمْ يَسْجُدُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "Fussilat",
    "An-Nas",
    "Az-Zumar"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:114",
   "itemId": "quran-3-114-surah",
   "section": "surah-3",
   "ar": "يُؤْمِنُونَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَيَأْمُرُونَ بِالْمَعْرُوفِ وَيَنْهَوْنَ عَنِ الْمُنْكَرِ وَيُسَارِعُونَ فِي الْخَيْرَاتِ وَأُولَٰئِكَ مِنَ الصَّالِحِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-2"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يَثْقَفُوكُمْ",
    "بِالْمُتَّقِينَ",
    "وَالنُّجُومُ",
    "لِتَأْكُلُوا"
   ],
   "a": 1,
   "why": "The ayah reads: وَمَا يَفْعَلُوا مِنْ خَيْرٍ فَلَنْ يُكْفَرُوهُ ۗ وَاللَّهُ عَلِيمٌ بِالْمُتَّقِينَ",
   "src": "Quran 3:115",
   "itemId": "quran-3-115-complete",
   "section": "surah-3",
   "ar": "وَمَا يَفْعَلُوا مِنْ خَيْرٍ فَلَنْ يُكْفَرُوهُ ۗ وَاللَّهُ عَلِيمٌ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "Sad",
    "Al-Falaq",
    "Al-A'la"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:115",
   "itemId": "quran-3-115-surah",
   "section": "surah-3",
   "ar": "وَمَا يَفْعَلُوا مِنْ خَيْرٍ فَلَنْ يُكْفَرُوهُ ۗ وَاللَّهُ عَلِيمٌ بِالْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-2"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Furqan",
    "Ali 'Imran",
    "At-Takathur",
    "Al-Jumu'ah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:116",
   "itemId": "quran-3-116-surah",
   "section": "surah-3",
   "ar": "إِنَّ الَّذِينَ كَفَرُوا لَنْ تُغْنِيَ عَنْهُمْ أَمْوَالُهُمْ وَلَا أَوْلَادُهُمْ مِنَ اللَّهِ شَيْئًا ۖ وَأُولَٰئِكَ أَصْحَابُ النَّارِ ۚ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Fath",
    "Ali 'Imran",
    "Al-Insan",
    "Fussilat"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:117",
   "itemId": "quran-3-117-surah",
   "section": "surah-3",
   "ar": "مَثَلُ مَا يُنْفِقُونَ فِي هَٰذِهِ الْحَيَاةِ الدُّنْيَا كَمَثَلِ رِيحٍ فِيهَا صِرٌّ أَصَابَتْ حَرْثَ قَوْمٍ ظَلَمُوا أَنْفُسَهُمْ فَأَهْلَكَتْهُ ۚ وَمَا ظَلَمَهُمُ اللَّهُ وَلَٰكِنْ أَنْفُسَهُمْ يَظْلِمُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "As-Saffat",
    "Al-Anbya",
    "Ali 'Imran",
    "At-Taghabun"
   ],
   "a": 2,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:118",
   "itemId": "quran-3-118-surah",
   "section": "surah-3",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَتَّخِذُوا بِطَانَةً مِنْ دُونِكُمْ لَا يَأْلُونَكُمْ خَبَالًا وَدُّوا مَا عَنِتُّمْ قَدْ بَدَتِ الْبَغْضَاءُ مِنْ أَفْوَاهِهِمْ وَمَا تُخْفِي صُدُورُهُمْ أَكْبَرُ ۚ قَدْ بَيَّنَّا لَكُمُ الْآيَاتِ ۖ إِنْ كُنْتُمْ تَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "An-Nisa",
    "Al-Fajr",
    "Al-Qalam"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:119",
   "itemId": "quran-3-119-surah",
   "section": "surah-3",
   "ar": "هَا أَنْتُمْ أُولَاءِ تُحِبُّونَهُمْ وَلَا يُحِبُّونَكُمْ وَتُؤْمِنُونَ بِالْكِتَابِ كُلِّهِ وَإِذَا لَقُوكُمْ قَالُوا آمَنَّا وَإِذَا خَلَوْا عَضُّوا عَلَيْكُمُ الْأَنَامِلَ مِنَ الْغَيْظِ ۚ قُلْ مُوتُوا بِغَيْظِكُمْ ۗ إِنَّ اللَّهَ عَلِيمٌ بِذَاتِ الصُّدُورِ",
   "science": "quran",
   "game": "quran-surah-3-beginner-3"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "فُجُورَهَا",
    "وَآلِهَتَكَ",
    "سَتُغْلَبُونَ",
    "فَكَثَّرَكُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: قُلْ لِلَّذِينَ كَفَرُوا سَتُغْلَبُونَ وَتُحْشَرُونَ إِلَىٰ جَهَنَّمَ ۚ وَبِئْسَ الْمِهَادُ",
   "src": "Quran 3:12",
   "itemId": "quran-3-12-complete",
   "section": "surah-3",
   "ar": "قُلْ لِلَّذِينَ كَفَرُوا ـــــــ وَتُحْشَرُونَ إِلَىٰ جَهَنَّمَ ۚ وَبِئْسَ الْمِهَادُ",
   "science": "quran",
   "game": "quran-surah-3-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Muddaththir",
    "Ali 'Imran",
    "Al-Munafiqun",
    "Adh-Dhariyat"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:12",
   "itemId": "quran-3-12-surah",
   "section": "surah-3",
   "ar": "قُلْ لِلَّذِينَ كَفَرُوا سَتُغْلَبُونَ وَتُحْشَرُونَ إِلَىٰ جَهَنَّمَ ۚ وَبِئْسَ الْمِهَادُ",
   "science": "quran",
   "game": "quran-surah-3-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "Ash-Shu'ara",
    "Al-A'raf",
    "Az-Zumar"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:120",
   "itemId": "quran-3-120-surah",
   "section": "surah-3",
   "ar": "إِنْ تَمْسَسْكُمْ حَسَنَةٌ تَسُؤْهُمْ وَإِنْ تُصِبْكُمْ سَيِّئَةٌ يَفْرَحُوا بِهَا ۖ وَإِنْ تَصْبِرُوا وَتَتَّقُوا لَا يَضُرُّكُمْ كَيْدُهُمْ شَيْئًا ۗ إِنَّ اللَّهَ بِمَا يَعْمَلُونَ مُحِيطٌ",
   "science": "quran",
   "game": "quran-surah-3-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-'Ankabut",
    "An-Nisa",
    "Al-Kawthar",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:121",
   "itemId": "quran-3-121-surah",
   "section": "surah-3",
   "ar": "وَإِذْ غَدَوْتَ مِنْ أَهْلِكَ تُبَوِّئُ الْمُؤْمِنِينَ مَقَاعِدَ لِلْقِتَالِ ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "As-Sajdah",
    "Hud",
    "Al-Fath",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:122",
   "itemId": "quran-3-122-surah",
   "section": "surah-3",
   "ar": "إِذْ هَمَّتْ طَائِفَتَانِ مِنْكُمْ أَنْ تَفْشَلَا وَاللَّهُ وَلِيُّهُمَا ۗ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ma'idah",
    "Ali 'Imran",
    "Al-Hijr",
    "Al-Layl"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:123",
   "itemId": "quran-3-123-surah",
   "section": "surah-3",
   "ar": "وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنْتُمْ أَذِلَّةٌ ۖ فَاتَّقُوا اللَّهَ لَعَلَّكُمْ تَشْكُرُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-3"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Takathur",
    "Al-A'raf",
    "Al-Buruj",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:124",
   "itemId": "quran-3-124-surah",
   "section": "surah-3",
   "ar": "إِذْ تَقُولُ لِلْمُؤْمِنِينَ أَلَنْ يَكْفِيَكُمْ أَنْ يُمِدَّكُمْ رَبُّكُمْ بِثَلَاثَةِ آلَافٍ مِنَ الْمَلَائِكَةِ مُنْزَلِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Maryam",
    "Ad-Duhaa",
    "Ali 'Imran",
    "Al-Bayyinah"
   ],
   "a": 2,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:125",
   "itemId": "quran-3-125-surah",
   "section": "surah-3",
   "ar": "بَلَىٰ ۚ إِنْ تَصْبِرُوا وَتَتَّقُوا وَيَأْتُوكُمْ مِنْ فَوْرِهِمْ هَٰذَا يُمْدِدْكُمْ رَبُّكُمْ بِخَمْسَةِ آلَافٍ مِنَ الْمَلَائِكَةِ مُسَوِّمِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Haqqah",
    "Ghafir",
    "Ali 'Imran",
    "Ad-Duhaa"
   ],
   "a": 2,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:126",
   "itemId": "quran-3-126-surah",
   "section": "surah-3",
   "ar": "وَمَا جَعَلَهُ اللَّهُ إِلَّا بُشْرَىٰ لَكُمْ وَلِتَطْمَئِنَّ قُلُوبُكُمْ بِهِ ۗ وَمَا النَّصْرُ إِلَّا مِنْ عِنْدِ اللَّهِ الْعَزِيزِ الْحَكِيمِ",
   "science": "quran",
   "game": "quran-surah-3-beginner-4"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَلِلرَّسُولِ",
    "بِآبَائِنَا",
    "الْفَوَاحِشَ",
    "فَيَنْقَلِبُوا"
   ],
   "a": 3,
   "why": "The ayah reads: لِيَقْطَعَ طَرَفًا مِنَ الَّذِينَ كَفَرُوا أَوْ يَكْبِتَهُمْ فَيَنْقَلِبُوا خَائِبِينَ",
   "src": "Quran 3:127",
   "itemId": "quran-3-127-complete",
   "section": "surah-3",
   "ar": "لِيَقْطَعَ طَرَفًا مِنَ الَّذِينَ كَفَرُوا أَوْ يَكْبِتَهُمْ ـــــــ خَائِبِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Layl",
    "Ali 'Imran",
    "Al-Fajr",
    "Al-Munafiqun"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:127",
   "itemId": "quran-3-127-surah",
   "section": "surah-3",
   "ar": "لِيَقْطَعَ طَرَفًا مِنَ الَّذِينَ كَفَرُوا أَوْ يَكْبِتَهُمْ فَيَنْقَلِبُوا خَائِبِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Muddaththir",
    "Az-Zumar",
    "At-Talaq",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:128",
   "itemId": "quran-3-128-surah",
   "section": "surah-3",
   "ar": "لَيْسَ لَكَ مِنَ الْأَمْرِ شَيْءٌ أَوْ يَتُوبَ عَلَيْهِمْ أَوْ يُعَذِّبَهُمْ فَإِنَّهُمْ ظَالِمُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "Al-Kafirun",
    "Al-Balad",
    "Al-A'raf"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:129",
   "itemId": "quran-3-129-surah",
   "section": "surah-3",
   "ar": "وَلِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۚ يَغْفِرُ لِمَنْ يَشَاءُ وَيُعَذِّبُ مَنْ يَشَاءُ ۚ وَاللَّهُ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Naml",
    "Al-Fajr",
    "Al-Hashr",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:13",
   "itemId": "quran-3-13-surah",
   "section": "surah-3",
   "ar": "قَدْ كَانَ لَكُمْ آيَةٌ فِي فِئَتَيْنِ الْتَقَتَا ۖ فِئَةٌ تُقَاتِلُ فِي سَبِيلِ اللَّهِ وَأُخْرَىٰ كَافِرَةٌ يَرَوْنَهُمْ مِثْلَيْهِمْ رَأْيَ الْعَيْنِ ۚ وَاللَّهُ يُؤَيِّدُ بِنَصْرِهِ مَنْ يَشَاءُ ۗ إِنَّ فِي ذَٰلِكَ لَعِبْرَةً لِأُولِي الْأَبْصَارِ",
   "science": "quran",
   "game": "quran-surah-3-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ya-Sin",
    "At-Tahrim",
    "Al-Hashr",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:130",
   "itemId": "quran-3-130-surah",
   "section": "surah-3",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا الرِّبَا أَضْعَافًا مُضَاعَفَةً ۖ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-4"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "لَهَدَيْنَاكُمْ",
    "لِلْكَافِرِينَ",
    "الْمُسَبِّحُونَ",
    "فَيَسْتَحْيِي"
   ],
   "a": 1,
   "why": "The ayah reads: وَاتَّقُوا النَّارَ الَّتِي أُعِدَّتْ لِلْكَافِرِينَ",
   "src": "Quran 3:131",
   "itemId": "quran-3-131-complete",
   "section": "surah-3",
   "ar": "وَاتَّقُوا النَّارَ الَّتِي أُعِدَّتْ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-beginner-4"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Buruj",
    "Al-Jumu'ah",
    "Al-Jathiyah",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:131",
   "itemId": "quran-3-131-surah",
   "section": "surah-3",
   "ar": "وَاتَّقُوا النَّارَ الَّتِي أُعِدَّتْ لِلْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-5"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْإِنْسَانُ",
    "الصَّالِحُونَ",
    "مُتَقَلَّبَكُمْ",
    "وَأَطِيعُوا"
   ],
   "a": 3,
   "why": "The ayah reads: وَأَطِيعُوا اللَّهَ وَالرَّسُولَ لَعَلَّكُمْ تُرْحَمُونَ",
   "src": "Quran 3:132",
   "itemId": "quran-3-132-complete",
   "section": "surah-3",
   "ar": "ـــــــ اللَّهَ وَالرَّسُولَ لَعَلَّكُمْ تُرْحَمُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "Al-Mulk",
    "Al-Mumtahanah",
    "Al-Ma'idah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:132",
   "itemId": "quran-3-132-surah",
   "section": "surah-3",
   "ar": "وَأَطِيعُوا اللَّهَ وَالرَّسُولَ لَعَلَّكُمْ تُرْحَمُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Kawthar",
    "Ali 'Imran",
    "Al-Hijr",
    "As-Sajdah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:133",
   "itemId": "quran-3-133-surah",
   "section": "surah-3",
   "ar": "۞ وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ مِنْ رَبِّكُمْ وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ أُعِدَّتْ لِلْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "At-Tahrim",
    "Ad-Duhaa",
    "Adh-Dhariyat"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:134",
   "itemId": "quran-3-134-surah",
   "section": "surah-3",
   "ar": "الَّذِينَ يُنْفِقُونَ فِي السَّرَّاءِ وَالضَّرَّاءِ وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ikhlas",
    "Ar-Rahman",
    "Al-Hashr",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:135",
   "itemId": "quran-3-135-surah",
   "section": "surah-3",
   "ar": "وَالَّذِينَ إِذَا فَعَلُوا فَاحِشَةً أَوْ ظَلَمُوا أَنْفُسَهُمْ ذَكَرُوا اللَّهَ فَاسْتَغْفَرُوا لِذُنُوبِهِمْ وَمَنْ يَغْفِرُ الذُّنُوبَ إِلَّا اللَّهُ وَلَمْ يُصِرُّوا عَلَىٰ مَا فَعَلُوا وَهُمْ يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Inshiqaq",
    "Al-Balad",
    "Ali 'Imran",
    "Al-Fath"
   ],
   "a": 2,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:136",
   "itemId": "quran-3-136-surah",
   "section": "surah-3",
   "ar": "أُولَٰئِكَ جَزَاؤُهُمْ مَغْفِرَةٌ مِنْ رَبِّهِمْ وَجَنَّاتٌ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا ۚ وَنِعْمَ أَجْرُ الْعَامِلِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "An-Nazi'at",
    "Ar-Rum",
    "Ali 'Imran",
    "As-Saff"
   ],
   "a": 2,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:137",
   "itemId": "quran-3-137-surah",
   "section": "surah-3",
   "ar": "قَدْ خَلَتْ مِنْ قَبْلِكُمْ سُنَنٌ فَسِيرُوا فِي الْأَرْضِ فَانْظُرُوا كَيْفَ كَانَ عَاقِبَةُ الْمُكَذِّبِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-5"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "لِلْمُتَّقِينَ",
    "أَبُوهُمَا",
    "وَيَذَرُهُمْ",
    "وَاخْشَوْنِ"
   ],
   "a": 0,
   "why": "The ayah reads: هَٰذَا بَيَانٌ لِلنَّاسِ وَهُدًى وَمَوْعِظَةٌ لِلْمُتَّقِينَ",
   "src": "Quran 3:138",
   "itemId": "quran-3-138-complete",
   "section": "surah-3",
   "ar": "هَٰذَا بَيَانٌ لِلنَّاسِ وَهُدًى وَمَوْعِظَةٌ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-beginner-5"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Tin",
    "Al-Ghashiyah",
    "An-Naba",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:138",
   "itemId": "quran-3-138-surah",
   "section": "surah-3",
   "ar": "هَٰذَا بَيَانٌ لِلنَّاسِ وَهُدًى وَمَوْعِظَةٌ لِلْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-5"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "التَّعَفُّفِ",
    "الْأَعْلَوْنَ",
    "يَتَكَبَّرُونَ",
    "فَانْقَلَبُوا"
   ],
   "a": 1,
   "why": "The ayah reads: وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنْتُمُ الْأَعْلَوْنَ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "src": "Quran 3:139",
   "itemId": "quran-3-139-complete",
   "section": "surah-3",
   "ar": "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنْتُمُ ـــــــ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ghafir",
    "Al-Haqqah",
    "Ali 'Imran",
    "Al-Fath"
   ],
   "a": 2,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:139",
   "itemId": "quran-3-139-surah",
   "section": "surah-3",
   "ar": "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنْتُمُ الْأَعْلَوْنَ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Isra",
    "Al-An'am",
    "Adh-Dhariyat",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:14",
   "itemId": "quran-3-14-surah",
   "section": "surah-3",
   "ar": "زُيِّنَ لِلنَّاسِ حُبُّ الشَّهَوَاتِ مِنَ النِّسَاءِ وَالْبَنِينَ وَالْقَنَاطِيرِ الْمُقَنْطَرَةِ مِنَ الذَّهَبِ وَالْفِضَّةِ وَالْخَيْلِ الْمُسَوَّمَةِ وَالْأَنْعَامِ وَالْحَرْثِ ۗ ذَٰلِكَ مَتَاعُ الْحَيَاةِ الدُّنْيَا ۖ وَاللَّهُ عِنْدَهُ حُسْنُ الْمَآبِ",
   "science": "quran",
   "game": "quran-surah-3-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Hashr",
    "Ad-Dukhan",
    "Al-'Adiyat",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:140",
   "itemId": "quran-3-140-surah",
   "section": "surah-3",
   "ar": "إِنْ يَمْسَسْكُمْ قَرْحٌ فَقَدْ مَسَّ الْقَوْمَ قَرْحٌ مِثْلُهُ ۚ وَتِلْكَ الْأَيَّامُ نُدَاوِلُهَا بَيْنَ النَّاسِ وَلِيَعْلَمَ اللَّهُ الَّذِينَ آمَنُوا وَيَتَّخِذَ مِنْكُمْ شُهَدَاءَ ۗ وَاللَّهُ لَا يُحِبُّ الظَّالِمِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-6"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "لَنَحْشُرَنَّهُمْ",
    "الْكَافِرِينَ",
    "أَمْوَالَكُمْ",
    "يَتَعَارَفُونَ"
   ],
   "a": 1,
   "why": "The ayah reads: وَلِيُمَحِّصَ اللَّهُ الَّذِينَ آمَنُوا وَيَمْحَقَ الْكَافِرِينَ",
   "src": "Quran 3:141",
   "itemId": "quran-3-141-complete",
   "section": "surah-3",
   "ar": "وَلِيُمَحِّصَ اللَّهُ الَّذِينَ آمَنُوا وَيَمْحَقَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Hijr",
    "Ali 'Imran",
    "Al-'Ankabut",
    "An-Najm"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:141",
   "itemId": "quran-3-141-surah",
   "section": "surah-3",
   "ar": "وَلِيُمَحِّصَ اللَّهُ الَّذِينَ آمَنُوا وَيَمْحَقَ الْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ad-Duhaa",
    "Al-Hajj",
    "Al-Anbya",
    "Ali 'Imran"
   ],
   "a": 3,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:142",
   "itemId": "quran-3-142-surah",
   "section": "surah-3",
   "ar": "أَمْ حَسِبْتُمْ أَنْ تَدْخُلُوا الْجَنَّةَ وَلَمَّا يَعْلَمِ اللَّهُ الَّذِينَ جَاهَدُوا مِنْكُمْ وَيَعْلَمَ الصَّابِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Jathiyah",
    "Ali 'Imran",
    "An-Nas",
    "Quraysh"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:143",
   "itemId": "quran-3-143-surah",
   "section": "surah-3",
   "ar": "وَلَقَدْ كُنْتُمْ تَمَنَّوْنَ الْمَوْتَ مِنْ قَبْلِ أَنْ تَلْقَوْهُ فَقَدْ رَأَيْتُمُوهُ وَأَنْتُمْ تَنْظُرُونَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "Al-Hujurat",
    "Al-Ahzab",
    "Ad-Duhaa"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:144",
   "itemId": "quran-3-144-surah",
   "section": "surah-3",
   "ar": "وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ قَدْ خَلَتْ مِنْ قَبْلِهِ الرُّسُلُ ۚ أَفَإِنْ مَاتَ أَوْ قُتِلَ انْقَلَبْتُمْ عَلَىٰ أَعْقَابِكُمْ ۚ وَمَنْ يَنْقَلِبْ عَلَىٰ عَقِبَيْهِ فَلَنْ يَضُرَّ اللَّهَ شَيْئًا ۗ وَسَيَجْزِي اللَّهُ الشَّاكِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "At-Tariq",
    "Ali 'Imran",
    "Al-Fath",
    "Al-Humazah"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:145",
   "itemId": "quran-3-145-surah",
   "section": "surah-3",
   "ar": "وَمَا كَانَ لِنَفْسٍ أَنْ تَمُوتَ إِلَّا بِإِذْنِ اللَّهِ كِتَابًا مُؤَجَّلًا ۗ وَمَنْ يُرِدْ ثَوَابَ الدُّنْيَا نُؤْتِهِ مِنْهَا وَمَنْ يُرِدْ ثَوَابَ الْآخِرَةِ نُؤْتِهِ مِنْهَا ۚ وَسَنَجْزِي الشَّاكِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-6"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Ma'arij",
    "Al-Qari'ah",
    "Ali 'Imran",
    "At-Takathur"
   ],
   "a": 2,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:146",
   "itemId": "quran-3-146-surah",
   "section": "surah-3",
   "ar": "وَكَأَيِّنْ مِنْ نَبِيٍّ قَاتَلَ مَعَهُ رِبِّيُّونَ كَثِيرٌ فَمَا وَهَنُوا لِمَا أَصَابَهُمْ فِي سَبِيلِ اللَّهِ وَمَا ضَعُفُوا وَمَا اسْتَكَانُوا ۗ وَاللَّهُ يُحِبُّ الصَّابِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qadr",
    "Ali 'Imran",
    "Ar-Ra'd",
    "An-Nazi'at"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:147",
   "itemId": "quran-3-147-surah",
   "section": "surah-3",
   "ar": "وَمَا كَانَ قَوْلَهُمْ إِلَّا أَنْ قَالُوا رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "Al-Anfal",
    "Al-Hujurat",
    "Al-Mumtahanah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:148",
   "itemId": "quran-3-148-surah",
   "section": "surah-3",
   "ar": "فَآتَاهُمُ اللَّهُ ثَوَابَ الدُّنْيَا وَحُسْنَ ثَوَابِ الْآخِرَةِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Al-Qamar",
    "Al-Baqarah",
    "Ali 'Imran",
    "Al-Ikhlas"
   ],
   "a": 2,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:149",
   "itemId": "quran-3-149-surah",
   "section": "surah-3",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا إِنْ تُطِيعُوا الَّذِينَ كَفَرُوا يَرُدُّوكُمْ عَلَىٰ أَعْقَابِكُمْ فَتَنْقَلِبُوا خَاسِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ash-Sharh",
    "Ali 'Imran",
    "Yunus",
    "Adh-Dhariyat"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:15",
   "itemId": "quran-3-15-surah",
   "section": "surah-3",
   "ar": "۞ قُلْ أَؤُنَبِّئُكُمْ بِخَيْرٍ مِنْ ذَٰلِكُمْ ۚ لِلَّذِينَ اتَّقَوْا عِنْدَ رَبِّهِمْ جَنَّاتٌ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا وَأَزْوَاجٌ مُطَهَّرَةٌ وَرِضْوَانٌ مِنَ اللَّهِ ۗ وَاللَّهُ بَصِيرٌ بِالْعِبَادِ",
   "science": "quran",
   "game": "quran-surah-3-beginner-7"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْمَعْلُومِ",
    "وَحَفِظْنَاهَا",
    "النَّاصِرِينَ",
    "أَتَصْبِرُونَ"
   ],
   "a": 2,
   "why": "The ayah reads: بَلِ اللَّهُ مَوْلَاكُمْ ۖ وَهُوَ خَيْرُ النَّاصِرِينَ",
   "src": "Quran 3:150",
   "itemId": "quran-3-150-complete",
   "section": "surah-3",
   "ar": "بَلِ اللَّهُ مَوْلَاكُمْ ۖ وَهُوَ خَيْرُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Nuh",
    "Ali 'Imran",
    "Al-Hajj",
    "An-Nur"
   ],
   "a": 1,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:150",
   "itemId": "quran-3-150-surah",
   "section": "surah-3",
   "ar": "بَلِ اللَّهُ مَوْلَاكُمْ ۖ وَهُوَ خَيْرُ النَّاصِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "Al-Balad",
    "Al-Inshiqaq",
    "Al-Mursalat"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:151",
   "itemId": "quran-3-151-surah",
   "section": "surah-3",
   "ar": "سَنُلْقِي فِي قُلُوبِ الَّذِينَ كَفَرُوا الرُّعْبَ بِمَا أَشْرَكُوا بِاللَّهِ مَا لَمْ يُنَزِّلْ بِهِ سُلْطَانًا ۖ وَمَأْوَاهُمُ النَّارُ ۚ وَبِئْسَ مَثْوَى الظَّالِمِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-7"
  },
  {
   "q": "Which surah is this ayah from?",
   "opts": [
    "Ali 'Imran",
    "An-Najm",
    "Al-Kafirun",
    "Az-Zalzalah"
   ],
   "a": 0,
   "why": "This ayah is from Surah Ali 'Imran (3).",
   "src": "Quran 3:152",
   "itemId": "quran-3-152-surah",
   "section": "surah-3",
   "ar": "وَلَقَدْ صَدَقَكُمُ اللَّهُ وَعْدَهُ إِذْ تَحُسُّونَهُمْ بِإِذْنِهِ ۖ حَتَّىٰ إِذَا فَشِلْتُمْ وَتَنَازَعْتُمْ فِي الْأَمْرِ وَعَصَيْتُمْ مِنْ بَعْدِ مَا أَرَاكُمْ مَا تُحِبُّونَ ۚ مِنْكُمْ مَنْ يُرِيدُ الدُّنْيَا وَمِنْكُمْ مَنْ يُرِيدُ الْآخِرَةَ ۚ ثُمَّ صَرَفَكُمْ عَنْهُمْ لِيَبْتَلِيَكُمْ ۖ وَلَقَدْ عَفَا عَنْكُمْ ۗ وَاللَّهُ ذُو فَضْلٍ عَلَى الْمُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-3-beginner-7"
  }
 ],
 "intermediate": [
  {
   "q": "Which ayah comes right after this one in Surah Al-Fatihah?",
   "opts": [
    "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    "مَالِكِ يَوْمِ الدِّينِ",
    "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"
   ],
   "a": 0,
   "why": "It is ayah 2 of the surah.",
   "src": "Quran 1:2",
   "itemId": "quran-1-1-next",
   "section": "surah-1",
   "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
   "science": "quran",
   "game": "quran-surah-1-intermediate-1"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Fatihah?",
   "opts": [
    "مَالِكِ يَوْمِ الدِّينِ",
    "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    "الرَّحْمَٰنِ الرَّحِيمِ",
    "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ"
   ],
   "a": 2,
   "why": "It is ayah 3 of the surah.",
   "src": "Quran 1:3",
   "itemId": "quran-1-2-next",
   "section": "surah-1",
   "ar": "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
   "science": "quran",
   "game": "quran-surah-1-intermediate-1"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Fatihah?",
   "opts": [
    "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
    "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    "مَالِكِ يَوْمِ الدِّينِ"
   ],
   "a": 3,
   "why": "It is ayah 4 of the surah.",
   "src": "Quran 1:4",
   "itemId": "quran-1-3-next",
   "section": "surah-1",
   "ar": "الرَّحْمَٰنِ الرَّحِيمِ",
   "science": "quran",
   "game": "quran-surah-1-intermediate-1"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Fatihah?",
   "opts": [
    "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
    "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ"
   ],
   "a": 0,
   "why": "It is ayah 5 of the surah.",
   "src": "Quran 1:5",
   "itemId": "quran-1-4-next",
   "section": "surah-1",
   "ar": "مَالِكِ يَوْمِ الدِّينِ",
   "science": "quran",
   "game": "quran-surah-1-intermediate-1"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Fatihah?",
   "opts": [
    "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    "الرَّحْمَٰنِ الرَّحِيمِ"
   ],
   "a": 0,
   "why": "It is ayah 6 of the surah.",
   "src": "Quran 1:6",
   "itemId": "quran-1-5-next",
   "section": "surah-1",
   "ar": "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
   "science": "quran",
   "game": "quran-surah-1-intermediate-1"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Fatihah?",
   "opts": [
    "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
    "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    "مَالِكِ يَوْمِ الدِّينِ"
   ],
   "a": 1,
   "why": "It is ayah 7 of the surah.",
   "src": "Quran 1:7",
   "itemId": "quran-1-6-next",
   "section": "surah-1",
   "ar": "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
   "science": "quran",
   "game": "quran-surah-1-intermediate-1"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "۞ تِلْكَ الرُّسُلُ فَضَّلْنَا بَعْضَهُمْ عَلَىٰ بَعْضٍ ۘ مِنْهُمْ مَنْ كَلَّمَ اللَّهُ ۖ وَرَفَعَ بَعْضَهُمْ دَرَجَاتٍ ۚ وَآتَيْنَا عِيسَى ابْنَ مَرْيَمَ الْبَيِّنَاتِ وَأَيَّدْنَاهُ بِرُوحِ الْقُدُسِ ۗ وَلَوْ شَاءَ اللَّهُ مَا اقْتَتَلَ الَّذِينَ مِنْ بَعْدِهِمْ مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَاتُ وَلَٰكِنِ اخْتَلَفُوا فَمِنْهُمْ مَنْ آمَنَ وَمِنْهُمْ مَنْ كَفَرَ ۚ وَلَوْ شَاءَ اللَّهُ مَا اقْتَتَلُوا وَلَٰكِنَّ اللَّهَ يَفْعَلُ مَا يُرِيدُ",
    "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ",
    "آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ",
    "فَهَزَمُوهُمْ بِإِذْنِ اللَّهِ وَقَتَلَ دَاوُودُ جَالُوتَ وَآتَاهُ اللَّهُ الْمُلْكَ وَالْحِكْمَةَ وَعَلَّمَهُ مِمَّا يَشَاءُ ۗ وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ بَعْضَهُمْ بِبَعْضٍ لَفَسَدَتِ الْأَرْضُ وَلَٰكِنَّ اللَّهَ ذُو فَضْلٍ عَلَى الْعَالَمِينَ"
   ],
   "a": 1,
   "why": "It is ayah 2 of the surah.",
   "src": "Quran 2:2",
   "itemId": "quran-2-1-next",
   "section": "surah-2",
   "ar": "الم",
   "science": "quran",
   "game": "quran-surah-2-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "قُلُوبِهِمْ",
    "الْأُمُورُ",
    "تِلَاوَتِهِ",
    "بِحَامِلِينَ"
   ],
   "a": 0,
   "why": "The ayah reads: فِي قُلُوبِهِمْ مَرَضٌ فَزَادَهُمُ اللَّهُ مَرَضًا ۖ وَلَهُمْ عَذَابٌ أَلِيمٌ بِمَا كَانُوا يَكْذِبُونَ",
   "src": "Quran 2:10",
   "itemId": "quran-2-10-complete",
   "section": "surah-2",
   "ar": "فِي ـــــــ مَرَضٌ فَزَادَهُمُ اللَّهُ مَرَضًا ۖ وَلَهُمْ عَذَابٌ أَلِيمٌ بِمَا كَانُوا يَكْذِبُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لِيَسْأَلَ",
    "أَوَكُلَّمَا",
    "تَنْفَعُهَا",
    "السَّاقُ"
   ],
   "a": 1,
   "why": "The ayah reads: أَوَكُلَّمَا عَاهَدُوا عَهْدًا نَبَذَهُ فَرِيقٌ مِنْهُمْ ۚ بَلْ أَكْثَرُهُمْ لَا يُؤْمِنُونَ",
   "src": "Quran 2:100",
   "itemId": "quran-2-100-complete",
   "section": "surah-2",
   "ar": "ـــــــ عَاهَدُوا عَهْدًا نَبَذَهُ فَرِيقٌ مِنْهُمْ ۚ بَلْ أَكْثَرُهُمْ لَا يُؤْمِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لِمَسَاكِينَ",
    "الْكِتَابَ",
    "الْأَهِلَّةِ",
    "الْفِئَتَانِ"
   ],
   "a": 1,
   "why": "The ayah reads: وَلَمَّا جَاءَهُمْ رَسُولٌ مِنْ عِنْدِ اللَّهِ مُصَدِّقٌ لِمَا مَعَهُمْ نَبَذَ فَرِيقٌ مِنَ الَّذِينَ أُوتُوا الْكِتَابَ كِتَابَ اللَّهِ وَرَاءَ ظُهُورِهِمْ كَأَنَّهُمْ لَا يَعْلَمُونَ",
   "src": "Quran 2:101",
   "itemId": "quran-2-101-complete",
   "section": "surah-2",
   "ar": "وَلَمَّا جَاءَهُمْ رَسُولٌ مِنْ عِنْدِ اللَّهِ مُصَدِّقٌ لِمَا مَعَهُمْ نَبَذَ فَرِيقٌ مِنَ الَّذِينَ أُوتُوا ـــــــ كِتَابَ اللَّهِ وَرَاءَ ظُهُورِهِمْ كَأَنَّهُمْ لَا يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَمَوَالِيكُمْ",
    "يُخْرِجَنَّكُمَا",
    "فَيَتَعَلَّمُونَ",
    "فَانْقَلَبُوا"
   ],
   "a": 2,
   "why": "The ayah reads: وَاتَّبَعُوا مَا تَتْلُو الشَّيَاطِينُ عَلَىٰ مُلْكِ سُلَيْمَانَ ۖ وَمَا كَفَرَ سُلَيْمَانُ وَلَٰكِنَّ الشَّيَاطِينَ كَفَرُوا يُعَلِّمُونَ النَّاسَ السِّحْرَ وَمَا أُنْزِلَ عَلَى الْمَلَكَيْنِ بِبَابِلَ هَارُوتَ وَمَارُوتَ ۚ وَمَا يُعَلِّمَانِ مِنْ أَحَدٍ حَتَّىٰ يَقُولَا إِنَّمَا نَحْنُ فِتْنَةٌ فَلَا تَكْفُرْ ۖ فَيَتَعَلَّمُونَ مِنْهُمَا مَا يُفَرِّقُونَ بِهِ بَيْنَ الْمَرْءِ وَزَوْجِهِ ۚ وَمَا هُمْ بِضَارِّينَ بِهِ مِنْ أَحَدٍ إِلَّا بِإِذْنِ اللَّهِ ۚ وَيَتَعَلَّمُونَ مَا يَضُرُّهُمْ وَلَا يَنْفَعُهُمْ ۚ وَلَقَدْ عَلِمُوا لَمَنِ اشْتَرَاهُ مَا لَهُ فِي الْآخِرَةِ مِنْ خَلَاقٍ ۚ وَلَبِئْسَ مَا شَرَوْا بِهِ أَنْفُسَهُمْ ۚ لَوْ كَانُوا يَعْلَمُونَ",
   "src": "Quran 2:102",
   "itemId": "quran-2-102-complete",
   "section": "surah-2",
   "ar": "وَاتَّبَعُوا مَا تَتْلُو الشَّيَاطِينُ عَلَىٰ مُلْكِ سُلَيْمَانَ ۖ وَمَا كَفَرَ سُلَيْمَانُ وَلَٰكِنَّ الشَّيَاطِينَ كَفَرُوا يُعَلِّمُونَ النَّاسَ السِّحْرَ وَمَا أُنْزِلَ عَلَى الْمَلَكَيْنِ بِبَابِلَ هَارُوتَ وَمَارُوتَ ۚ وَمَا يُعَلِّمَانِ مِنْ أَحَدٍ حَتَّىٰ يَقُولَا إِنَّمَا نَحْنُ فِتْنَةٌ فَلَا تَكْفُرْ ۖ ـــــــ مِنْهُمَا مَا يُفَرِّقُونَ بِهِ بَيْنَ الْمَرْءِ وَزَوْجِهِ ۚ وَمَا هُمْ بِضَارِّينَ بِهِ مِنْ أَحَدٍ إِلَّا بِإِذْنِ اللَّهِ ۚ وَيَتَعَلَّمُونَ مَا يَضُرُّهُمْ وَلَا يَنْفَعُهُمْ ۚ وَلَقَدْ عَلِمُوا لَمَنِ اشْتَرَاهُ مَا لَهُ فِي الْآخِرَةِ مِنْ خَلَاقٍ ۚ وَلَبِئْسَ مَا شَرَوْا بِهِ أَنْفُسَهُمْ ۚ لَوْ كَانُوا يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَيُسْتَهْزَأُ",
    "مَغَارَاتٍ",
    "وَاتَّقَوْا",
    "تَذَرْهُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَوْ أَنَّهُمْ آمَنُوا وَاتَّقَوْا لَمَثُوبَةٌ مِنْ عِنْدِ اللَّهِ خَيْرٌ ۖ لَوْ كَانُوا يَعْلَمُونَ",
   "src": "Quran 2:103",
   "itemId": "quran-2-103-complete",
   "section": "surah-2",
   "ar": "وَلَوْ أَنَّهُمْ آمَنُوا ـــــــ لَمَثُوبَةٌ مِنْ عِنْدِ اللَّهِ خَيْرٌ ۖ لَوْ كَانُوا يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَوْلِيَاؤُكُمْ",
    "بِمِيثَاقِهِمْ",
    "الْكَافِرُونَ",
    "وَلِلْكَافِرِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَقُولُوا رَاعِنَا وَقُولُوا انْظُرْنَا وَاسْمَعُوا ۗ وَلِلْكَافِرِينَ عَذَابٌ أَلِيمٌ",
   "src": "Quran 2:104",
   "itemId": "quran-2-104-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَقُولُوا رَاعِنَا وَقُولُوا انْظُرْنَا وَاسْمَعُوا ۗ ـــــــ عَذَابٌ أَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَلْيُقَاتِلْ",
    "الْمُشْرِكِينَ",
    "أَوْلَادَهُمْ",
    "إِسْرَائِيلَ"
   ],
   "a": 1,
   "why": "The ayah reads: مَا يَوَدُّ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَلَا الْمُشْرِكِينَ أَنْ يُنَزَّلَ عَلَيْكُمْ مِنْ خَيْرٍ مِنْ رَبِّكُمْ ۗ وَاللَّهُ يَخْتَصُّ بِرَحْمَتِهِ مَنْ يَشَاءُ ۚ وَاللَّهُ ذُو الْفَضْلِ الْعَظِيمِ",
   "src": "Quran 2:105",
   "itemId": "quran-2-105-complete",
   "section": "surah-2",
   "ar": "مَا يَوَدُّ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَلَا ـــــــ أَنْ يُنَزَّلَ عَلَيْكُمْ مِنْ خَيْرٍ مِنْ رَبِّكُمْ ۗ وَاللَّهُ يَخْتَصُّ بِرَحْمَتِهِ مَنْ يَشَاءُ ۚ وَاللَّهُ ذُو الْفَضْلِ الْعَظِيمِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَامْضُوا",
    "نُنْسِهَا",
    "بِالصِّدْقِ",
    "الرَّزَّاقُ"
   ],
   "a": 1,
   "why": "The ayah reads: ۞ مَا نَنْسَخْ مِنْ آيَةٍ أَوْ نُنْسِهَا نَأْتِ بِخَيْرٍ مِنْهَا أَوْ مِثْلِهَا ۗ أَلَمْ تَعْلَمْ أَنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "src": "Quran 2:106",
   "itemId": "quran-2-106-complete",
   "section": "surah-2",
   "ar": "۞ مَا نَنْسَخْ مِنْ آيَةٍ أَوْ ـــــــ نَأْتِ بِخَيْرٍ مِنْهَا أَوْ مِثْلِهَا ۗ أَلَمْ تَعْلَمْ أَنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَيَجْعَلُونَ",
    "السَّمَاوَاتِ",
    "الْمِحْرَابِ",
    "الْمَسْجُورِ"
   ],
   "a": 1,
   "why": "The ayah reads: أَلَمْ تَعْلَمْ أَنَّ اللَّهَ لَهُ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ ۗ وَمَا لَكُمْ مِنْ دُونِ اللَّهِ مِنْ وَلِيٍّ وَلَا نَصِيرٍ",
   "src": "Quran 2:107",
   "itemId": "quran-2-107-complete",
   "section": "surah-2",
   "ar": "أَلَمْ تَعْلَمْ أَنَّ اللَّهَ لَهُ مُلْكُ ـــــــ وَالْأَرْضِ ۗ وَمَا لَكُمْ مِنْ دُونِ اللَّهِ مِنْ وَلِيٍّ وَلَا نَصِيرٍ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْأُخْتَيْنِ",
    "سَمَّيْتُمُوهَا",
    "بِالْإِيمَانِ",
    "الْمُهْتَدِي"
   ],
   "a": 2,
   "why": "The ayah reads: أَمْ تُرِيدُونَ أَنْ تَسْأَلُوا رَسُولَكُمْ كَمَا سُئِلَ مُوسَىٰ مِنْ قَبْلُ ۗ وَمَنْ يَتَبَدَّلِ الْكُفْرَ بِالْإِيمَانِ فَقَدْ ضَلَّ سَوَاءَ السَّبِيلِ",
   "src": "Quran 2:108",
   "itemId": "quran-2-108-complete",
   "section": "surah-2",
   "ar": "أَمْ تُرِيدُونَ أَنْ تَسْأَلُوا رَسُولَكُمْ كَمَا سُئِلَ مُوسَىٰ مِنْ قَبْلُ ۗ وَمَنْ يَتَبَدَّلِ الْكُفْرَ ـــــــ فَقَدْ ضَلَّ سَوَاءَ السَّبِيلِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَرُدُّونَكُمْ",
    "الرَّسُولُ",
    "بِالرُّوحِ",
    "وَأَفْئِدَةً"
   ],
   "a": 0,
   "why": "The ayah reads: وَدَّ كَثِيرٌ مِنْ أَهْلِ الْكِتَابِ لَوْ يَرُدُّونَكُمْ مِنْ بَعْدِ إِيمَانِكُمْ كُفَّارًا حَسَدًا مِنْ عِنْدِ أَنْفُسِهِمْ مِنْ بَعْدِ مَا تَبَيَّنَ لَهُمُ الْحَقُّ ۖ فَاعْفُوا وَاصْفَحُوا حَتَّىٰ يَأْتِيَ اللَّهُ بِأَمْرِهِ ۗ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "src": "Quran 2:109",
   "itemId": "quran-2-109-complete",
   "section": "surah-2",
   "ar": "وَدَّ كَثِيرٌ مِنْ أَهْلِ الْكِتَابِ لَوْ ـــــــ مِنْ بَعْدِ إِيمَانِكُمْ كُفَّارًا حَسَدًا مِنْ عِنْدِ أَنْفُسِهِمْ مِنْ بَعْدِ مَا تَبَيَّنَ لَهُمُ الْحَقُّ ۖ فَاعْفُوا وَاصْفَحُوا حَتَّىٰ يَأْتِيَ اللَّهُ بِأَمْرِهِ ۗ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَعَمُوا",
    "تُفْسِدُوا",
    "فَمَتِّعُوهُنَّ",
    "وَيَسْتَخْلِفْ"
   ],
   "a": 1,
   "why": "The ayah reads: وَإِذَا قِيلَ لَهُمْ لَا تُفْسِدُوا فِي الْأَرْضِ قَالُوا إِنَّمَا نَحْنُ مُصْلِحُونَ",
   "src": "Quran 2:11",
   "itemId": "quran-2-11-complete",
   "section": "surah-2",
   "ar": "وَإِذَا قِيلَ لَهُمْ لَا ـــــــ فِي الْأَرْضِ قَالُوا إِنَّمَا نَحْنُ مُصْلِحُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-2"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَتْلُونَهُ حَقَّ تِلَاوَتِهِ أُولَٰئِكَ يُؤْمِنُونَ بِهِ ۗ وَمَنْ يَكْفُرْ بِهِ فَأُولَٰئِكَ هُمُ الْخَاسِرُونَ",
    "وَلَا تَلْبِسُوا الْحَقَّ بِالْبَاطِلِ وَتَكْتُمُوا الْحَقَّ وَأَنْتُمْ تَعْلَمُونَ",
    "أَلَا إِنَّهُمْ هُمُ الْمُفْسِدُونَ وَلَٰكِنْ لَا يَشْعُرُونَ",
    "وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۖ وَإِنَّهُ لَلْحَقُّ مِنْ رَبِّكَ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ"
   ],
   "a": 2,
   "why": "It is ayah 12 of the surah.",
   "src": "Quran 2:12",
   "itemId": "quran-2-11-next",
   "section": "surah-2",
   "ar": "وَإِذَا قِيلَ لَهُمْ لَا تُفْسِدُوا فِي الْأَرْضِ قَالُوا إِنَّمَا نَحْنُ مُصْلِحُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "إِبْرَاهِيمَ",
    "وَأَقِيمُوا",
    "الْأَرْحَامُ",
    "تَعْجَبُونَ"
   ],
   "a": 1,
   "why": "The ayah reads: وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ ۚ وَمَا تُقَدِّمُوا لِأَنْفُسِكُمْ مِنْ خَيْرٍ تَجِدُوهُ عِنْدَ اللَّهِ ۗ إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "src": "Quran 2:110",
   "itemId": "quran-2-110-complete",
   "section": "surah-2",
   "ar": "ـــــــ الصَّلَاةَ وَآتُوا الزَّكَاةَ ۚ وَمَا تُقَدِّمُوا لِأَنْفُسِكُمْ مِنْ خَيْرٍ تَجِدُوهُ عِنْدَ اللَّهِ ۗ إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْإِيمَانَ",
    "يَسْتَكْبِرُونَ",
    "فَقَالُوا",
    "أَمَانِيُّهُمْ"
   ],
   "a": 3,
   "why": "The ayah reads: وَقَالُوا لَنْ يَدْخُلَ الْجَنَّةَ إِلَّا مَنْ كَانَ هُودًا أَوْ نَصَارَىٰ ۗ تِلْكَ أَمَانِيُّهُمْ ۗ قُلْ هَاتُوا بُرْهَانَكُمْ إِنْ كُنْتُمْ صَادِقِينَ",
   "src": "Quran 2:111",
   "itemId": "quran-2-111-complete",
   "section": "surah-2",
   "ar": "وَقَالُوا لَنْ يَدْخُلَ الْجَنَّةَ إِلَّا مَنْ كَانَ هُودًا أَوْ نَصَارَىٰ ۗ تِلْكَ ـــــــ ۗ قُلْ هَاتُوا بُرْهَانَكُمْ إِنْ كُنْتُمْ صَادِقِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْقِسْمَةَ",
    "أَمَرَكُمُ",
    "يَحْزَنُونَ",
    "مُتَحَرِّفًا"
   ],
   "a": 2,
   "why": "The ayah reads: بَلَىٰ مَنْ أَسْلَمَ وَجْهَهُ لِلَّهِ وَهُوَ مُحْسِنٌ فَلَهُ أَجْرُهُ عِنْدَ رَبِّهِ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "src": "Quran 2:112",
   "itemId": "quran-2-112-complete",
   "section": "surah-2",
   "ar": "بَلَىٰ مَنْ أَسْلَمَ وَجْهَهُ لِلَّهِ وَهُوَ مُحْسِنٌ فَلَهُ أَجْرُهُ عِنْدَ رَبِّهِ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَاجْعَلْهُ",
    "الْقِيَامَةِ",
    "تَتَفَرَّقُوا",
    "وَآتَاهُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: وَقَالَتِ الْيَهُودُ لَيْسَتِ النَّصَارَىٰ عَلَىٰ شَيْءٍ وَقَالَتِ النَّصَارَىٰ لَيْسَتِ الْيَهُودُ عَلَىٰ شَيْءٍ وَهُمْ يَتْلُونَ الْكِتَابَ ۗ كَذَٰلِكَ قَالَ الَّذِينَ لَا يَعْلَمُونَ مِثْلَ قَوْلِهِمْ ۚ فَاللَّهُ يَحْكُمُ بَيْنَهُمْ يَوْمَ الْقِيَامَةِ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ",
   "src": "Quran 2:113",
   "itemId": "quran-2-113-complete",
   "section": "surah-2",
   "ar": "وَقَالَتِ الْيَهُودُ لَيْسَتِ النَّصَارَىٰ عَلَىٰ شَيْءٍ وَقَالَتِ النَّصَارَىٰ لَيْسَتِ الْيَهُودُ عَلَىٰ شَيْءٍ وَهُمْ يَتْلُونَ الْكِتَابَ ۗ كَذَٰلِكَ قَالَ الَّذِينَ لَا يَعْلَمُونَ مِثْلَ قَوْلِهِمْ ۚ فَاللَّهُ يَحْكُمُ بَيْنَهُمْ يَوْمَ ـــــــ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "مُسْتَقِيمٍ",
    "وَأَكْثَرُهُمْ",
    "يَدْخُلُوهَا",
    "الزَّارِعُونَ"
   ],
   "a": 2,
   "why": "The ayah reads: وَمَنْ أَظْلَمُ مِمَّنْ مَنَعَ مَسَاجِدَ اللَّهِ أَنْ يُذْكَرَ فِيهَا اسْمُهُ وَسَعَىٰ فِي خَرَابِهَا ۚ أُولَٰئِكَ مَا كَانَ لَهُمْ أَنْ يَدْخُلُوهَا إِلَّا خَائِفِينَ ۚ لَهُمْ فِي الدُّنْيَا خِزْيٌ وَلَهُمْ فِي الْآخِرَةِ عَذَابٌ عَظِيمٌ",
   "src": "Quran 2:114",
   "itemId": "quran-2-114-complete",
   "section": "surah-2",
   "ar": "وَمَنْ أَظْلَمُ مِمَّنْ مَنَعَ مَسَاجِدَ اللَّهِ أَنْ يُذْكَرَ فِيهَا اسْمُهُ وَسَعَىٰ فِي خَرَابِهَا ۚ أُولَٰئِكَ مَا كَانَ لَهُمْ أَنْ ـــــــ إِلَّا خَائِفِينَ ۚ لَهُمْ فِي الدُّنْيَا خِزْيٌ وَلَهُمْ فِي الْآخِرَةِ عَذَابٌ عَظِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "دِيَارِهِمْ",
    "بَطْشَتَنَا",
    "أَطَعْتُمُوهُمْ",
    "وَالْمَغْرِبُ"
   ],
   "a": 3,
   "why": "The ayah reads: وَلِلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ ۚ فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ ۚ إِنَّ اللَّهَ وَاسِعٌ عَلِيمٌ",
   "src": "Quran 2:115",
   "itemId": "quran-2-115-complete",
   "section": "surah-2",
   "ar": "وَلِلَّهِ الْمَشْرِقُ ـــــــ ۚ فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ ۚ إِنَّ اللَّهَ وَاسِعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْحَوَارِيِّينَ",
    "السَّمَاوَاتِ",
    "جَعَلْنَاهَا",
    "الْتَقَيْتُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: وَقَالُوا اتَّخَذَ اللَّهُ وَلَدًا ۗ سُبْحَانَهُ ۖ بَلْ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ كُلٌّ لَهُ قَانِتُونَ",
   "src": "Quran 2:116",
   "itemId": "quran-2-116-complete",
   "section": "surah-2",
   "ar": "وَقَالُوا اتَّخَذَ اللَّهُ وَلَدًا ۗ سُبْحَانَهُ ۖ بَلْ لَهُ مَا فِي ـــــــ وَالْأَرْضِ ۖ كُلٌّ لَهُ قَانِتُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَسْتَفْتِحُونَ",
    "السَّمَاوَاتِ",
    "أَتَصْبِرُونَ",
    "الْكَافِرِينَ"
   ],
   "a": 1,
   "why": "The ayah reads: بَدِيعُ السَّمَاوَاتِ وَالْأَرْضِ ۖ وَإِذَا قَضَىٰ أَمْرًا فَإِنَّمَا يَقُولُ لَهُ كُنْ فَيَكُونُ",
   "src": "Quran 2:117",
   "itemId": "quran-2-117-complete",
   "section": "surah-2",
   "ar": "بَدِيعُ ـــــــ وَالْأَرْضِ ۖ وَإِذَا قَضَىٰ أَمْرًا فَإِنَّمَا يَقُولُ لَهُ كُنْ فَيَكُونُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَمْلَيْتُ",
    "وَسِرَاجًا",
    "ظَلَمُونَا",
    "يَعْلَمُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: وَقَالَ الَّذِينَ لَا يَعْلَمُونَ لَوْلَا يُكَلِّمُنَا اللَّهُ أَوْ تَأْتِينَا آيَةٌ ۗ كَذَٰلِكَ قَالَ الَّذِينَ مِنْ قَبْلِهِمْ مِثْلَ قَوْلِهِمْ ۘ تَشَابَهَتْ قُلُوبُهُمْ ۗ قَدْ بَيَّنَّا الْآيَاتِ لِقَوْمٍ يُوقِنُونَ",
   "src": "Quran 2:118",
   "itemId": "quran-2-118-complete",
   "section": "surah-2",
   "ar": "وَقَالَ الَّذِينَ لَا ـــــــ لَوْلَا يُكَلِّمُنَا اللَّهُ أَوْ تَأْتِينَا آيَةٌ ۗ كَذَٰلِكَ قَالَ الَّذِينَ مِنْ قَبْلِهِمْ مِثْلَ قَوْلِهِمْ ۘ تَشَابَهَتْ قُلُوبُهُمْ ۗ قَدْ بَيَّنَّا الْآيَاتِ لِقَوْمٍ يُوقِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَكَفَرُوا",
    "الْقُلُوبِ",
    "وَبِصَدِّهِمْ",
    "أَرْسَلْنَاكَ"
   ],
   "a": 3,
   "why": "The ayah reads: إِنَّا أَرْسَلْنَاكَ بِالْحَقِّ بَشِيرًا وَنَذِيرًا ۖ وَلَا تُسْأَلُ عَنْ أَصْحَابِ الْجَحِيمِ",
   "src": "Quran 2:119",
   "itemId": "quran-2-119-complete",
   "section": "surah-2",
   "ar": "إِنَّا ـــــــ بِالْحَقِّ بَشِيرًا وَنَذِيرًا ۖ وَلَا تُسْأَلُ عَنْ أَصْحَابِ الْجَحِيمِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَسَيَأْتِيهِمْ",
    "تَصْنَعُونَ",
    "النَّصَارَىٰ",
    "أَوْقَدُوا"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَنْ تَرْضَىٰ عَنْكَ الْيَهُودُ وَلَا النَّصَارَىٰ حَتَّىٰ تَتَّبِعَ مِلَّتَهُمْ ۗ قُلْ إِنَّ هُدَى اللَّهِ هُوَ الْهُدَىٰ ۗ وَلَئِنِ اتَّبَعْتَ أَهْوَاءَهُمْ بَعْدَ الَّذِي جَاءَكَ مِنَ الْعِلْمِ ۙ مَا لَكَ مِنَ اللَّهِ مِنْ وَلِيٍّ وَلَا نَصِيرٍ",
   "src": "Quran 2:120",
   "itemId": "quran-2-120-complete",
   "section": "surah-2",
   "ar": "وَلَنْ تَرْضَىٰ عَنْكَ الْيَهُودُ وَلَا ـــــــ حَتَّىٰ تَتَّبِعَ مِلَّتَهُمْ ۗ قُلْ إِنَّ هُدَى اللَّهِ هُوَ الْهُدَىٰ ۗ وَلَئِنِ اتَّبَعْتَ أَهْوَاءَهُمْ بَعْدَ الَّذِي جَاءَكَ مِنَ الْعِلْمِ ۙ مَا لَكَ مِنَ اللَّهِ مِنْ وَلِيٍّ وَلَا نَصِيرٍ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْخَاسِرُونَ",
    "وَكَلِمَاتِهِ",
    "الْأَزْوَاجَ",
    "وَأُسَرِّحْكُنَّ"
   ],
   "a": 0,
   "why": "The ayah reads: الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَتْلُونَهُ حَقَّ تِلَاوَتِهِ أُولَٰئِكَ يُؤْمِنُونَ بِهِ ۗ وَمَنْ يَكْفُرْ بِهِ فَأُولَٰئِكَ هُمُ الْخَاسِرُونَ",
   "src": "Quran 2:121",
   "itemId": "quran-2-121-complete",
   "section": "surah-2",
   "ar": "الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَتْلُونَهُ حَقَّ تِلَاوَتِهِ أُولَٰئِكَ يُؤْمِنُونَ بِهِ ۗ وَمَنْ يَكْفُرْ بِهِ فَأُولَٰئِكَ هُمُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يُجَاهِدُوا",
    "الْمُتَلَقِّيَانِ",
    "بِالنَّهَارِ",
    "الْعَالَمِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: يَا بَنِي إِسْرَائِيلَ اذْكُرُوا نِعْمَتِيَ الَّتِي أَنْعَمْتُ عَلَيْكُمْ وَأَنِّي فَضَّلْتُكُمْ عَلَى الْعَالَمِينَ",
   "src": "Quran 2:122",
   "itemId": "quran-2-122-complete",
   "section": "surah-2",
   "ar": "يَا بَنِي إِسْرَائِيلَ اذْكُرُوا نِعْمَتِيَ الَّتِي أَنْعَمْتُ عَلَيْكُمْ وَأَنِّي فَضَّلْتُكُمْ عَلَى ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَاتَّقُوا",
    "بِعَذَابِكُمْ",
    "يُعَذِّبَهُمُ",
    "فَاخْتُلِفَ"
   ],
   "a": 0,
   "why": "The ayah reads: وَاتَّقُوا يَوْمًا لَا تَجْزِي نَفْسٌ عَنْ نَفْسٍ شَيْئًا وَلَا يُقْبَلُ مِنْهَا عَدْلٌ وَلَا تَنْفَعُهَا شَفَاعَةٌ وَلَا هُمْ يُنْصَرُونَ",
   "src": "Quran 2:123",
   "itemId": "quran-2-123-complete",
   "section": "surah-2",
   "ar": "ـــــــ يَوْمًا لَا تَجْزِي نَفْسٌ عَنْ نَفْسٍ شَيْئًا وَلَا يُقْبَلُ مِنْهَا عَدْلٌ وَلَا تَنْفَعُهَا شَفَاعَةٌ وَلَا هُمْ يُنْصَرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الظَّالِمِينَ",
    "الْأَلْوَاحَ",
    "الْمُهْلَكِينَ",
    "لِأَزْوَاجِكَ"
   ],
   "a": 0,
   "why": "The ayah reads: ۞ وَإِذِ ابْتَلَىٰ إِبْرَاهِيمَ رَبُّهُ بِكَلِمَاتٍ فَأَتَمَّهُنَّ ۖ قَالَ إِنِّي جَاعِلُكَ لِلنَّاسِ إِمَامًا ۖ قَالَ وَمِنْ ذُرِّيَّتِي ۖ قَالَ لَا يَنَالُ عَهْدِي الظَّالِمِينَ",
   "src": "Quran 2:124",
   "itemId": "quran-2-124-complete",
   "section": "surah-2",
   "ar": "۞ وَإِذِ ابْتَلَىٰ إِبْرَاهِيمَ رَبُّهُ بِكَلِمَاتٍ فَأَتَمَّهُنَّ ۖ قَالَ إِنِّي جَاعِلُكَ لِلنَّاسِ إِمَامًا ۖ قَالَ وَمِنْ ذُرِّيَّتِي ۖ قَالَ لَا يَنَالُ عَهْدِي ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْعَاكِفِينَ",
    "الْمُبْطِلُونَ",
    "أَتُحَاجُّونِّي",
    "لَأَرَيْنَاكَهُمْ"
   ],
   "a": 0,
   "why": "The ayah reads: وَإِذْ جَعَلْنَا الْبَيْتَ مَثَابَةً لِلنَّاسِ وَأَمْنًا وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى ۖ وَعَهِدْنَا إِلَىٰ إِبْرَاهِيمَ وَإِسْمَاعِيلَ أَنْ طَهِّرَا بَيْتِيَ لِلطَّائِفِينَ وَالْعَاكِفِينَ وَالرُّكَّعِ السُّجُودِ",
   "src": "Quran 2:125",
   "itemId": "quran-2-125-complete",
   "section": "surah-2",
   "ar": "وَإِذْ جَعَلْنَا الْبَيْتَ مَثَابَةً لِلنَّاسِ وَأَمْنًا وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى ۖ وَعَهِدْنَا إِلَىٰ إِبْرَاهِيمَ وَإِسْمَاعِيلَ أَنْ طَهِّرَا بَيْتِيَ لِلطَّائِفِينَ ـــــــ وَالرُّكَّعِ السُّجُودِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "إِبْرَاهِيمُ",
    "نَاصِرِينَ",
    "فَتَرَبَّصُوا",
    "تَسْبِيحَهُمْ"
   ],
   "a": 0,
   "why": "The ayah reads: وَإِذْ قَالَ إِبْرَاهِيمُ رَبِّ اجْعَلْ هَٰذَا بَلَدًا آمِنًا وَارْزُقْ أَهْلَهُ مِنَ الثَّمَرَاتِ مَنْ آمَنَ مِنْهُمْ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۖ قَالَ وَمَنْ كَفَرَ فَأُمَتِّعُهُ قَلِيلًا ثُمَّ أَضْطَرُّهُ إِلَىٰ عَذَابِ النَّارِ ۖ وَبِئْسَ الْمَصِيرُ",
   "src": "Quran 2:126",
   "itemId": "quran-2-126-complete",
   "section": "surah-2",
   "ar": "وَإِذْ قَالَ ـــــــ رَبِّ اجْعَلْ هَٰذَا بَلَدًا آمِنًا وَارْزُقْ أَهْلَهُ مِنَ الثَّمَرَاتِ مَنْ آمَنَ مِنْهُمْ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۖ قَالَ وَمَنْ كَفَرَ فَأُمَتِّعُهُ قَلِيلًا ثُمَّ أَضْطَرُّهُ إِلَىٰ عَذَابِ النَّارِ ۖ وَبِئْسَ الْمَصِيرُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَجَاهِدُوا",
    "وَإِسْمَاعِيلُ",
    "فَقَذَفْنَاهَا",
    "الْهَالِكِينَ"
   ],
   "a": 1,
   "why": "The ayah reads: وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ",
   "src": "Quran 2:127",
   "itemId": "quran-2-127-complete",
   "section": "surah-2",
   "ar": "وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ ـــــــ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَاجْعَلْنَا",
    "فَلْيَكْتُبْ",
    "جِئْتُمُونَا",
    "وَلَنَسْأَلَنَّ"
   ],
   "a": 0,
   "why": "The ayah reads: رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِنْ ذُرِّيَّتِنَا أُمَّةً مُسْلِمَةً لَكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَا ۖ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
   "src": "Quran 2:128",
   "itemId": "quran-2-128-complete",
   "section": "surah-2",
   "ar": "رَبَّنَا ـــــــ مُسْلِمَيْنِ لَكَ وَمِنْ ذُرِّيَّتِنَا أُمَّةً مُسْلِمَةً لَكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَا ۖ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَمْثَالُهَا",
    "السَّاخِرِينَ",
    "وَيُعَلِّمُهُمُ",
    "أَنْعَامًا"
   ],
   "a": 2,
   "why": "The ayah reads: رَبَّنَا وَابْعَثْ فِيهِمْ رَسُولًا مِنْهُمْ يَتْلُو عَلَيْهِمْ آيَاتِكَ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ وَيُزَكِّيهِمْ ۚ إِنَّكَ أَنْتَ الْعَزِيزُ الْحَكِيمُ",
   "src": "Quran 2:129",
   "itemId": "quran-2-129-complete",
   "section": "surah-2",
   "ar": "رَبَّنَا وَابْعَثْ فِيهِمْ رَسُولًا مِنْهُمْ يَتْلُو عَلَيْهِمْ آيَاتِكَ ـــــــ الْكِتَابَ وَالْحِكْمَةَ وَيُزَكِّيهِمْ ۚ إِنَّكَ أَنْتَ الْعَزِيزُ الْحَكِيمُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَعْلَمُونَ",
    "أَجْسَامُهُمْ",
    "مُتَوَفِّيكَ",
    "وَتَسْوَدُّ"
   ],
   "a": 0,
   "why": "The ayah reads: وَإِذَا قِيلَ لَهُمْ آمِنُوا كَمَا آمَنَ النَّاسُ قَالُوا أَنُؤْمِنُ كَمَا آمَنَ السُّفَهَاءُ ۗ أَلَا إِنَّهُمْ هُمُ السُّفَهَاءُ وَلَٰكِنْ لَا يَعْلَمُونَ",
   "src": "Quran 2:13",
   "itemId": "quran-2-13-complete",
   "section": "surah-2",
   "ar": "وَإِذَا قِيلَ لَهُمْ آمِنُوا كَمَا آمَنَ النَّاسُ قَالُوا أَنُؤْمِنُ كَمَا آمَنَ السُّفَهَاءُ ۗ أَلَا إِنَّهُمْ هُمُ السُّفَهَاءُ وَلَٰكِنْ لَا ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "اصْطَفَيْنَاهُ",
    "فَتُصْبِحُوا",
    "تَقْتُلُوهُمْ",
    "أَيْمَانُهُنَّ"
   ],
   "a": 0,
   "why": "The ayah reads: وَمَنْ يَرْغَبُ عَنْ مِلَّةِ إِبْرَاهِيمَ إِلَّا مَنْ سَفِهَ نَفْسَهُ ۚ وَلَقَدِ اصْطَفَيْنَاهُ فِي الدُّنْيَا ۖ وَإِنَّهُ فِي الْآخِرَةِ لَمِنَ الصَّالِحِينَ",
   "src": "Quran 2:130",
   "itemId": "quran-2-130-complete",
   "section": "surah-2",
   "ar": "وَمَنْ يَرْغَبُ عَنْ مِلَّةِ إِبْرَاهِيمَ إِلَّا مَنْ سَفِهَ نَفْسَهُ ۚ وَلَقَدِ ـــــــ فِي الدُّنْيَا ۖ وَإِنَّهُ فِي الْآخِرَةِ لَمِنَ الصَّالِحِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَانْظُرْنَا",
    "إِبْرَاهِيمُ",
    "تُحِبُّونَهَا",
    "وَحَمَلْنَاهُ"
   ],
   "a": 1,
   "why": "The ayah reads: وَوَصَّىٰ بِهَا إِبْرَاهِيمُ بَنِيهِ وَيَعْقُوبُ يَا بَنِيَّ إِنَّ اللَّهَ اصْطَفَىٰ لَكُمُ الدِّينَ فَلَا تَمُوتُنَّ إِلَّا وَأَنْتُمْ مُسْلِمُونَ",
   "src": "Quran 2:132",
   "itemId": "quran-2-132-complete",
   "section": "surah-2",
   "ar": "وَوَصَّىٰ بِهَا ـــــــ بَنِيهِ وَيَعْقُوبُ يَا بَنِيَّ إِنَّ اللَّهَ اصْطَفَىٰ لَكُمُ الدِّينَ فَلَا تَمُوتُنَّ إِلَّا وَأَنْتُمْ مُسْلِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَإِسْمَاعِيلَ",
    "وَالضَّرَّاءِ",
    "الْمَلَكَيْنِ",
    "وَسَيَحْلِفُونَ"
   ],
   "a": 0,
   "why": "The ayah reads: أَمْ كُنْتُمْ شُهَدَاءَ إِذْ حَضَرَ يَعْقُوبَ الْمَوْتُ إِذْ قَالَ لِبَنِيهِ مَا تَعْبُدُونَ مِنْ بَعْدِي قَالُوا نَعْبُدُ إِلَٰهَكَ وَإِلَٰهَ آبَائِكَ إِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسْحَاقَ إِلَٰهًا وَاحِدًا وَنَحْنُ لَهُ مُسْلِمُونَ",
   "src": "Quran 2:133",
   "itemId": "quran-2-133-complete",
   "section": "surah-2",
   "ar": "أَمْ كُنْتُمْ شُهَدَاءَ إِذْ حَضَرَ يَعْقُوبَ الْمَوْتُ إِذْ قَالَ لِبَنِيهِ مَا تَعْبُدُونَ مِنْ بَعْدِي قَالُوا نَعْبُدُ إِلَٰهَكَ وَإِلَٰهَ آبَائِكَ إِبْرَاهِيمَ ـــــــ وَإِسْحَاقَ إِلَٰهًا وَاحِدًا وَنَحْنُ لَهُ مُسْلِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِالسَّاعَةِ",
    "تُسْأَلُونَ",
    "وَرَحْمَةٌ",
    "تَنْتَشِرُونَ"
   ],
   "a": 1,
   "why": "The ayah reads: تِلْكَ أُمَّةٌ قَدْ خَلَتْ ۖ لَهَا مَا كَسَبَتْ وَلَكُمْ مَا كَسَبْتُمْ ۖ وَلَا تُسْأَلُونَ عَمَّا كَانُوا يَعْمَلُونَ",
   "src": "Quran 2:134",
   "itemId": "quran-2-134-complete",
   "section": "surah-2",
   "ar": "تِلْكَ أُمَّةٌ قَدْ خَلَتْ ۖ لَهَا مَا كَسَبَتْ وَلَكُمْ مَا كَسَبْتُمْ ۖ وَلَا ـــــــ عَمَّا كَانُوا يَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَتَقُولُوا",
    "وَاسْتَعِينُوا",
    "وَأَنْفُسَهُمْ",
    "الْمُشْرِكِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: وَقَالُوا كُونُوا هُودًا أَوْ نَصَارَىٰ تَهْتَدُوا ۗ قُلْ بَلْ مِلَّةَ إِبْرَاهِيمَ حَنِيفًا ۖ وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
   "src": "Quran 2:135",
   "itemId": "quran-2-135-complete",
   "section": "surah-2",
   "ar": "وَقَالُوا كُونُوا هُودًا أَوْ نَصَارَىٰ تَهْتَدُوا ۗ قُلْ بَلْ مِلَّةَ إِبْرَاهِيمَ حَنِيفًا ۖ وَمَا كَانَ مِنَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَأَرَادُوا",
    "أَخَوَاتِكُمْ",
    "وَإِسْمَاعِيلَ",
    "يَنْتَظِرُونَ"
   ],
   "a": 2,
   "why": "The ayah reads: قُولُوا آمَنَّا بِاللَّهِ وَمَا أُنْزِلَ إِلَيْنَا وَمَا أُنْزِلَ إِلَىٰ إِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسْحَاقَ وَيَعْقُوبَ وَالْأَسْبَاطِ وَمَا أُوتِيَ مُوسَىٰ وَعِيسَىٰ وَمَا أُوتِيَ النَّبِيُّونَ مِنْ رَبِّهِمْ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْهُمْ وَنَحْنُ لَهُ مُسْلِمُونَ",
   "src": "Quran 2:136",
   "itemId": "quran-2-136-complete",
   "section": "surah-2",
   "ar": "قُولُوا آمَنَّا بِاللَّهِ وَمَا أُنْزِلَ إِلَيْنَا وَمَا أُنْزِلَ إِلَىٰ إِبْرَاهِيمَ ـــــــ وَإِسْحَاقَ وَيَعْقُوبَ وَالْأَسْبَاطِ وَمَا أُوتِيَ مُوسَىٰ وَعِيسَىٰ وَمَا أُوتِيَ النَّبِيُّونَ مِنْ رَبِّهِمْ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْهُمْ وَنَحْنُ لَهُ مُسْلِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "تُوَاعِدُوهُنَّ",
    "مُسْتَسْلِمُونَ",
    "وَالْخَامِسَةُ",
    "فَسَيَكْفِيكَهُمُ"
   ],
   "a": 3,
   "why": "The ayah reads: فَإِنْ آمَنُوا بِمِثْلِ مَا آمَنْتُمْ بِهِ فَقَدِ اهْتَدَوْا ۖ وَإِنْ تَوَلَّوْا فَإِنَّمَا هُمْ فِي شِقَاقٍ ۖ فَسَيَكْفِيكَهُمُ اللَّهُ ۚ وَهُوَ السَّمِيعُ الْعَلِيمُ",
   "src": "Quran 2:137",
   "itemId": "quran-2-137-complete",
   "section": "surah-2",
   "ar": "فَإِنْ آمَنُوا بِمِثْلِ مَا آمَنْتُمْ بِهِ فَقَدِ اهْتَدَوْا ۖ وَإِنْ تَوَلَّوْا فَإِنَّمَا هُمْ فِي شِقَاقٍ ۖ ـــــــ اللَّهُ ۚ وَهُوَ السَّمِيعُ الْعَلِيمُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "عَابِدُونَ",
    "الْخَيْطُ",
    "لِيَتَّخِذَ",
    "أَقْدَامَكُمْ"
   ],
   "a": 0,
   "why": "The ayah reads: صِبْغَةَ اللَّهِ ۖ وَمَنْ أَحْسَنُ مِنَ اللَّهِ صِبْغَةً ۖ وَنَحْنُ لَهُ عَابِدُونَ",
   "src": "Quran 2:138",
   "itemId": "quran-2-138-complete",
   "section": "surah-2",
   "ar": "صِبْغَةَ اللَّهِ ۖ وَمَنْ أَحْسَنُ مِنَ اللَّهِ صِبْغَةً ۖ وَنَحْنُ لَهُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَتُحَاجُّونَنَا",
    "لَاتَّبَعْنَاكُمْ",
    "بِالْأَزْلَامِ",
    "مُدْهَامَّتَانِ"
   ],
   "a": 0,
   "why": "The ayah reads: قُلْ أَتُحَاجُّونَنَا فِي اللَّهِ وَهُوَ رَبُّنَا وَرَبُّكُمْ وَلَنَا أَعْمَالُنَا وَلَكُمْ أَعْمَالُكُمْ وَنَحْنُ لَهُ مُخْلِصُونَ",
   "src": "Quran 2:139",
   "itemId": "quran-2-139-complete",
   "section": "surah-2",
   "ar": "قُلْ ـــــــ فِي اللَّهِ وَهُوَ رَبُّنَا وَرَبُّكُمْ وَلَنَا أَعْمَالُنَا وَلَكُمْ أَعْمَالُكُمْ وَنَحْنُ لَهُ مُخْلِصُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْوَاعِظِينَ",
    "وَأَدْخِلْنِي",
    "الشَّاكِرِينَ",
    "شَيَاطِينِهِمْ"
   ],
   "a": 3,
   "why": "The ayah reads: وَإِذَا لَقُوا الَّذِينَ آمَنُوا قَالُوا آمَنَّا وَإِذَا خَلَوْا إِلَىٰ شَيَاطِينِهِمْ قَالُوا إِنَّا مَعَكُمْ إِنَّمَا نَحْنُ مُسْتَهْزِئُونَ",
   "src": "Quran 2:14",
   "itemId": "quran-2-14-complete",
   "section": "surah-2",
   "ar": "وَإِذَا لَقُوا الَّذِينَ آمَنُوا قَالُوا آمَنَّا وَإِذَا خَلَوْا إِلَىٰ ـــــــ قَالُوا إِنَّا مَعَكُمْ إِنَّمَا نَحْنُ مُسْتَهْزِئُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "سَرَابِيلُهُمْ",
    "لِأَكْثَرِهِمْ",
    "وَإِسْمَاعِيلَ",
    "لَأَذَقْنَاكَ"
   ],
   "a": 2,
   "why": "The ayah reads: أَمْ تَقُولُونَ إِنَّ إِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسْحَاقَ وَيَعْقُوبَ وَالْأَسْبَاطَ كَانُوا هُودًا أَوْ نَصَارَىٰ ۗ قُلْ أَأَنْتُمْ أَعْلَمُ أَمِ اللَّهُ ۗ وَمَنْ أَظْلَمُ مِمَّنْ كَتَمَ شَهَادَةً عِنْدَهُ مِنَ اللَّهِ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
   "src": "Quran 2:140",
   "itemId": "quran-2-140-complete",
   "section": "surah-2",
   "ar": "أَمْ تَقُولُونَ إِنَّ إِبْرَاهِيمَ ـــــــ وَإِسْحَاقَ وَيَعْقُوبَ وَالْأَسْبَاطَ كَانُوا هُودًا أَوْ نَصَارَىٰ ۗ قُلْ أَأَنْتُمْ أَعْلَمُ أَمِ اللَّهُ ۗ وَمَنْ أَظْلَمُ مِمَّنْ كَتَمَ شَهَادَةً عِنْدَهُ مِنَ اللَّهِ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "آذَانِهِمْ",
    "وَيَبْسُطُ",
    "تُسْأَلُونَ",
    "لَعَلَّنَا"
   ],
   "a": 2,
   "why": "The ayah reads: تِلْكَ أُمَّةٌ قَدْ خَلَتْ ۖ لَهَا مَا كَسَبَتْ وَلَكُمْ مَا كَسَبْتُمْ ۖ وَلَا تُسْأَلُونَ عَمَّا كَانُوا يَعْمَلُونَ",
   "src": "Quran 2:141",
   "itemId": "quran-2-141-complete",
   "section": "surah-2",
   "ar": "تِلْكَ أُمَّةٌ قَدْ خَلَتْ ۖ لَهَا مَا كَسَبَتْ وَلَكُمْ مَا كَسَبْتُمْ ۖ وَلَا ـــــــ عَمَّا كَانُوا يَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "السُّفَهَاءُ",
    "وَأَنْجَيْنَا",
    "فَيَمِيلُونَ",
    "وَأَزْوَاجُهُ"
   ],
   "a": 0,
   "why": "The ayah reads: ۞ سَيَقُولُ السُّفَهَاءُ مِنَ النَّاسِ مَا وَلَّاهُمْ عَنْ قِبْلَتِهِمُ الَّتِي كَانُوا عَلَيْهَا ۚ قُلْ لِلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ ۚ يَهْدِي مَنْ يَشَاءُ إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ",
   "src": "Quran 2:142",
   "itemId": "quran-2-142-complete",
   "section": "surah-2",
   "ar": "۞ سَيَقُولُ ـــــــ مِنَ النَّاسِ مَا وَلَّاهُمْ عَنْ قِبْلَتِهِمُ الَّتِي كَانُوا عَلَيْهَا ۚ قُلْ لِلَّهِ الْمَشْرِقُ وَالْمَغْرِبُ ۚ يَهْدِي مَنْ يَشَاءُ إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "قِسِّيسِينَ",
    "نُفُوسِكُمْ",
    "جَعَلْنَاكُمْ",
    "بِسِحْرِهِمَا"
   ],
   "a": 2,
   "why": "The ayah reads: وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ وَيَكُونَ الرَّسُولُ عَلَيْكُمْ شَهِيدًا ۗ وَمَا جَعَلْنَا الْقِبْلَةَ الَّتِي كُنْتَ عَلَيْهَا إِلَّا لِنَعْلَمَ مَنْ يَتَّبِعُ الرَّسُولَ مِمَّنْ يَنْقَلِبُ عَلَىٰ عَقِبَيْهِ ۚ وَإِنْ كَانَتْ لَكَبِيرَةً إِلَّا عَلَى الَّذِينَ هَدَى اللَّهُ ۗ وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ ۚ إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَحِيمٌ",
   "src": "Quran 2:143",
   "itemId": "quran-2-143-complete",
   "section": "surah-2",
   "ar": "وَكَذَٰلِكَ ـــــــ أُمَّةً وَسَطًا لِتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ وَيَكُونَ الرَّسُولُ عَلَيْكُمْ شَهِيدًا ۗ وَمَا جَعَلْنَا الْقِبْلَةَ الَّتِي كُنْتَ عَلَيْهَا إِلَّا لِنَعْلَمَ مَنْ يَتَّبِعُ الرَّسُولَ مِمَّنْ يَنْقَلِبُ عَلَىٰ عَقِبَيْهِ ۚ وَإِنْ كَانَتْ لَكَبِيرَةً إِلَّا عَلَى الَّذِينَ هَدَى اللَّهُ ۗ وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ ۚ إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِعِبَادَتِهِمْ",
    "الْفَاحِشَةَ",
    "فَلَنُوَلِّيَنَّكَ",
    "الْمَجَالِسِ"
   ],
   "a": 2,
   "why": "The ayah reads: قَدْ نَرَىٰ تَقَلُّبَ وَجْهِكَ فِي السَّمَاءِ ۖ فَلَنُوَلِّيَنَّكَ قِبْلَةً تَرْضَاهَا ۚ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنْتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ ۗ وَإِنَّ الَّذِينَ أُوتُوا الْكِتَابَ لَيَعْلَمُونَ أَنَّهُ الْحَقُّ مِنْ رَبِّهِمْ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا يَعْمَلُونَ",
   "src": "Quran 2:144",
   "itemId": "quran-2-144-complete",
   "section": "surah-2",
   "ar": "قَدْ نَرَىٰ تَقَلُّبَ وَجْهِكَ فِي السَّمَاءِ ۖ ـــــــ قِبْلَةً تَرْضَاهَا ۚ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنْتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ ۗ وَإِنَّ الَّذِينَ أُوتُوا الْكِتَابَ لَيَعْلَمُونَ أَنَّهُ الْحَقُّ مِنْ رَبِّهِمْ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا يَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمُخْسِرِينَ",
    "لَمُوَفُّوهُمْ",
    "الظَّالِمِينَ",
    "التَّابِعِينَ"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَئِنْ أَتَيْتَ الَّذِينَ أُوتُوا الْكِتَابَ بِكُلِّ آيَةٍ مَا تَبِعُوا قِبْلَتَكَ ۚ وَمَا أَنْتَ بِتَابِعٍ قِبْلَتَهُمْ ۚ وَمَا بَعْضُهُمْ بِتَابِعٍ قِبْلَةَ بَعْضٍ ۚ وَلَئِنِ اتَّبَعْتَ أَهْوَاءَهُمْ مِنْ بَعْدِ مَا جَاءَكَ مِنَ الْعِلْمِ ۙ إِنَّكَ إِذًا لَمِنَ الظَّالِمِينَ",
   "src": "Quran 2:145",
   "itemId": "quran-2-145-complete",
   "section": "surah-2",
   "ar": "وَلَئِنْ أَتَيْتَ الَّذِينَ أُوتُوا الْكِتَابَ بِكُلِّ آيَةٍ مَا تَبِعُوا قِبْلَتَكَ ۚ وَمَا أَنْتَ بِتَابِعٍ قِبْلَتَهُمْ ۚ وَمَا بَعْضُهُمْ بِتَابِعٍ قِبْلَةَ بَعْضٍ ۚ وَلَئِنِ اتَّبَعْتَ أَهْوَاءَهُمْ مِنْ بَعْدِ مَا جَاءَكَ مِنَ الْعِلْمِ ۙ إِنَّكَ إِذًا لَمِنَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْجَحِيمِ",
    "آتَيْنَاهُمُ",
    "لَنَذْهَبَنَّ",
    "لِتَسْلُكُوا"
   ],
   "a": 1,
   "why": "The ayah reads: الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَعْرِفُونَهُ كَمَا يَعْرِفُونَ أَبْنَاءَهُمْ ۖ وَإِنَّ فَرِيقًا مِنْهُمْ لَيَكْتُمُونَ الْحَقَّ وَهُمْ يَعْلَمُونَ",
   "src": "Quran 2:146",
   "itemId": "quran-2-146-complete",
   "section": "surah-2",
   "ar": "الَّذِينَ ـــــــ الْكِتَابَ يَعْرِفُونَهُ كَمَا يَعْرِفُونَ أَبْنَاءَهُمْ ۖ وَإِنَّ فَرِيقًا مِنْهُمْ لَيَكْتُمُونَ الْحَقَّ وَهُمْ يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالسَّلَاسِلُ",
    "فَاذْكُرُوا",
    "فَاسْتَبِقُوا",
    "لِيُؤْمِنُوا"
   ],
   "a": 2,
   "why": "The ayah reads: وَلِكُلٍّ وِجْهَةٌ هُوَ مُوَلِّيهَا ۖ فَاسْتَبِقُوا الْخَيْرَاتِ ۚ أَيْنَ مَا تَكُونُوا يَأْتِ بِكُمُ اللَّهُ جَمِيعًا ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "src": "Quran 2:148",
   "itemId": "quran-2-148-complete",
   "section": "surah-2",
   "ar": "وَلِكُلٍّ وِجْهَةٌ هُوَ مُوَلِّيهَا ۖ ـــــــ الْخَيْرَاتِ ۚ أَيْنَ مَا تَكُونُوا يَأْتِ بِكُمُ اللَّهُ جَمِيعًا ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمَسْجِدِ",
    "الْمَغْرِبِ",
    "يَتَكَلَّمُونَ",
    "جَمِيعًا"
   ],
   "a": 0,
   "why": "The ayah reads: وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۖ وَإِنَّهُ لَلْحَقُّ مِنْ رَبِّكَ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
   "src": "Quran 2:149",
   "itemId": "quran-2-149-complete",
   "section": "surah-2",
   "ar": "وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ ـــــــ الْحَرَامِ ۖ وَإِنَّهُ لَلْحَقُّ مِنْ رَبِّكَ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-6"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الضَّلَالَةَ بِالْهُدَىٰ فَمَا رَبِحَتْ تِجَارَتُهُمْ وَمَا كَانُوا مُهْتَدِينَ",
    "وَقَالَ الَّذِينَ لَا يَعْلَمُونَ لَوْلَا يُكَلِّمُنَا اللَّهُ أَوْ تَأْتِينَا آيَةٌ ۗ كَذَٰلِكَ قَالَ الَّذِينَ مِنْ قَبْلِهِمْ مِثْلَ قَوْلِهِمْ ۘ تَشَابَهَتْ قُلُوبُهُمْ ۗ قَدْ بَيَّنَّا الْآيَاتِ لِقَوْمٍ يُوقِنُونَ",
    "وَقَاتِلُوا فِي سَبِيلِ اللَّهِ وَاعْلَمُوا أَنَّ اللَّهَ سَمِيعٌ عَلِيمٌ",
    "فَجَعَلْنَاهَا نَكَالًا لِمَا بَيْنَ يَدَيْهَا وَمَا خَلْفَهَا وَمَوْعِظَةً لِلْمُتَّقِينَ"
   ],
   "a": 0,
   "why": "It is ayah 16 of the surah.",
   "src": "Quran 2:16",
   "itemId": "quran-2-15-next",
   "section": "surah-2",
   "ar": "اللَّهُ يَسْتَهْزِئُ بِهِمْ وَيَمُدُّهُمْ فِي طُغْيَانِهِمْ يَعْمَهُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "انْشُزُوا",
    "وَاخْشَوْنِي",
    "وَدَاعِيًا",
    "وَنُخَوِّفُهُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنْتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ لِئَلَّا يَكُونَ لِلنَّاسِ عَلَيْكُمْ حُجَّةٌ إِلَّا الَّذِينَ ظَلَمُوا مِنْهُمْ فَلَا تَخْشَوْهُمْ وَاخْشَوْنِي وَلِأُتِمَّ نِعْمَتِي عَلَيْكُمْ وَلَعَلَّكُمْ تَهْتَدُونَ",
   "src": "Quran 2:150",
   "itemId": "quran-2-150-complete",
   "section": "surah-2",
   "ar": "وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنْتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ لِئَلَّا يَكُونَ لِلنَّاسِ عَلَيْكُمْ حُجَّةٌ إِلَّا الَّذِينَ ظَلَمُوا مِنْهُمْ فَلَا تَخْشَوْهُمْ ـــــــ وَلِأُتِمَّ نِعْمَتِي عَلَيْكُمْ وَلَعَلَّكُمْ تَهْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَلْسِنَتُهُمْ",
    "فَأَضَلُّونَا",
    "وَعَشِيرَتُكُمْ",
    "وَيُزَكِّيكُمْ"
   ],
   "a": 3,
   "why": "The ayah reads: كَمَا أَرْسَلْنَا فِيكُمْ رَسُولًا مِنْكُمْ يَتْلُو عَلَيْكُمْ آيَاتِنَا وَيُزَكِّيكُمْ وَيُعَلِّمُكُمُ الْكِتَابَ وَالْحِكْمَةَ وَيُعَلِّمُكُمْ مَا لَمْ تَكُونُوا تَعْلَمُونَ",
   "src": "Quran 2:151",
   "itemId": "quran-2-151-complete",
   "section": "surah-2",
   "ar": "كَمَا أَرْسَلْنَا فِيكُمْ رَسُولًا مِنْكُمْ يَتْلُو عَلَيْكُمْ آيَاتِنَا ـــــــ وَيُعَلِّمُكُمُ الْكِتَابَ وَالْحِكْمَةَ وَيُعَلِّمُكُمْ مَا لَمْ تَكُونُوا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-6"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    "وَإِنْ كُنْتُمْ فِي رَيْبٍ مِمَّا نَزَّلْنَا عَلَىٰ عَبْدِنَا فَأْتُوا بِسُورَةٍ مِنْ مِثْلِهِ وَادْعُوا شُهَدَاءَكُمْ مِنْ دُونِ اللَّهِ إِنْ كُنْتُمْ صَادِقِينَ",
    "مَثَلُهُمْ كَمَثَلِ الَّذِي اسْتَوْقَدَ نَارًا فَلَمَّا أَضَاءَتْ مَا حَوْلَهُ ذَهَبَ اللَّهُ بِنُورِهِمْ وَتَرَكَهُمْ فِي ظُلُمَاتٍ لَا يُبْصِرُونَ",
    "وَإِذْ قُلْتُمْ يَا مُوسَىٰ لَنْ نَصْبِرَ عَلَىٰ طَعَامٍ وَاحِدٍ فَادْعُ لَنَا رَبَّكَ يُخْرِجْ لَنَا مِمَّا تُنْبِتُ الْأَرْضُ مِنْ بَقْلِهَا وَقِثَّائِهَا وَفُومِهَا وَعَدَسِهَا وَبَصَلِهَا ۖ قَالَ أَتَسْتَبْدِلُونَ الَّذِي هُوَ أَدْنَىٰ بِالَّذِي هُوَ خَيْرٌ ۚ اهْبِطُوا مِصْرًا فَإِنَّ لَكُمْ مَا سَأَلْتُمْ ۗ وَضُرِبَتْ عَلَيْهِمُ الذِّلَّةُ وَالْمَسْكَنَةُ وَبَاءُوا بِغَضَبٍ مِنَ اللَّهِ ۗ ذَٰلِكَ بِأَنَّهُمْ كَانُوا يَكْفُرُونَ بِآيَاتِ اللَّهِ وَيَقْتُلُونَ النَّبِيِّينَ بِغَيْرِ الْحَقِّ ۗ ذَٰلِكَ بِمَا عَصَوْا وَكَانُوا يَعْتَدُونَ"
   ],
   "a": 0,
   "why": "It is ayah 153 of the surah.",
   "src": "Quran 2:153",
   "itemId": "quran-2-152-next",
   "section": "surah-2",
   "ar": "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْقَانِتِينَ",
    "فَخَانَتَاهُمَا",
    "اسْتَعِينُوا",
    "الرَّازِقِينَ"
   ],
   "a": 2,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
   "src": "Quran 2:153",
   "itemId": "quran-2-153-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا ـــــــ بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "السُّحْتَ",
    "أَخَّرْنَا",
    "تَقُولُوا",
    "يَذْكُرُونَ"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَا تَقُولُوا لِمَنْ يُقْتَلُ فِي سَبِيلِ اللَّهِ أَمْوَاتٌ ۚ بَلْ أَحْيَاءٌ وَلَٰكِنْ لَا تَشْعُرُونَ",
   "src": "Quran 2:154",
   "itemId": "quran-2-154-complete",
   "section": "surah-2",
   "ar": "وَلَا ـــــــ لِمَنْ يُقْتَلُ فِي سَبِيلِ اللَّهِ أَمْوَاتٌ ۚ بَلْ أَحْيَاءٌ وَلَٰكِنْ لَا تَشْعُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَلِلْكَافِرِينَ",
    "لِلْخَائِنِينَ",
    "وَلَنَبْلُوَنَّكُمْ",
    "وَجَعَلْنَاهُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَنَبْلُوَنَّكُمْ بِشَيْءٍ مِنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِنَ الْأَمْوَالِ وَالْأَنْفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ",
   "src": "Quran 2:155",
   "itemId": "quran-2-155-complete",
   "section": "surah-2",
   "ar": "ـــــــ بِشَيْءٍ مِنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِنَ الْأَمْوَالِ وَالْأَنْفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-7"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "يَا أَيُّهَا الَّذِينَ آمَنُوا أَنْفِقُوا مِمَّا رَزَقْنَاكُمْ مِنْ قَبْلِ أَنْ يَأْتِيَ يَوْمٌ لَا بَيْعٌ فِيهِ وَلَا خُلَّةٌ وَلَا شَفَاعَةٌ ۗ وَالْكَافِرُونَ هُمُ الظَّالِمُونَ",
    "وَاتَّبَعُوا مَا تَتْلُو الشَّيَاطِينُ عَلَىٰ مُلْكِ سُلَيْمَانَ ۖ وَمَا كَفَرَ سُلَيْمَانُ وَلَٰكِنَّ الشَّيَاطِينَ كَفَرُوا يُعَلِّمُونَ النَّاسَ السِّحْرَ وَمَا أُنْزِلَ عَلَى الْمَلَكَيْنِ بِبَابِلَ هَارُوتَ وَمَارُوتَ ۚ وَمَا يُعَلِّمَانِ مِنْ أَحَدٍ حَتَّىٰ يَقُولَا إِنَّمَا نَحْنُ فِتْنَةٌ فَلَا تَكْفُرْ ۖ فَيَتَعَلَّمُونَ مِنْهُمَا مَا يُفَرِّقُونَ بِهِ بَيْنَ الْمَرْءِ وَزَوْجِهِ ۚ وَمَا هُمْ بِضَارِّينَ بِهِ مِنْ أَحَدٍ إِلَّا بِإِذْنِ اللَّهِ ۚ وَيَتَعَلَّمُونَ مَا يَضُرُّهُمْ وَلَا يَنْفَعُهُمْ ۚ وَلَقَدْ عَلِمُوا لَمَنِ اشْتَرَاهُ مَا لَهُ فِي الْآخِرَةِ مِنْ خَلَاقٍ ۚ وَلَبِئْسَ مَا شَرَوْا بِهِ أَنْفُسَهُمْ ۚ لَوْ كَانُوا يَعْلَمُونَ",
    "أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِنْ رَبِّهِمْ وَرَحْمَةٌ ۖ وَأُولَٰئِكَ هُمُ الْمُهْتَدُونَ",
    "وَإِنْ عَزَمُوا الطَّلَاقَ فَإِنَّ اللَّهَ سَمِيعٌ عَلِيمٌ"
   ],
   "a": 2,
   "why": "It is ayah 157 of the surah.",
   "src": "Quran 2:157",
   "itemId": "quran-2-156-next",
   "section": "surah-2",
   "ar": "الَّذِينَ إِذَا أَصَابَتْهُمْ مُصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَتَاللَّهِ",
    "يُبَدِّلُوا",
    "لَوَجَدُوا",
    "وَالْمَرْوَةَ"
   ],
   "a": 3,
   "why": "The ayah reads: ۞ إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ ۖ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَنْ يَطَّوَّفَ بِهِمَا ۚ وَمَنْ تَطَوَّعَ خَيْرًا فَإِنَّ اللَّهَ شَاكِرٌ عَلِيمٌ",
   "src": "Quran 2:158",
   "itemId": "quran-2-158-complete",
   "section": "surah-2",
   "ar": "۞ إِنَّ الصَّفَا ـــــــ مِنْ شَعَائِرِ اللَّهِ ۖ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَنْ يَطَّوَّفَ بِهِمَا ۚ وَمَنْ تَطَوَّعَ خَيْرًا فَإِنَّ اللَّهَ شَاكِرٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْأَقْدَامَ",
    "وَالْمَوْتَىٰ",
    "اللَّاعِنُونَ",
    "يَسْتَخْفُونَ"
   ],
   "a": 2,
   "why": "The ayah reads: إِنَّ الَّذِينَ يَكْتُمُونَ مَا أَنْزَلْنَا مِنَ الْبَيِّنَاتِ وَالْهُدَىٰ مِنْ بَعْدِ مَا بَيَّنَّاهُ لِلنَّاسِ فِي الْكِتَابِ ۙ أُولَٰئِكَ يَلْعَنُهُمُ اللَّهُ وَيَلْعَنُهُمُ اللَّاعِنُونَ",
   "src": "Quran 2:159",
   "itemId": "quran-2-159-complete",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ يَكْتُمُونَ مَا أَنْزَلْنَا مِنَ الْبَيِّنَاتِ وَالْهُدَىٰ مِنْ بَعْدِ مَا بَيَّنَّاهُ لِلنَّاسِ فِي الْكِتَابِ ۙ أُولَٰئِكَ يَلْعَنُهُمُ اللَّهُ وَيَلْعَنُهُمُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْمَغْرِبُ",
    "الضَّلَالَةَ",
    "يَخْذُلْكُمْ",
    "جَادَلُوكَ"
   ],
   "a": 1,
   "why": "The ayah reads: أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الضَّلَالَةَ بِالْهُدَىٰ فَمَا رَبِحَتْ تِجَارَتُهُمْ وَمَا كَانُوا مُهْتَدِينَ",
   "src": "Quran 2:16",
   "itemId": "quran-2-16-complete",
   "section": "surah-2",
   "ar": "أُولَٰئِكَ الَّذِينَ اشْتَرَوُا ـــــــ بِالْهُدَىٰ فَمَا رَبِحَتْ تِجَارَتُهُمْ وَمَا كَانُوا مُهْتَدِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَأَصْلَحُوا",
    "خَاطِئِينَ",
    "جَادَلُوكَ",
    "وَضَعَتْهَا"
   ],
   "a": 0,
   "why": "The ayah reads: إِلَّا الَّذِينَ تَابُوا وَأَصْلَحُوا وَبَيَّنُوا فَأُولَٰئِكَ أَتُوبُ عَلَيْهِمْ ۚ وَأَنَا التَّوَّابُ الرَّحِيمُ",
   "src": "Quran 2:160",
   "itemId": "quran-2-160-complete",
   "section": "surah-2",
   "ar": "إِلَّا الَّذِينَ تَابُوا ـــــــ وَبَيَّنُوا فَأُولَٰئِكَ أَتُوبُ عَلَيْهِمْ ۚ وَأَنَا التَّوَّابُ الرَّحِيمُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْمُتَصَدِّقَاتِ",
    "وَالْمَلَائِكَةِ",
    "وَأَوْلَادِكُمْ",
    "وَالصَّافَّاتِ"
   ],
   "a": 1,
   "why": "The ayah reads: إِنَّ الَّذِينَ كَفَرُوا وَمَاتُوا وَهُمْ كُفَّارٌ أُولَٰئِكَ عَلَيْهِمْ لَعْنَةُ اللَّهِ وَالْمَلَائِكَةِ وَالنَّاسِ أَجْمَعِينَ",
   "src": "Quran 2:161",
   "itemId": "quran-2-161-complete",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ كَفَرُوا وَمَاتُوا وَهُمْ كُفَّارٌ أُولَٰئِكَ عَلَيْهِمْ لَعْنَةُ اللَّهِ ـــــــ وَالنَّاسِ أَجْمَعِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-7"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ ۖ لَا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ",
    "وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ",
    "صِبْغَةَ اللَّهِ ۖ وَمَنْ أَحْسَنُ مِنَ اللَّهِ صِبْغَةً ۖ وَنَحْنُ لَهُ عَابِدُونَ",
    "الَّذِينَ يَنْقُضُونَ عَهْدَ اللَّهِ مِنْ بَعْدِ مِيثَاقِهِ وَيَقْطَعُونَ مَا أَمَرَ اللَّهُ بِهِ أَنْ يُوصَلَ وَيُفْسِدُونَ فِي الْأَرْضِ ۚ أُولَٰئِكَ هُمُ الْخَاسِرُونَ"
   ],
   "a": 0,
   "why": "It is ayah 163 of the surah.",
   "src": "Quran 2:163",
   "itemId": "quran-2-162-next",
   "section": "surah-2",
   "ar": "خَالِدِينَ فِيهَا ۖ لَا يُخَفَّفُ عَنْهُمُ الْعَذَابُ وَلَا هُمْ يُنْظَرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لَفَاعِلُونَ",
    "لِذُنُوبِهِمْ",
    "السَّمَاوَاتِ",
    "أَزْوَاجُهُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ وَالْفُلْكِ الَّتِي تَجْرِي فِي الْبَحْرِ بِمَا يَنْفَعُ النَّاسَ وَمَا أَنْزَلَ اللَّهُ مِنَ السَّمَاءِ مِنْ مَاءٍ فَأَحْيَا بِهِ الْأَرْضَ بَعْدَ مَوْتِهَا وَبَثَّ فِيهَا مِنْ كُلِّ دَابَّةٍ وَتَصْرِيفِ الرِّيَاحِ وَالسَّحَابِ الْمُسَخَّرِ بَيْنَ السَّمَاءِ وَالْأَرْضِ لَآيَاتٍ لِقَوْمٍ يَعْقِلُونَ",
   "src": "Quran 2:164",
   "itemId": "quran-2-164-complete",
   "section": "surah-2",
   "ar": "إِنَّ فِي خَلْقِ ـــــــ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ وَالْفُلْكِ الَّتِي تَجْرِي فِي الْبَحْرِ بِمَا يَنْفَعُ النَّاسَ وَمَا أَنْزَلَ اللَّهُ مِنَ السَّمَاءِ مِنْ مَاءٍ فَأَحْيَا بِهِ الْأَرْضَ بَعْدَ مَوْتِهَا وَبَثَّ فِيهَا مِنْ كُلِّ دَابَّةٍ وَتَصْرِيفِ الرِّيَاحِ وَالسَّحَابِ الْمُسَخَّرِ بَيْنَ السَّمَاءِ وَالْأَرْضِ لَآيَاتٍ لِقَوْمٍ يَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَتَذَكَّرُونَ",
    "وَالْمِيزَانَ",
    "وَعَذَّبْنَاهَا",
    "يُحِبُّونَهُمْ"
   ],
   "a": 3,
   "why": "The ayah reads: وَمِنَ النَّاسِ مَنْ يَتَّخِذُ مِنْ دُونِ اللَّهِ أَنْدَادًا يُحِبُّونَهُمْ كَحُبِّ اللَّهِ ۖ وَالَّذِينَ آمَنُوا أَشَدُّ حُبًّا لِلَّهِ ۗ وَلَوْ يَرَى الَّذِينَ ظَلَمُوا إِذْ يَرَوْنَ الْعَذَابَ أَنَّ الْقُوَّةَ لِلَّهِ جَمِيعًا وَأَنَّ اللَّهَ شَدِيدُ الْعَذَابِ",
   "src": "Quran 2:165",
   "itemId": "quran-2-165-complete",
   "section": "surah-2",
   "ar": "وَمِنَ النَّاسِ مَنْ يَتَّخِذُ مِنْ دُونِ اللَّهِ أَنْدَادًا ـــــــ كَحُبِّ اللَّهِ ۖ وَالَّذِينَ آمَنُوا أَشَدُّ حُبًّا لِلَّهِ ۗ وَلَوْ يَرَى الَّذِينَ ظَلَمُوا إِذْ يَرَوْنَ الْعَذَابَ أَنَّ الْقُوَّةَ لِلَّهِ جَمِيعًا وَأَنَّ اللَّهَ شَدِيدُ الْعَذَابِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْأَسْبَابُ",
    "أَفِيضُوا",
    "سَارِقِينَ",
    "عَلَيْكُمَا"
   ],
   "a": 0,
   "why": "The ayah reads: إِذْ تَبَرَّأَ الَّذِينَ اتُّبِعُوا مِنَ الَّذِينَ اتَّبَعُوا وَرَأَوُا الْعَذَابَ وَتَقَطَّعَتْ بِهِمُ الْأَسْبَابُ",
   "src": "Quran 2:166",
   "itemId": "quran-2-166-complete",
   "section": "surah-2",
   "ar": "إِذْ تَبَرَّأَ الَّذِينَ اتُّبِعُوا مِنَ الَّذِينَ اتَّبَعُوا وَرَأَوُا الْعَذَابَ وَتَقَطَّعَتْ بِهِمُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يُسْتَضْعَفُونَ",
    "لَتَذْكِرَةٌ",
    "يُعَلِّمَانِ",
    "أَعْمَالَهُمْ"
   ],
   "a": 3,
   "why": "The ayah reads: وَقَالَ الَّذِينَ اتَّبَعُوا لَوْ أَنَّ لَنَا كَرَّةً فَنَتَبَرَّأَ مِنْهُمْ كَمَا تَبَرَّءُوا مِنَّا ۗ كَذَٰلِكَ يُرِيهِمُ اللَّهُ أَعْمَالَهُمْ حَسَرَاتٍ عَلَيْهِمْ ۖ وَمَا هُمْ بِخَارِجِينَ مِنَ النَّارِ",
   "src": "Quran 2:167",
   "itemId": "quran-2-167-complete",
   "section": "surah-2",
   "ar": "وَقَالَ الَّذِينَ اتَّبَعُوا لَوْ أَنَّ لَنَا كَرَّةً فَنَتَبَرَّأَ مِنْهُمْ كَمَا تَبَرَّءُوا مِنَّا ۗ كَذَٰلِكَ يُرِيهِمُ اللَّهُ ـــــــ حَسَرَاتٍ عَلَيْهِمْ ۖ وَمَا هُمْ بِخَارِجِينَ مِنَ النَّارِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "عَالِمِينَ",
    "فَيُؤْمِنُوا",
    "ثُبُوتِهَا",
    "الشَّيْطَانِ"
   ],
   "a": 3,
   "why": "The ayah reads: يَا أَيُّهَا النَّاسُ كُلُوا مِمَّا فِي الْأَرْضِ حَلَالًا طَيِّبًا وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ ۚ إِنَّهُ لَكُمْ عَدُوٌّ مُبِينٌ",
   "src": "Quran 2:168",
   "itemId": "quran-2-168-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا النَّاسُ كُلُوا مِمَّا فِي الْأَرْضِ حَلَالًا طَيِّبًا وَلَا تَتَّبِعُوا خُطُوَاتِ ـــــــ ۚ إِنَّهُ لَكُمْ عَدُوٌّ مُبِينٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَعْرِفُونَهُمْ",
    "فَكَفَّارَتُهُ",
    "وَالْفَحْشَاءِ",
    "لِتَسْتَوُوا"
   ],
   "a": 2,
   "why": "The ayah reads: إِنَّمَا يَأْمُرُكُمْ بِالسُّوءِ وَالْفَحْشَاءِ وَأَنْ تَقُولُوا عَلَى اللَّهِ مَا لَا تَعْلَمُونَ",
   "src": "Quran 2:169",
   "itemId": "quran-2-169-complete",
   "section": "surah-2",
   "ar": "إِنَّمَا يَأْمُرُكُمْ بِالسُّوءِ ـــــــ وَأَنْ تَقُولُوا عَلَى اللَّهِ مَا لَا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بَالِغَةٌ",
    "الْبَرِيَّةِ",
    "اسْتَوْقَدَ",
    "اسْتَأْجَرْتَ"
   ],
   "a": 2,
   "why": "The ayah reads: مَثَلُهُمْ كَمَثَلِ الَّذِي اسْتَوْقَدَ نَارًا فَلَمَّا أَضَاءَتْ مَا حَوْلَهُ ذَهَبَ اللَّهُ بِنُورِهِمْ وَتَرَكَهُمْ فِي ظُلُمَاتٍ لَا يُبْصِرُونَ",
   "src": "Quran 2:17",
   "itemId": "quran-2-17-complete",
   "section": "surah-2",
   "ar": "مَثَلُهُمْ كَمَثَلِ الَّذِي ـــــــ نَارًا فَلَمَّا أَضَاءَتْ مَا حَوْلَهُ ذَهَبَ اللَّهُ بِنُورِهِمْ وَتَرَكَهُمْ فِي ظُلُمَاتٍ لَا يُبْصِرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "اتَّبِعُوا",
    "ذَكَرُوا",
    "امْرَأَةٌ",
    "نُخْلِفُهُ"
   ],
   "a": 0,
   "why": "The ayah reads: وَإِذَا قِيلَ لَهُمُ اتَّبِعُوا مَا أَنْزَلَ اللَّهُ قَالُوا بَلْ نَتَّبِعُ مَا أَلْفَيْنَا عَلَيْهِ آبَاءَنَا ۗ أَوَلَوْ كَانَ آبَاؤُهُمْ لَا يَعْقِلُونَ شَيْئًا وَلَا يَهْتَدُونَ",
   "src": "Quran 2:170",
   "itemId": "quran-2-170-complete",
   "section": "surah-2",
   "ar": "وَإِذَا قِيلَ لَهُمُ ـــــــ مَا أَنْزَلَ اللَّهُ قَالُوا بَلْ نَتَّبِعُ مَا أَلْفَيْنَا عَلَيْهِ آبَاءَنَا ۗ أَوَلَوْ كَانَ آبَاؤُهُمْ لَا يَعْقِلُونَ شَيْئًا وَلَا يَهْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "جِدَالَنَا",
    "يَعْقِلُونَ",
    "مَوْلَاهُ",
    "لَتُؤْمِنُنَّ"
   ],
   "a": 1,
   "why": "The ayah reads: وَمَثَلُ الَّذِينَ كَفَرُوا كَمَثَلِ الَّذِي يَنْعِقُ بِمَا لَا يَسْمَعُ إِلَّا دُعَاءً وَنِدَاءً ۚ صُمٌّ بُكْمٌ عُمْيٌ فَهُمْ لَا يَعْقِلُونَ",
   "src": "Quran 2:171",
   "itemId": "quran-2-171-complete",
   "section": "surah-2",
   "ar": "وَمَثَلُ الَّذِينَ كَفَرُوا كَمَثَلِ الَّذِي يَنْعِقُ بِمَا لَا يَسْمَعُ إِلَّا دُعَاءً وَنِدَاءً ۚ صُمٌّ بُكْمٌ عُمْيٌ فَهُمْ لَا ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "رَزَقْنَاكُمْ",
    "دِيَارِكُمْ",
    "يُنْسِيَنَّكَ",
    "الْحُطَمَةِ"
   ],
   "a": 0,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا كُلُوا مِنْ طَيِّبَاتِ مَا رَزَقْنَاكُمْ وَاشْكُرُوا لِلَّهِ إِنْ كُنْتُمْ إِيَّاهُ تَعْبُدُونَ",
   "src": "Quran 2:172",
   "itemId": "quran-2-172-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا كُلُوا مِنْ طَيِّبَاتِ مَا ـــــــ وَاشْكُرُوا لِلَّهِ إِنْ كُنْتُمْ إِيَّاهُ تَعْبُدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "رَزَقْنَاكُمْ",
    "لَيُؤْمِنُنَّ",
    "تَنْفَعُهَا",
    "الْخِنْزِيرِ"
   ],
   "a": 3,
   "why": "The ayah reads: إِنَّمَا حَرَّمَ عَلَيْكُمُ الْمَيْتَةَ وَالدَّمَ وَلَحْمَ الْخِنْزِيرِ وَمَا أُهِلَّ بِهِ لِغَيْرِ اللَّهِ ۖ فَمَنِ اضْطُرَّ غَيْرَ بَاغٍ وَلَا عَادٍ فَلَا إِثْمَ عَلَيْهِ ۚ إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "src": "Quran 2:173",
   "itemId": "quran-2-173-complete",
   "section": "surah-2",
   "ar": "إِنَّمَا حَرَّمَ عَلَيْكُمُ الْمَيْتَةَ وَالدَّمَ وَلَحْمَ ـــــــ وَمَا أُهِلَّ بِهِ لِغَيْرِ اللَّهِ ۖ فَمَنِ اضْطُرَّ غَيْرَ بَاغٍ وَلَا عَادٍ فَلَا إِثْمَ عَلَيْهِ ۚ إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَيَشْتَرُونَ",
    "وَأَلْقُوهُ",
    "السَّحَابَ",
    "تَسْتَمِعُونَ"
   ],
   "a": 0,
   "why": "The ayah reads: إِنَّ الَّذِينَ يَكْتُمُونَ مَا أَنْزَلَ اللَّهُ مِنَ الْكِتَابِ وَيَشْتَرُونَ بِهِ ثَمَنًا قَلِيلًا ۙ أُولَٰئِكَ مَا يَأْكُلُونَ فِي بُطُونِهِمْ إِلَّا النَّارَ وَلَا يُكَلِّمُهُمُ اللَّهُ يَوْمَ الْقِيَامَةِ وَلَا يُزَكِّيهِمْ وَلَهُمْ عَذَابٌ أَلِيمٌ",
   "src": "Quran 2:174",
   "itemId": "quran-2-174-complete",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ يَكْتُمُونَ مَا أَنْزَلَ اللَّهُ مِنَ الْكِتَابِ ـــــــ بِهِ ثَمَنًا قَلِيلًا ۙ أُولَٰئِكَ مَا يَأْكُلُونَ فِي بُطُونِهِمْ إِلَّا النَّارَ وَلَا يُكَلِّمُهُمُ اللَّهُ يَوْمَ الْقِيَامَةِ وَلَا يُزَكِّيهِمْ وَلَهُمْ عَذَابٌ أَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِالْمَغْفِرَةِ",
    "بِأَيْدِينَا",
    "وَتَحْسَبُونَهُ",
    "تَقْرَبُوهَا"
   ],
   "a": 0,
   "why": "The ayah reads: أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الضَّلَالَةَ بِالْهُدَىٰ وَالْعَذَابَ بِالْمَغْفِرَةِ ۚ فَمَا أَصْبَرَهُمْ عَلَى النَّارِ",
   "src": "Quran 2:175",
   "itemId": "quran-2-175-complete",
   "section": "surah-2",
   "ar": "أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الضَّلَالَةَ بِالْهُدَىٰ وَالْعَذَابَ ـــــــ ۚ فَمَا أَصْبَرَهُمْ عَلَى النَّارِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "اخْتَلَفُوا",
    "فَأَعِينُونِي",
    "لِيُنْذِرَكُمْ",
    "وَتَفَاخُرٌ"
   ],
   "a": 0,
   "why": "The ayah reads: ذَٰلِكَ بِأَنَّ اللَّهَ نَزَّلَ الْكِتَابَ بِالْحَقِّ ۗ وَإِنَّ الَّذِينَ اخْتَلَفُوا فِي الْكِتَابِ لَفِي شِقَاقٍ بَعِيدٍ",
   "src": "Quran 2:176",
   "itemId": "quran-2-176-complete",
   "section": "surah-2",
   "ar": "ذَٰلِكَ بِأَنَّ اللَّهَ نَزَّلَ الْكِتَابَ بِالْحَقِّ ۗ وَإِنَّ الَّذِينَ ـــــــ فِي الْكِتَابِ لَفِي شِقَاقٍ بَعِيدٍ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَأَتْبَعُوهُمْ",
    "جَلَابِيبِهِنَّ",
    "فَيَتَعَلَّمُونَ",
    "وَالْمَلَائِكَةِ"
   ],
   "a": 3,
   "why": "The ayah reads: ۞ لَيْسَ الْبِرَّ أَنْ تُوَلُّوا وُجُوهَكُمْ قِبَلَ الْمَشْرِقِ وَالْمَغْرِبِ وَلَٰكِنَّ الْبِرَّ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَالْمَلَائِكَةِ وَالْكِتَابِ وَالنَّبِيِّينَ وَآتَى الْمَالَ عَلَىٰ حُبِّهِ ذَوِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينَ وَابْنَ السَّبِيلِ وَالسَّائِلِينَ وَفِي الرِّقَابِ وَأَقَامَ الصَّلَاةَ وَآتَى الزَّكَاةَ وَالْمُوفُونَ بِعَهْدِهِمْ إِذَا عَاهَدُوا ۖ وَالصَّابِرِينَ فِي الْبَأْسَاءِ وَالضَّرَّاءِ وَحِينَ الْبَأْسِ ۗ أُولَٰئِكَ الَّذِينَ صَدَقُوا ۖ وَأُولَٰئِكَ هُمُ الْمُتَّقُونَ",
   "src": "Quran 2:177",
   "itemId": "quran-2-177-complete",
   "section": "surah-2",
   "ar": "۞ لَيْسَ الْبِرَّ أَنْ تُوَلُّوا وُجُوهَكُمْ قِبَلَ الْمَشْرِقِ وَالْمَغْرِبِ وَلَٰكِنَّ الْبِرَّ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ـــــــ وَالْكِتَابِ وَالنَّبِيِّينَ وَآتَى الْمَالَ عَلَىٰ حُبِّهِ ذَوِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينَ وَابْنَ السَّبِيلِ وَالسَّائِلِينَ وَفِي الرِّقَابِ وَأَقَامَ الصَّلَاةَ وَآتَى الزَّكَاةَ وَالْمُوفُونَ بِعَهْدِهِمْ إِذَا عَاهَدُوا ۖ وَالصَّابِرِينَ فِي الْبَأْسَاءِ وَالضَّرَّاءِ وَحِينَ الْبَأْسِ ۗ أُولَٰئِكَ الَّذِينَ صَدَقُوا ۖ وَأُولَٰئِكَ هُمُ الْمُتَّقُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يُضَاعِفْهَا",
    "وَاخْتِلَافُ",
    "فَنُنَبِّئُهُمْ",
    "بِالْمَعْرُوفِ"
   ],
   "a": 3,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الْقِصَاصُ فِي الْقَتْلَى ۖ الْحُرُّ بِالْحُرِّ وَالْعَبْدُ بِالْعَبْدِ وَالْأُنْثَىٰ بِالْأُنْثَىٰ ۚ فَمَنْ عُفِيَ لَهُ مِنْ أَخِيهِ شَيْءٌ فَاتِّبَاعٌ بِالْمَعْرُوفِ وَأَدَاءٌ إِلَيْهِ بِإِحْسَانٍ ۗ ذَٰلِكَ تَخْفِيفٌ مِنْ رَبِّكُمْ وَرَحْمَةٌ ۗ فَمَنِ اعْتَدَىٰ بَعْدَ ذَٰلِكَ فَلَهُ عَذَابٌ أَلِيمٌ",
   "src": "Quran 2:178",
   "itemId": "quran-2-178-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الْقِصَاصُ فِي الْقَتْلَى ۖ الْحُرُّ بِالْحُرِّ وَالْعَبْدُ بِالْعَبْدِ وَالْأُنْثَىٰ بِالْأُنْثَىٰ ۚ فَمَنْ عُفِيَ لَهُ مِنْ أَخِيهِ شَيْءٌ فَاتِّبَاعٌ ـــــــ وَأَدَاءٌ إِلَيْهِ بِإِحْسَانٍ ۗ ذَٰلِكَ تَخْفِيفٌ مِنْ رَبِّكُمْ وَرَحْمَةٌ ۗ فَمَنِ اعْتَدَىٰ بَعْدَ ذَٰلِكَ فَلَهُ عَذَابٌ أَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَلَتَجِدَنَّهُمْ",
    "بِعِبَادَتِهِمْ",
    "وَالْأَقْرَبِينَ",
    "فَانْتَقَمْنَا"
   ],
   "a": 2,
   "why": "The ayah reads: كُتِبَ عَلَيْكُمْ إِذَا حَضَرَ أَحَدَكُمُ الْمَوْتُ إِنْ تَرَكَ خَيْرًا الْوَصِيَّةُ لِلْوَالِدَيْنِ وَالْأَقْرَبِينَ بِالْمَعْرُوفِ ۖ حَقًّا عَلَى الْمُتَّقِينَ",
   "src": "Quran 2:180",
   "itemId": "quran-2-180-complete",
   "section": "surah-2",
   "ar": "كُتِبَ عَلَيْكُمْ إِذَا حَضَرَ أَحَدَكُمُ الْمَوْتُ إِنْ تَرَكَ خَيْرًا الْوَصِيَّةُ لِلْوَالِدَيْنِ ـــــــ بِالْمَعْرُوفِ ۖ حَقًّا عَلَى الْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يُبَدِّلُونَهُ",
    "دَعَوْتُهُمْ",
    "الْبُشْرَىٰ",
    "لَيَحْزُنُنِي"
   ],
   "a": 0,
   "why": "The ayah reads: فَمَنْ بَدَّلَهُ بَعْدَمَا سَمِعَهُ فَإِنَّمَا إِثْمُهُ عَلَى الَّذِينَ يُبَدِّلُونَهُ ۚ إِنَّ اللَّهَ سَمِيعٌ عَلِيمٌ",
   "src": "Quran 2:181",
   "itemId": "quran-2-181-complete",
   "section": "surah-2",
   "ar": "فَمَنْ بَدَّلَهُ بَعْدَمَا سَمِعَهُ فَإِنَّمَا إِثْمُهُ عَلَى الَّذِينَ ـــــــ ۚ إِنَّ اللَّهَ سَمِيعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "تُطَهِّرُهُمْ",
    "فَأَصْلَحَ",
    "وَالْجَارِ",
    "أَفْتِنَا"
   ],
   "a": 1,
   "why": "The ayah reads: فَمَنْ خَافَ مِنْ مُوصٍ جَنَفًا أَوْ إِثْمًا فَأَصْلَحَ بَيْنَهُمْ فَلَا إِثْمَ عَلَيْهِ ۚ إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "src": "Quran 2:182",
   "itemId": "quran-2-182-complete",
   "section": "surah-2",
   "ar": "فَمَنْ خَافَ مِنْ مُوصٍ جَنَفًا أَوْ إِثْمًا ـــــــ بَيْنَهُمْ فَلَا إِثْمَ عَلَيْهِ ۚ إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "خَاسِئًا",
    "تُوَلُّوا",
    "سَنَنْظُرُ",
    "الصِّيَامُ"
   ],
   "a": 3,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
   "src": "Quran 2:183",
   "itemId": "quran-2-183-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ ـــــــ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمَرِيضِ",
    "ابْتَلَاهُ",
    "بِرَحْمَتِنَا",
    "مَعْدُودَاتٍ"
   ],
   "a": 3,
   "why": "The ayah reads: أَيَّامًا مَعْدُودَاتٍ ۚ فَمَنْ كَانَ مِنْكُمْ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ ۚ وَعَلَى الَّذِينَ يُطِيقُونَهُ فِدْيَةٌ طَعَامُ مِسْكِينٍ ۖ فَمَنْ تَطَوَّعَ خَيْرًا فَهُوَ خَيْرٌ لَهُ ۚ وَأَنْ تَصُومُوا خَيْرٌ لَكُمْ ۖ إِنْ كُنْتُمْ تَعْلَمُونَ",
   "src": "Quran 2:184",
   "itemId": "quran-2-184-complete",
   "section": "surah-2",
   "ar": "أَيَّامًا ـــــــ ۚ فَمَنْ كَانَ مِنْكُمْ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ ۚ وَعَلَى الَّذِينَ يُطِيقُونَهُ فِدْيَةٌ طَعَامُ مِسْكِينٍ ۖ فَمَنْ تَطَوَّعَ خَيْرًا فَهُوَ خَيْرٌ لَهُ ۚ وَأَنْ تَصُومُوا خَيْرٌ لَكُمْ ۖ إِنْ كُنْتُمْ تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْفُرْقَانِ",
    "وَالْمُؤْمِنُونَ",
    "عِبَادَتِكُمْ",
    "الْأَشْرَارِ"
   ],
   "a": 0,
   "why": "The ayah reads: شَهْرُ رَمَضَانَ الَّذِي أُنْزِلَ فِيهِ الْقُرْآنُ هُدًى لِلنَّاسِ وَبَيِّنَاتٍ مِنَ الْهُدَىٰ وَالْفُرْقَانِ ۚ فَمَنْ شَهِدَ مِنْكُمُ الشَّهْرَ فَلْيَصُمْهُ ۖ وَمَنْ كَانَ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ ۗ يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ وَلِتُكْمِلُوا الْعِدَّةَ وَلِتُكَبِّرُوا اللَّهَ عَلَىٰ مَا هَدَاكُمْ وَلَعَلَّكُمْ تَشْكُرُونَ",
   "src": "Quran 2:185",
   "itemId": "quran-2-185-complete",
   "section": "surah-2",
   "ar": "شَهْرُ رَمَضَانَ الَّذِي أُنْزِلَ فِيهِ الْقُرْآنُ هُدًى لِلنَّاسِ وَبَيِّنَاتٍ مِنَ الْهُدَىٰ ـــــــ ۚ فَمَنْ شَهِدَ مِنْكُمُ الشَّهْرَ فَلْيَصُمْهُ ۖ وَمَنْ كَانَ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ ۗ يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ وَلِتُكْمِلُوا الْعِدَّةَ وَلِتُكَبِّرُوا اللَّهَ عَلَىٰ مَا هَدَاكُمْ وَلَعَلَّكُمْ تَشْكُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لِلْحَوَارِيِّينَ",
    "الْمُتَنَافِسُونَ",
    "وَالظَّالِمِينَ",
    "فَلْيَسْتَجِيبُوا"
   ],
   "a": 3,
   "why": "The ayah reads: وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ",
   "src": "Quran 2:186",
   "itemId": "quran-2-186-complete",
   "section": "surah-2",
   "ar": "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ۖ ـــــــ لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "خَلَقْنَاهُمْ",
    "تُبَاشِرُوهُنَّ",
    "لَأُغْوِيَنَّهُمْ",
    "وَيَكْتُمُونَ"
   ],
   "a": 1,
   "why": "The ayah reads: أُحِلَّ لَكُمْ لَيْلَةَ الصِّيَامِ الرَّفَثُ إِلَىٰ نِسَائِكُمْ ۚ هُنَّ لِبَاسٌ لَكُمْ وَأَنْتُمْ لِبَاسٌ لَهُنَّ ۗ عَلِمَ اللَّهُ أَنَّكُمْ كُنْتُمْ تَخْتَانُونَ أَنْفُسَكُمْ فَتَابَ عَلَيْكُمْ وَعَفَا عَنْكُمْ ۖ فَالْآنَ بَاشِرُوهُنَّ وَابْتَغُوا مَا كَتَبَ اللَّهُ لَكُمْ ۚ وَكُلُوا وَاشْرَبُوا حَتَّىٰ يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ ۖ ثُمَّ أَتِمُّوا الصِّيَامَ إِلَى اللَّيْلِ ۚ وَلَا تُبَاشِرُوهُنَّ وَأَنْتُمْ عَاكِفُونَ فِي الْمَسَاجِدِ ۗ تِلْكَ حُدُودُ اللَّهِ فَلَا تَقْرَبُوهَا ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ آيَاتِهِ لِلنَّاسِ لَعَلَّهُمْ يَتَّقُونَ",
   "src": "Quran 2:187",
   "itemId": "quran-2-187-complete",
   "section": "surah-2",
   "ar": "أُحِلَّ لَكُمْ لَيْلَةَ الصِّيَامِ الرَّفَثُ إِلَىٰ نِسَائِكُمْ ۚ هُنَّ لِبَاسٌ لَكُمْ وَأَنْتُمْ لِبَاسٌ لَهُنَّ ۗ عَلِمَ اللَّهُ أَنَّكُمْ كُنْتُمْ تَخْتَانُونَ أَنْفُسَكُمْ فَتَابَ عَلَيْكُمْ وَعَفَا عَنْكُمْ ۖ فَالْآنَ بَاشِرُوهُنَّ وَابْتَغُوا مَا كَتَبَ اللَّهُ لَكُمْ ۚ وَكُلُوا وَاشْرَبُوا حَتَّىٰ يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ ۖ ثُمَّ أَتِمُّوا الصِّيَامَ إِلَى اللَّيْلِ ۚ وَلَا ـــــــ وَأَنْتُمْ عَاكِفُونَ فِي الْمَسَاجِدِ ۗ تِلْكَ حُدُودُ اللَّهِ فَلَا تَقْرَبُوهَا ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ آيَاتِهِ لِلنَّاسِ لَعَلَّهُمْ يَتَّقُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَمْوَالَكُمْ",
    "وَهَارُونَ",
    "تَنْقُضُوا",
    "أَنْشَأْنَا"
   ],
   "a": 0,
   "why": "The ayah reads: وَلَا تَأْكُلُوا أَمْوَالَكُمْ بَيْنَكُمْ بِالْبَاطِلِ وَتُدْلُوا بِهَا إِلَى الْحُكَّامِ لِتَأْكُلُوا فَرِيقًا مِنْ أَمْوَالِ النَّاسِ بِالْإِثْمِ وَأَنْتُمْ تَعْلَمُونَ",
   "src": "Quran 2:188",
   "itemId": "quran-2-188-complete",
   "section": "surah-2",
   "ar": "وَلَا تَأْكُلُوا ـــــــ بَيْنَكُمْ بِالْبَاطِلِ وَتُدْلُوا بِهَا إِلَى الْحُكَّامِ لِتَأْكُلُوا فَرِيقًا مِنْ أَمْوَالِ النَّاسِ بِالْإِثْمِ وَأَنْتُمْ تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالزُّبُرِ",
    "لَافْتَدَوْا",
    "يَسْأَلُونَكَ",
    "وَعِصِيُّهُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: ۞ يَسْأَلُونَكَ عَنِ الْأَهِلَّةِ ۖ قُلْ هِيَ مَوَاقِيتُ لِلنَّاسِ وَالْحَجِّ ۗ وَلَيْسَ الْبِرُّ بِأَنْ تَأْتُوا الْبُيُوتَ مِنْ ظُهُورِهَا وَلَٰكِنَّ الْبِرَّ مَنِ اتَّقَىٰ ۗ وَأْتُوا الْبُيُوتَ مِنْ أَبْوَابِهَا ۚ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ",
   "src": "Quran 2:189",
   "itemId": "quran-2-189-complete",
   "section": "surah-2",
   "ar": "۞ ـــــــ عَنِ الْأَهِلَّةِ ۖ قُلْ هِيَ مَوَاقِيتُ لِلنَّاسِ وَالْحَجِّ ۗ وَلَيْسَ الْبِرُّ بِأَنْ تَأْتُوا الْبُيُوتَ مِنْ ظُهُورِهَا وَلَٰكِنَّ الْبِرَّ مَنِ اتَّقَىٰ ۗ وَأْتُوا الْبُيُوتَ مِنْ أَبْوَابِهَا ۚ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لِيَزْدَادُوا",
    "بِالْكَافِرِينَ",
    "وَالْفُرْقَانِ",
    "الْمَاكِرِينَ"
   ],
   "a": 1,
   "why": "The ayah reads: أَوْ كَصَيِّبٍ مِنَ السَّمَاءِ فِيهِ ظُلُمَاتٌ وَرَعْدٌ وَبَرْقٌ يَجْعَلُونَ أَصَابِعَهُمْ فِي آذَانِهِمْ مِنَ الصَّوَاعِقِ حَذَرَ الْمَوْتِ ۚ وَاللَّهُ مُحِيطٌ بِالْكَافِرِينَ",
   "src": "Quran 2:19",
   "itemId": "quran-2-19-complete",
   "section": "surah-2",
   "ar": "أَوْ كَصَيِّبٍ مِنَ السَّمَاءِ فِيهِ ظُلُمَاتٌ وَرَعْدٌ وَبَرْقٌ يَجْعَلُونَ أَصَابِعَهُمْ فِي آذَانِهِمْ مِنَ الصَّوَاعِقِ حَذَرَ الْمَوْتِ ۚ وَاللَّهُ مُحِيطٌ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالصَّابِئُونَ",
    "يُقَاتِلُونَكُمْ",
    "وَالنَّاهُونَ",
    "وَالْمَرْجَانُ"
   ],
   "a": 1,
   "why": "The ayah reads: وَقَاتِلُوا فِي سَبِيلِ اللَّهِ الَّذِينَ يُقَاتِلُونَكُمْ وَلَا تَعْتَدُوا ۚ إِنَّ اللَّهَ لَا يُحِبُّ الْمُعْتَدِينَ",
   "src": "Quran 2:190",
   "itemId": "quran-2-190-complete",
   "section": "surah-2",
   "ar": "وَقَاتِلُوا فِي سَبِيلِ اللَّهِ الَّذِينَ ـــــــ وَلَا تَعْتَدُوا ۚ إِنَّ اللَّهَ لَا يُحِبُّ الْمُعْتَدِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْجَارِيَةِ",
    "وَاقْتُلُوهُمْ",
    "وَنَصَرْنَاهُمْ",
    "وَأَعْتَدْنَا"
   ],
   "a": 1,
   "why": "The ayah reads: وَاقْتُلُوهُمْ حَيْثُ ثَقِفْتُمُوهُمْ وَأَخْرِجُوهُمْ مِنْ حَيْثُ أَخْرَجُوكُمْ ۚ وَالْفِتْنَةُ أَشَدُّ مِنَ الْقَتْلِ ۚ وَلَا تُقَاتِلُوهُمْ عِنْدَ الْمَسْجِدِ الْحَرَامِ حَتَّىٰ يُقَاتِلُوكُمْ فِيهِ ۖ فَإِنْ قَاتَلُوكُمْ فَاقْتُلُوهُمْ ۗ كَذَٰلِكَ جَزَاءُ الْكَافِرِينَ",
   "src": "Quran 2:191",
   "itemId": "quran-2-191-complete",
   "section": "surah-2",
   "ar": "ـــــــ حَيْثُ ثَقِفْتُمُوهُمْ وَأَخْرِجُوهُمْ مِنْ حَيْثُ أَخْرَجُوكُمْ ۚ وَالْفِتْنَةُ أَشَدُّ مِنَ الْقَتْلِ ۚ وَلَا تُقَاتِلُوهُمْ عِنْدَ الْمَسْجِدِ الْحَرَامِ حَتَّىٰ يُقَاتِلُوكُمْ فِيهِ ۖ فَإِنْ قَاتَلُوكُمْ فَاقْتُلُوهُمْ ۗ كَذَٰلِكَ جَزَاءُ الْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَرِسَالَاتِهِ",
    "مُتَرَبِّصُونَ",
    "وَالْأَزْلَامُ",
    "وَقَاتِلُوهُمْ"
   ],
   "a": 3,
   "why": "The ayah reads: وَقَاتِلُوهُمْ حَتَّىٰ لَا تَكُونَ فِتْنَةٌ وَيَكُونَ الدِّينُ لِلَّهِ ۖ فَإِنِ انْتَهَوْا فَلَا عُدْوَانَ إِلَّا عَلَى الظَّالِمِينَ",
   "src": "Quran 2:193",
   "itemId": "quran-2-193-complete",
   "section": "surah-2",
   "ar": "ـــــــ حَتَّىٰ لَا تَكُونَ فِتْنَةٌ وَيَكُونَ الدِّينُ لِلَّهِ ۖ فَإِنِ انْتَهَوْا فَلَا عُدْوَانَ إِلَّا عَلَى الظَّالِمِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْحُرُمَاتُ",
    "وَيَسْتَخْلِفُ",
    "آتَيْنَاهُمُ",
    "الْخَائِنِينَ"
   ],
   "a": 0,
   "why": "The ayah reads: الشَّهْرُ الْحَرَامُ بِالشَّهْرِ الْحَرَامِ وَالْحُرُمَاتُ قِصَاصٌ ۚ فَمَنِ اعْتَدَىٰ عَلَيْكُمْ فَاعْتَدُوا عَلَيْهِ بِمِثْلِ مَا اعْتَدَىٰ عَلَيْكُمْ ۚ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ مَعَ الْمُتَّقِينَ",
   "src": "Quran 2:194",
   "itemId": "quran-2-194-complete",
   "section": "surah-2",
   "ar": "الشَّهْرُ الْحَرَامُ بِالشَّهْرِ الْحَرَامِ ـــــــ قِصَاصٌ ۚ فَمَنِ اعْتَدَىٰ عَلَيْكُمْ فَاعْتَدُوا عَلَيْهِ بِمِثْلِ مَا اعْتَدَىٰ عَلَيْكُمْ ۚ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ مَعَ الْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْوَارِثُونَ",
    "يَدْخُلَنَّهَا",
    "الْمُحْسِنِينَ",
    "فَاعْتَدُوا"
   ],
   "a": 2,
   "why": "The ayah reads: وَأَنْفِقُوا فِي سَبِيلِ اللَّهِ وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ ۛ وَأَحْسِنُوا ۛ إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ",
   "src": "Quran 2:195",
   "itemId": "quran-2-195-complete",
   "section": "surah-2",
   "ar": "وَأَنْفِقُوا فِي سَبِيلِ اللَّهِ وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ ۛ وَأَحْسِنُوا ۛ إِنَّ اللَّهَ يُحِبُّ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَمْهَدُونَ",
    "بِمَصَابِيحَ",
    "وَأَنْفِقُوا",
    "وَالْعُمْرَةَ"
   ],
   "a": 3,
   "why": "The ayah reads: وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ ۚ فَإِنْ أُحْصِرْتُمْ فَمَا اسْتَيْسَرَ مِنَ الْهَدْيِ ۖ وَلَا تَحْلِقُوا رُءُوسَكُمْ حَتَّىٰ يَبْلُغَ الْهَدْيُ مَحِلَّهُ ۚ فَمَنْ كَانَ مِنْكُمْ مَرِيضًا أَوْ بِهِ أَذًى مِنْ رَأْسِهِ فَفِدْيَةٌ مِنْ صِيَامٍ أَوْ صَدَقَةٍ أَوْ نُسُكٍ ۚ فَإِذَا أَمِنْتُمْ فَمَنْ تَمَتَّعَ بِالْعُمْرَةِ إِلَى الْحَجِّ فَمَا اسْتَيْسَرَ مِنَ الْهَدْيِ ۚ فَمَنْ لَمْ يَجِدْ فَصِيَامُ ثَلَاثَةِ أَيَّامٍ فِي الْحَجِّ وَسَبْعَةٍ إِذَا رَجَعْتُمْ ۗ تِلْكَ عَشَرَةٌ كَامِلَةٌ ۗ ذَٰلِكَ لِمَنْ لَمْ يَكُنْ أَهْلُهُ حَاضِرِي الْمَسْجِدِ الْحَرَامِ ۚ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ شَدِيدُ الْعِقَابِ",
   "src": "Quran 2:196",
   "itemId": "quran-2-196-complete",
   "section": "surah-2",
   "ar": "وَأَتِمُّوا الْحَجَّ ـــــــ لِلَّهِ ۚ فَإِنْ أُحْصِرْتُمْ فَمَا اسْتَيْسَرَ مِنَ الْهَدْيِ ۖ وَلَا تَحْلِقُوا رُءُوسَكُمْ حَتَّىٰ يَبْلُغَ الْهَدْيُ مَحِلَّهُ ۚ فَمَنْ كَانَ مِنْكُمْ مَرِيضًا أَوْ بِهِ أَذًى مِنْ رَأْسِهِ فَفِدْيَةٌ مِنْ صِيَامٍ أَوْ صَدَقَةٍ أَوْ نُسُكٍ ۚ فَإِذَا أَمِنْتُمْ فَمَنْ تَمَتَّعَ بِالْعُمْرَةِ إِلَى الْحَجِّ فَمَا اسْتَيْسَرَ مِنَ الْهَدْيِ ۚ فَمَنْ لَمْ يَجِدْ فَصِيَامُ ثَلَاثَةِ أَيَّامٍ فِي الْحَجِّ وَسَبْعَةٍ إِذَا رَجَعْتُمْ ۗ تِلْكَ عَشَرَةٌ كَامِلَةٌ ۗ ذَٰلِكَ لِمَنْ لَمْ يَكُنْ أَهْلُهُ حَاضِرِي الْمَسْجِدِ الْحَرَامِ ۚ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ شَدِيدُ الْعِقَابِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "مِيثَاقًا",
    "لَنَرْجُمَنَّكُمْ",
    "مَعْلُومَاتٌ",
    "النَّشْأَةَ"
   ],
   "a": 2,
   "why": "The ayah reads: الْحَجُّ أَشْهُرٌ مَعْلُومَاتٌ ۚ فَمَنْ فَرَضَ فِيهِنَّ الْحَجَّ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ ۗ وَمَا تَفْعَلُوا مِنْ خَيْرٍ يَعْلَمْهُ اللَّهُ ۗ وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَىٰ ۚ وَاتَّقُونِ يَا أُولِي الْأَلْبَابِ",
   "src": "Quran 2:197",
   "itemId": "quran-2-197-complete",
   "section": "surah-2",
   "ar": "الْحَجُّ أَشْهُرٌ ـــــــ ۚ فَمَنْ فَرَضَ فِيهِنَّ الْحَجَّ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ ۗ وَمَا تَفْعَلُوا مِنْ خَيْرٍ يَعْلَمْهُ اللَّهُ ۗ وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَىٰ ۚ وَاتَّقُونِ يَا أُولِي الْأَلْبَابِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَاذْكُرُوا",
    "لِحَيَاتِي",
    "يَكِيدُونَ",
    "يَأْتِينِي"
   ],
   "a": 0,
   "why": "The ayah reads: لَيْسَ عَلَيْكُمْ جُنَاحٌ أَنْ تَبْتَغُوا فَضْلًا مِنْ رَبِّكُمْ ۚ فَإِذَا أَفَضْتُمْ مِنْ عَرَفَاتٍ فَاذْكُرُوا اللَّهَ عِنْدَ الْمَشْعَرِ الْحَرَامِ ۖ وَاذْكُرُوهُ كَمَا هَدَاكُمْ وَإِنْ كُنْتُمْ مِنْ قَبْلِهِ لَمِنَ الضَّالِّينَ",
   "src": "Quran 2:198",
   "itemId": "quran-2-198-complete",
   "section": "surah-2",
   "ar": "لَيْسَ عَلَيْكُمْ جُنَاحٌ أَنْ تَبْتَغُوا فَضْلًا مِنْ رَبِّكُمْ ۚ فَإِذَا أَفَضْتُمْ مِنْ عَرَفَاتٍ ـــــــ اللَّهَ عِنْدَ الْمَشْعَرِ الْحَرَامِ ۖ وَاذْكُرُوهُ كَمَا هَدَاكُمْ وَإِنْ كُنْتُمْ مِنْ قَبْلِهِ لَمِنَ الضَّالِّينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَفَتَطْمَعُونَ",
    "أَتَخْشَوْنَهُمْ",
    "الشَّيَاطِينِ",
    "وَاسْتَغْفِرُوا"
   ],
   "a": 3,
   "why": "The ayah reads: ثُمَّ أَفِيضُوا مِنْ حَيْثُ أَفَاضَ النَّاسُ وَاسْتَغْفِرُوا اللَّهَ ۚ إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "src": "Quran 2:199",
   "itemId": "quran-2-199-complete",
   "section": "surah-2",
   "ar": "ثُمَّ أَفِيضُوا مِنْ حَيْثُ أَفَاضَ النَّاسُ ـــــــ اللَّهَ ۚ إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-11"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "وَقَالُوا لَنْ تَمَسَّنَا النَّارُ إِلَّا أَيَّامًا مَعْدُودَةً ۚ قُلْ أَتَّخَذْتُمْ عِنْدَ اللَّهِ عَهْدًا فَلَنْ يُخْلِفَ اللَّهُ عَهْدَهُ ۖ أَمْ تَقُولُونَ عَلَى اللَّهِ مَا لَا تَعْلَمُونَ",
    "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ",
    "خَتَمَ اللَّهُ عَلَىٰ قُلُوبِهِمْ وَعَلَىٰ سَمْعِهِمْ ۖ وَعَلَىٰ أَبْصَارِهِمْ غِشَاوَةٌ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ",
    "أُولَٰئِكَ عَلَىٰ هُدًى مِنْ رَبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ"
   ],
   "a": 1,
   "why": "It is ayah 3 of the surah.",
   "src": "Quran 2:3",
   "itemId": "quran-2-2-next",
   "section": "surah-2",
   "ar": "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَأْتَمِرُونَ",
    "أَصْحَابِهِمْ",
    "يَتَمَنَّوْنَهُ",
    "وَأَبْصَارِهِمْ"
   ],
   "a": 3,
   "why": "The ayah reads: يَكَادُ الْبَرْقُ يَخْطَفُ أَبْصَارَهُمْ ۖ كُلَّمَا أَضَاءَ لَهُمْ مَشَوْا فِيهِ وَإِذَا أَظْلَمَ عَلَيْهِمْ قَامُوا ۚ وَلَوْ شَاءَ اللَّهُ لَذَهَبَ بِسَمْعِهِمْ وَأَبْصَارِهِمْ ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "src": "Quran 2:20",
   "itemId": "quran-2-20-complete",
   "section": "surah-2",
   "ar": "يَكَادُ الْبَرْقُ يَخْطَفُ أَبْصَارَهُمْ ۖ كُلَّمَا أَضَاءَ لَهُمْ مَشَوْا فِيهِ وَإِذَا أَظْلَمَ عَلَيْهِمْ قَامُوا ۚ وَلَوْ شَاءَ اللَّهُ لَذَهَبَ بِسَمْعِهِمْ ـــــــ ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "تُوقِدُونَ",
    "وَأَضَلُّوا",
    "وَقُولُوا",
    "مَنَاسِكَكُمْ"
   ],
   "a": 3,
   "why": "The ayah reads: فَإِذَا قَضَيْتُمْ مَنَاسِكَكُمْ فَاذْكُرُوا اللَّهَ كَذِكْرِكُمْ آبَاءَكُمْ أَوْ أَشَدَّ ذِكْرًا ۗ فَمِنَ النَّاسِ مَنْ يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا وَمَا لَهُ فِي الْآخِرَةِ مِنْ خَلَاقٍ",
   "src": "Quran 2:200",
   "itemId": "quran-2-200-complete",
   "section": "surah-2",
   "ar": "فَإِذَا قَضَيْتُمْ ـــــــ فَاذْكُرُوا اللَّهَ كَذِكْرِكُمْ آبَاءَكُمْ أَوْ أَشَدَّ ذِكْرًا ۗ فَمِنَ النَّاسِ مَنْ يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا وَمَا لَهُ فِي الْآخِرَةِ مِنْ خَلَاقٍ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "تَطْغَوْا",
    "أَنْصَارُ",
    "الدُّنْيَا",
    "وَأَطِعْنَ"
   ],
   "a": 2,
   "why": "The ayah reads: وَمِنْهُمْ مَنْ يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
   "src": "Quran 2:201",
   "itemId": "quran-2-201-complete",
   "section": "surah-2",
   "ar": "وَمِنْهُمْ مَنْ يَقُولُ رَبَّنَا آتِنَا فِي ـــــــ حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "مُتَحَيِّزًا",
    "وَأَهْلَنَا",
    "بِالْحُسْنَىٰ",
    "وَاذْكُرُوا"
   ],
   "a": 3,
   "why": "The ayah reads: ۞ وَاذْكُرُوا اللَّهَ فِي أَيَّامٍ مَعْدُودَاتٍ ۚ فَمَنْ تَعَجَّلَ فِي يَوْمَيْنِ فَلَا إِثْمَ عَلَيْهِ وَمَنْ تَأَخَّرَ فَلَا إِثْمَ عَلَيْهِ ۚ لِمَنِ اتَّقَىٰ ۗ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّكُمْ إِلَيْهِ تُحْشَرُونَ",
   "src": "Quran 2:203",
   "itemId": "quran-2-203-complete",
   "section": "surah-2",
   "ar": "۞ ـــــــ اللَّهَ فِي أَيَّامٍ مَعْدُودَاتٍ ۚ فَمَنْ تَعَجَّلَ فِي يَوْمَيْنِ فَلَا إِثْمَ عَلَيْهِ وَمَنْ تَأَخَّرَ فَلَا إِثْمَ عَلَيْهِ ۚ لِمَنِ اتَّقَىٰ ۗ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّكُمْ إِلَيْهِ تُحْشَرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِمَقْعَدِهِمْ",
    "أَطَاعُونَا",
    "إِصْلَاحٌ",
    "الْحَيَاةِ"
   ],
   "a": 3,
   "why": "The ayah reads: وَمِنَ النَّاسِ مَنْ يُعْجِبُكَ قَوْلُهُ فِي الْحَيَاةِ الدُّنْيَا وَيُشْهِدُ اللَّهَ عَلَىٰ مَا فِي قَلْبِهِ وَهُوَ أَلَدُّ الْخِصَامِ",
   "src": "Quran 2:204",
   "itemId": "quran-2-204-complete",
   "section": "surah-2",
   "ar": "وَمِنَ النَّاسِ مَنْ يُعْجِبُكَ قَوْلُهُ فِي ـــــــ الدُّنْيَا وَيُشْهِدُ اللَّهَ عَلَىٰ مَا فِي قَلْبِهِ وَهُوَ أَلَدُّ الْخِصَامِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالنَّسْلَ",
    "أَجْرَهَا",
    "غَاشِيَةٌ",
    "يَحِلُّونَ"
   ],
   "a": 0,
   "why": "The ayah reads: وَإِذَا تَوَلَّىٰ سَعَىٰ فِي الْأَرْضِ لِيُفْسِدَ فِيهَا وَيُهْلِكَ الْحَرْثَ وَالنَّسْلَ ۗ وَاللَّهُ لَا يُحِبُّ الْفَسَادَ",
   "src": "Quran 2:205",
   "itemId": "quran-2-205-complete",
   "section": "surah-2",
   "ar": "وَإِذَا تَوَلَّىٰ سَعَىٰ فِي الْأَرْضِ لِيُفْسِدَ فِيهَا وَيُهْلِكَ الْحَرْثَ ـــــــ ۗ وَاللَّهُ لَا يُحِبُّ الْفَسَادَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِالْإِثْمِ",
    "وَجَاعِلُ",
    "الزَّبُورِ",
    "مُؤْمِنَةً"
   ],
   "a": 0,
   "why": "The ayah reads: وَإِذَا قِيلَ لَهُ اتَّقِ اللَّهَ أَخَذَتْهُ الْعِزَّةُ بِالْإِثْمِ ۚ فَحَسْبُهُ جَهَنَّمُ ۚ وَلَبِئْسَ الْمِهَادُ",
   "src": "Quran 2:206",
   "itemId": "quran-2-206-complete",
   "section": "surah-2",
   "ar": "وَإِذَا قِيلَ لَهُ اتَّقِ اللَّهَ أَخَذَتْهُ الْعِزَّةُ ـــــــ ۚ فَحَسْبُهُ جَهَنَّمُ ۚ وَلَبِئْسَ الْمِهَادُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَكَذَّبْتُمْ",
    "الْفَقِيرَ",
    "بِالْعِبَادِ",
    "الْمُكْرَمِينَ"
   ],
   "a": 2,
   "why": "The ayah reads: وَمِنَ النَّاسِ مَنْ يَشْرِي نَفْسَهُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ ۗ وَاللَّهُ رَءُوفٌ بِالْعِبَادِ",
   "src": "Quran 2:207",
   "itemId": "quran-2-207-complete",
   "section": "surah-2",
   "ar": "وَمِنَ النَّاسِ مَنْ يَشْرِي نَفْسَهُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ ۗ وَاللَّهُ رَءُوفٌ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَنَبْلُوكُمْ",
    "سَنُعِيدُهَا",
    "يُدْخِلَنَا",
    "الشَّيْطَانِ"
   ],
   "a": 3,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا ادْخُلُوا فِي السِّلْمِ كَافَّةً وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ ۚ إِنَّهُ لَكُمْ عَدُوٌّ مُبِينٌ",
   "src": "Quran 2:208",
   "itemId": "quran-2-208-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا ادْخُلُوا فِي السِّلْمِ كَافَّةً وَلَا تَتَّبِعُوا خُطُوَاتِ ـــــــ ۚ إِنَّهُ لَكُمْ عَدُوٌّ مُبِينٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْأَوَّلِينَ",
    "أَذْكُرْكُمْ",
    "الْبَيِّنَاتُ",
    "يَهْدِيهِمْ"
   ],
   "a": 2,
   "why": "The ayah reads: فَإِنْ زَلَلْتُمْ مِنْ بَعْدِ مَا جَاءَتْكُمُ الْبَيِّنَاتُ فَاعْلَمُوا أَنَّ اللَّهَ عَزِيزٌ حَكِيمٌ",
   "src": "Quran 2:209",
   "itemId": "quran-2-209-complete",
   "section": "surah-2",
   "ar": "فَإِنْ زَلَلْتُمْ مِنْ بَعْدِ مَا جَاءَتْكُمُ ـــــــ فَاعْلَمُوا أَنَّ اللَّهَ عَزِيزٌ حَكِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "اعْبُدُوا",
    "لِنُسْلِمَ",
    "وَيُعَلِّمُكَ",
    "وَأَلْقَوْا"
   ],
   "a": 0,
   "why": "The ayah reads: يَا أَيُّهَا النَّاسُ اعْبُدُوا رَبَّكُمُ الَّذِي خَلَقَكُمْ وَالَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
   "src": "Quran 2:21",
   "itemId": "quran-2-21-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا النَّاسُ ـــــــ رَبَّكُمُ الَّذِي خَلَقَكُمْ وَالَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لَتَأْتِيَنَّكُمْ",
    "وَالْمَلَائِكَةُ",
    "فَيَتَعَلَّمُونَ",
    "لِلْمُؤْمِنَاتِ"
   ],
   "a": 1,
   "why": "The ayah reads: هَلْ يَنْظُرُونَ إِلَّا أَنْ يَأْتِيَهُمُ اللَّهُ فِي ظُلَلٍ مِنَ الْغَمَامِ وَالْمَلَائِكَةُ وَقُضِيَ الْأَمْرُ ۚ وَإِلَى اللَّهِ تُرْجَعُ الْأُمُورُ",
   "src": "Quran 2:210",
   "itemId": "quran-2-210-complete",
   "section": "surah-2",
   "ar": "هَلْ يَنْظُرُونَ إِلَّا أَنْ يَأْتِيَهُمُ اللَّهُ فِي ظُلَلٍ مِنَ الْغَمَامِ ـــــــ وَقُضِيَ الْأَمْرُ ۚ وَإِلَى اللَّهِ تُرْجَعُ الْأُمُورُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْأَبْيَضُ",
    "الْفِرْدَوْسَ",
    "الرِّجَالَ",
    "إِسْرَائِيلَ"
   ],
   "a": 3,
   "why": "The ayah reads: سَلْ بَنِي إِسْرَائِيلَ كَمْ آتَيْنَاهُمْ مِنْ آيَةٍ بَيِّنَةٍ ۗ وَمَنْ يُبَدِّلْ نِعْمَةَ اللَّهِ مِنْ بَعْدِ مَا جَاءَتْهُ فَإِنَّ اللَّهَ شَدِيدُ الْعِقَابِ",
   "src": "Quran 2:211",
   "itemId": "quran-2-211-complete",
   "section": "surah-2",
   "ar": "سَلْ بَنِي ـــــــ كَمْ آتَيْنَاهُمْ مِنْ آيَةٍ بَيِّنَةٍ ۗ وَمَنْ يُبَدِّلْ نِعْمَةَ اللَّهِ مِنْ بَعْدِ مَا جَاءَتْهُ فَإِنَّ اللَّهَ شَدِيدُ الْعِقَابِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَيَسْخَرُونَ",
    "لِتُحْصِنَكُمْ",
    "الصَّلَوَاتِ",
    "وَتَصْفَحُوا"
   ],
   "a": 0,
   "why": "The ayah reads: زُيِّنَ لِلَّذِينَ كَفَرُوا الْحَيَاةُ الدُّنْيَا وَيَسْخَرُونَ مِنَ الَّذِينَ آمَنُوا ۘ وَالَّذِينَ اتَّقَوْا فَوْقَهُمْ يَوْمَ الْقِيَامَةِ ۗ وَاللَّهُ يَرْزُقُ مَنْ يَشَاءُ بِغَيْرِ حِسَابٍ",
   "src": "Quran 2:212",
   "itemId": "quran-2-212-complete",
   "section": "surah-2",
   "ar": "زُيِّنَ لِلَّذِينَ كَفَرُوا الْحَيَاةُ الدُّنْيَا ـــــــ مِنَ الَّذِينَ آمَنُوا ۘ وَالَّذِينَ اتَّقَوْا فَوْقَهُمْ يَوْمَ الْقِيَامَةِ ۗ وَاللَّهُ يَرْزُقُ مَنْ يَشَاءُ بِغَيْرِ حِسَابٍ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَقَوْمَهُمْ",
    "تَنْصُرُوهُ",
    "وَإِنَّهُمَا",
    "النَّبِيِّينَ"
   ],
   "a": 3,
   "why": "The ayah reads: كَانَ النَّاسُ أُمَّةً وَاحِدَةً فَبَعَثَ اللَّهُ النَّبِيِّينَ مُبَشِّرِينَ وَمُنْذِرِينَ وَأَنْزَلَ مَعَهُمُ الْكِتَابَ بِالْحَقِّ لِيَحْكُمَ بَيْنَ النَّاسِ فِيمَا اخْتَلَفُوا فِيهِ ۚ وَمَا اخْتَلَفَ فِيهِ إِلَّا الَّذِينَ أُوتُوهُ مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَاتُ بَغْيًا بَيْنَهُمْ ۖ فَهَدَى اللَّهُ الَّذِينَ آمَنُوا لِمَا اخْتَلَفُوا فِيهِ مِنَ الْحَقِّ بِإِذْنِهِ ۗ وَاللَّهُ يَهْدِي مَنْ يَشَاءُ إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ",
   "src": "Quran 2:213",
   "itemId": "quran-2-213-complete",
   "section": "surah-2",
   "ar": "كَانَ النَّاسُ أُمَّةً وَاحِدَةً فَبَعَثَ اللَّهُ ـــــــ مُبَشِّرِينَ وَمُنْذِرِينَ وَأَنْزَلَ مَعَهُمُ الْكِتَابَ بِالْحَقِّ لِيَحْكُمَ بَيْنَ النَّاسِ فِيمَا اخْتَلَفُوا فِيهِ ۚ وَمَا اخْتَلَفَ فِيهِ إِلَّا الَّذِينَ أُوتُوهُ مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَاتُ بَغْيًا بَيْنَهُمْ ۖ فَهَدَى اللَّهُ الَّذِينَ آمَنُوا لِمَا اخْتَلَفُوا فِيهِ مِنَ الْحَقِّ بِإِذْنِهِ ۗ وَاللَّهُ يَهْدِي مَنْ يَشَاءُ إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِالتَّقْوَىٰ",
    "لِيُظْهِرَهُ",
    "الْقَتْلَى",
    "الْبَأْسَاءُ"
   ],
   "a": 3,
   "why": "The ayah reads: أَمْ حَسِبْتُمْ أَنْ تَدْخُلُوا الْجَنَّةَ وَلَمَّا يَأْتِكُمْ مَثَلُ الَّذِينَ خَلَوْا مِنْ قَبْلِكُمْ ۖ مَسَّتْهُمُ الْبَأْسَاءُ وَالضَّرَّاءُ وَزُلْزِلُوا حَتَّىٰ يَقُولَ الرَّسُولُ وَالَّذِينَ آمَنُوا مَعَهُ مَتَىٰ نَصْرُ اللَّهِ ۗ أَلَا إِنَّ نَصْرَ اللَّهِ قَرِيبٌ",
   "src": "Quran 2:214",
   "itemId": "quran-2-214-complete",
   "section": "surah-2",
   "ar": "أَمْ حَسِبْتُمْ أَنْ تَدْخُلُوا الْجَنَّةَ وَلَمَّا يَأْتِكُمْ مَثَلُ الَّذِينَ خَلَوْا مِنْ قَبْلِكُمْ ۖ مَسَّتْهُمُ ـــــــ وَالضَّرَّاءُ وَزُلْزِلُوا حَتَّىٰ يَقُولَ الرَّسُولُ وَالَّذِينَ آمَنُوا مَعَهُ مَتَىٰ نَصْرُ اللَّهِ ۗ أَلَا إِنَّ نَصْرَ اللَّهِ قَرِيبٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-13"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَلِلْوَالِدَيْنِ",
    "تُبَاشِرُوهُنَّ",
    "أَتُحَاجُّونِّي",
    "وَالْعَاكِفِينَ"
   ],
   "a": 0,
   "why": "The ayah reads: يَسْأَلُونَكَ مَاذَا يُنْفِقُونَ ۖ قُلْ مَا أَنْفَقْتُمْ مِنْ خَيْرٍ فَلِلْوَالِدَيْنِ وَالْأَقْرَبِينَ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَابْنِ السَّبِيلِ ۗ وَمَا تَفْعَلُوا مِنْ خَيْرٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ",
   "src": "Quran 2:215",
   "itemId": "quran-2-215-complete",
   "section": "surah-2",
   "ar": "يَسْأَلُونَكَ مَاذَا يُنْفِقُونَ ۖ قُلْ مَا أَنْفَقْتُمْ مِنْ خَيْرٍ ـــــــ وَالْأَقْرَبِينَ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَابْنِ السَّبِيلِ ۗ وَمَا تَفْعَلُوا مِنْ خَيْرٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-13"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَخَذْنَا",
    "اعْمَلُوا",
    "الْقِتَالُ",
    "وَاهْجُرْنِي"
   ],
   "a": 2,
   "why": "The ayah reads: كُتِبَ عَلَيْكُمُ الْقِتَالُ وَهُوَ كُرْهٌ لَكُمْ ۖ وَعَسَىٰ أَنْ تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَكُمْ ۖ وَعَسَىٰ أَنْ تُحِبُّوا شَيْئًا وَهُوَ شَرٌّ لَكُمْ ۗ وَاللَّهُ يَعْلَمُ وَأَنْتُمْ لَا تَعْلَمُونَ",
   "src": "Quran 2:216",
   "itemId": "quran-2-216-complete",
   "section": "surah-2",
   "ar": "كُتِبَ عَلَيْكُمُ ـــــــ وَهُوَ كُرْهٌ لَكُمْ ۖ وَعَسَىٰ أَنْ تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَكُمْ ۖ وَعَسَىٰ أَنْ تُحِبُّوا شَيْئًا وَهُوَ شَرٌّ لَكُمْ ۗ وَاللَّهُ يَعْلَمُ وَأَنْتُمْ لَا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-13"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمُنَافِقُونَ",
    "تُقَاتِلُوهُمْ",
    "الْمُعَوِّقِينَ",
    "يُقَاتِلُونَكُمْ"
   ],
   "a": 3,
   "why": "The ayah reads: يَسْأَلُونَكَ عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ ۖ قُلْ قِتَالٌ فِيهِ كَبِيرٌ ۖ وَصَدٌّ عَنْ سَبِيلِ اللَّهِ وَكُفْرٌ بِهِ وَالْمَسْجِدِ الْحَرَامِ وَإِخْرَاجُ أَهْلِهِ مِنْهُ أَكْبَرُ عِنْدَ اللَّهِ ۚ وَالْفِتْنَةُ أَكْبَرُ مِنَ الْقَتْلِ ۗ وَلَا يَزَالُونَ يُقَاتِلُونَكُمْ حَتَّىٰ يَرُدُّوكُمْ عَنْ دِينِكُمْ إِنِ اسْتَطَاعُوا ۚ وَمَنْ يَرْتَدِدْ مِنْكُمْ عَنْ دِينِهِ فَيَمُتْ وَهُوَ كَافِرٌ فَأُولَٰئِكَ حَبِطَتْ أَعْمَالُهُمْ فِي الدُّنْيَا وَالْآخِرَةِ ۖ وَأُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "src": "Quran 2:217",
   "itemId": "quran-2-217-complete",
   "section": "surah-2",
   "ar": "يَسْأَلُونَكَ عَنِ الشَّهْرِ الْحَرَامِ قِتَالٍ فِيهِ ۖ قُلْ قِتَالٌ فِيهِ كَبِيرٌ ۖ وَصَدٌّ عَنْ سَبِيلِ اللَّهِ وَكُفْرٌ بِهِ وَالْمَسْجِدِ الْحَرَامِ وَإِخْرَاجُ أَهْلِهِ مِنْهُ أَكْبَرُ عِنْدَ اللَّهِ ۚ وَالْفِتْنَةُ أَكْبَرُ مِنَ الْقَتْلِ ۗ وَلَا يَزَالُونَ ـــــــ حَتَّىٰ يَرُدُّوكُمْ عَنْ دِينِكُمْ إِنِ اسْتَطَاعُوا ۚ وَمَنْ يَرْتَدِدْ مِنْكُمْ عَنْ دِينِهِ فَيَمُتْ وَهُوَ كَافِرٌ فَأُولَٰئِكَ حَبِطَتْ أَعْمَالُهُمْ فِي الدُّنْيَا وَالْآخِرَةِ ۖ وَأُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-13"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَظَلَّلْنَا",
    "الْأَبْصَارُ",
    "وَجَاهَدُوا",
    "لَأَتَّخِذَنَّ"
   ],
   "a": 2,
   "why": "The ayah reads: إِنَّ الَّذِينَ آمَنُوا وَالَّذِينَ هَاجَرُوا وَجَاهَدُوا فِي سَبِيلِ اللَّهِ أُولَٰئِكَ يَرْجُونَ رَحْمَتَ اللَّهِ ۚ وَاللَّهُ غَفُورٌ رَحِيمٌ",
   "src": "Quran 2:218",
   "itemId": "quran-2-218-complete",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ آمَنُوا وَالَّذِينَ هَاجَرُوا ـــــــ فِي سَبِيلِ اللَّهِ أُولَٰئِكَ يَرْجُونَ رَحْمَتَ اللَّهِ ۚ وَاللَّهُ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-13"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الشَّيَاطِينَ",
    "أَفَرَأَيْتُمُ",
    "وَيَسْأَلُونَكَ",
    "فَاسْتَشْهِدُوا"
   ],
   "a": 2,
   "why": "The ayah reads: ۞ يَسْأَلُونَكَ عَنِ الْخَمْرِ وَالْمَيْسِرِ ۖ قُلْ فِيهِمَا إِثْمٌ كَبِيرٌ وَمَنَافِعُ لِلنَّاسِ وَإِثْمُهُمَا أَكْبَرُ مِنْ نَفْعِهِمَا ۗ وَيَسْأَلُونَكَ مَاذَا يُنْفِقُونَ قُلِ الْعَفْوَ ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمُ الْآيَاتِ لَعَلَّكُمْ تَتَفَكَّرُونَ",
   "src": "Quran 2:219",
   "itemId": "quran-2-219-complete",
   "section": "surah-2",
   "ar": "۞ يَسْأَلُونَكَ عَنِ الْخَمْرِ وَالْمَيْسِرِ ۖ قُلْ فِيهِمَا إِثْمٌ كَبِيرٌ وَمَنَافِعُ لِلنَّاسِ وَإِثْمُهُمَا أَكْبَرُ مِنْ نَفْعِهِمَا ۗ ـــــــ مَاذَا يُنْفِقُونَ قُلِ الْعَفْوَ ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمُ الْآيَاتِ لَعَلَّكُمْ تَتَفَكَّرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-13"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَأَدْبَارَهُمْ",
    "وَالسَّمَاءَ",
    "وَتَدْعُونَنِي",
    "وَيُؤَخِّرَكُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: الَّذِي جَعَلَ لَكُمُ الْأَرْضَ فِرَاشًا وَالسَّمَاءَ بِنَاءً وَأَنْزَلَ مِنَ السَّمَاءِ مَاءً فَأَخْرَجَ بِهِ مِنَ الثَّمَرَاتِ رِزْقًا لَكُمْ ۖ فَلَا تَجْعَلُوا لِلَّهِ أَنْدَادًا وَأَنْتُمْ تَعْلَمُونَ",
   "src": "Quran 2:22",
   "itemId": "quran-2-22-complete",
   "section": "surah-2",
   "ar": "الَّذِي جَعَلَ لَكُمُ الْأَرْضَ فِرَاشًا ـــــــ بِنَاءً وَأَنْزَلَ مِنَ السَّمَاءِ مَاءً فَأَخْرَجَ بِهِ مِنَ الثَّمَرَاتِ رِزْقًا لَكُمْ ۖ فَلَا تَجْعَلُوا لِلَّهِ أَنْدَادًا وَأَنْتُمْ تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-13"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَيَسْأَلُونَكَ",
    "وَيَجْزِيَهُمْ",
    "أَوَآبَاؤُنَا",
    "فَعَاقَبْتُمْ"
   ],
   "a": 0,
   "why": "The ayah reads: فِي الدُّنْيَا وَالْآخِرَةِ ۗ وَيَسْأَلُونَكَ عَنِ الْيَتَامَىٰ ۖ قُلْ إِصْلَاحٌ لَهُمْ خَيْرٌ ۖ وَإِنْ تُخَالِطُوهُمْ فَإِخْوَانُكُمْ ۚ وَاللَّهُ يَعْلَمُ الْمُفْسِدَ مِنَ الْمُصْلِحِ ۚ وَلَوْ شَاءَ اللَّهُ لَأَعْنَتَكُمْ ۚ إِنَّ اللَّهَ عَزِيزٌ حَكِيمٌ",
   "src": "Quran 2:220",
   "itemId": "quran-2-220-complete",
   "section": "surah-2",
   "ar": "فِي الدُّنْيَا وَالْآخِرَةِ ۗ ـــــــ عَنِ الْيَتَامَىٰ ۖ قُلْ إِصْلَاحٌ لَهُمْ خَيْرٌ ۖ وَإِنْ تُخَالِطُوهُمْ فَإِخْوَانُكُمْ ۚ وَاللَّهُ يَعْلَمُ الْمُفْسِدَ مِنَ الْمُصْلِحِ ۚ وَلَوْ شَاءَ اللَّهُ لَأَعْنَتَكُمْ ۚ إِنَّ اللَّهَ عَزِيزٌ حَكِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-13"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَأَنْجَيْنَاهُمْ",
    "يَعْتَزِلُوكُمْ",
    "أَبْنَائِكُمُ",
    "الْمُشْرِكَاتِ"
   ],
   "a": 3,
   "why": "The ayah reads: وَلَا تَنْكِحُوا الْمُشْرِكَاتِ حَتَّىٰ يُؤْمِنَّ ۚ وَلَأَمَةٌ مُؤْمِنَةٌ خَيْرٌ مِنْ مُشْرِكَةٍ وَلَوْ أَعْجَبَتْكُمْ ۗ وَلَا تُنْكِحُوا الْمُشْرِكِينَ حَتَّىٰ يُؤْمِنُوا ۚ وَلَعَبْدٌ مُؤْمِنٌ خَيْرٌ مِنْ مُشْرِكٍ وَلَوْ أَعْجَبَكُمْ ۗ أُولَٰئِكَ يَدْعُونَ إِلَى النَّارِ ۖ وَاللَّهُ يَدْعُو إِلَى الْجَنَّةِ وَالْمَغْفِرَةِ بِإِذْنِهِ ۖ وَيُبَيِّنُ آيَاتِهِ لِلنَّاسِ لَعَلَّهُمْ يَتَذَكَّرُونَ",
   "src": "Quran 2:221",
   "itemId": "quran-2-221-complete",
   "section": "surah-2",
   "ar": "وَلَا تَنْكِحُوا ـــــــ حَتَّىٰ يُؤْمِنَّ ۚ وَلَأَمَةٌ مُؤْمِنَةٌ خَيْرٌ مِنْ مُشْرِكَةٍ وَلَوْ أَعْجَبَتْكُمْ ۗ وَلَا تُنْكِحُوا الْمُشْرِكِينَ حَتَّىٰ يُؤْمِنُوا ۚ وَلَعَبْدٌ مُؤْمِنٌ خَيْرٌ مِنْ مُشْرِكٍ وَلَوْ أَعْجَبَكُمْ ۗ أُولَٰئِكَ يَدْعُونَ إِلَى النَّارِ ۖ وَاللَّهُ يَدْعُو إِلَى الْجَنَّةِ وَالْمَغْفِرَةِ بِإِذْنِهِ ۖ وَيُبَيِّنُ آيَاتِهِ لِلنَّاسِ لَعَلَّهُمْ يَتَذَكَّرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-13"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمُتَطَهِّرِينَ",
    "وَيَتَمَتَّعُوا",
    "لِإِخْوَانِهِمُ",
    "الْوَالِدَانِ"
   ],
   "a": 0,
   "why": "The ayah reads: وَيَسْأَلُونَكَ عَنِ الْمَحِيضِ ۖ قُلْ هُوَ أَذًى فَاعْتَزِلُوا النِّسَاءَ فِي الْمَحِيضِ ۖ وَلَا تَقْرَبُوهُنَّ حَتَّىٰ يَطْهُرْنَ ۖ فَإِذَا تَطَهَّرْنَ فَأْتُوهُنَّ مِنْ حَيْثُ أَمَرَكُمُ اللَّهُ ۚ إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ",
   "src": "Quran 2:222",
   "itemId": "quran-2-222-complete",
   "section": "surah-2",
   "ar": "وَيَسْأَلُونَكَ عَنِ الْمَحِيضِ ۖ قُلْ هُوَ أَذًى فَاعْتَزِلُوا النِّسَاءَ فِي الْمَحِيضِ ۖ وَلَا تَقْرَبُوهُنَّ حَتَّىٰ يَطْهُرْنَ ۖ فَإِذَا تَطَهَّرْنَ فَأْتُوهُنَّ مِنْ حَيْثُ أَمَرَكُمُ اللَّهُ ۚ إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-13"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمَعْمُورِ",
    "امْرَأَتَيْنِ",
    "الْمُؤْمِنِينَ",
    "فَاعْلَمُوا"
   ],
   "a": 2,
   "why": "The ayah reads: نِسَاؤُكُمْ حَرْثٌ لَكُمْ فَأْتُوا حَرْثَكُمْ أَنَّىٰ شِئْتُمْ ۖ وَقَدِّمُوا لِأَنْفُسِكُمْ ۚ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّكُمْ مُلَاقُوهُ ۗ وَبَشِّرِ الْمُؤْمِنِينَ",
   "src": "Quran 2:223",
   "itemId": "quran-2-223-complete",
   "section": "surah-2",
   "ar": "نِسَاؤُكُمْ حَرْثٌ لَكُمْ فَأْتُوا حَرْثَكُمْ أَنَّىٰ شِئْتُمْ ۖ وَقَدِّمُوا لِأَنْفُسِكُمْ ۚ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّكُمْ مُلَاقُوهُ ۗ وَبَشِّرِ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-14"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لِأَيْمَانِكُمْ",
    "تُبَاشِرُوهُنَّ",
    "يَسْتَجِيبُوا",
    "بِتَأْوِيلِهِ"
   ],
   "a": 0,
   "why": "The ayah reads: وَلَا تَجْعَلُوا اللَّهَ عُرْضَةً لِأَيْمَانِكُمْ أَنْ تَبَرُّوا وَتَتَّقُوا وَتُصْلِحُوا بَيْنَ النَّاسِ ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ",
   "src": "Quran 2:224",
   "itemId": "quran-2-224-complete",
   "section": "surah-2",
   "ar": "وَلَا تَجْعَلُوا اللَّهَ عُرْضَةً ـــــــ أَنْ تَبَرُّوا وَتَتَّقُوا وَتُصْلِحُوا بَيْنَ النَّاسِ ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-14"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَاعْبُدُوهُ",
    "أَيْمَانِكُمْ",
    "يُبَايِعْنَكَ",
    "فَأَجَاءَهَا"
   ],
   "a": 1,
   "why": "The ayah reads: لَا يُؤَاخِذُكُمُ اللَّهُ بِاللَّغْوِ فِي أَيْمَانِكُمْ وَلَٰكِنْ يُؤَاخِذُكُمْ بِمَا كَسَبَتْ قُلُوبُكُمْ ۗ وَاللَّهُ غَفُورٌ حَلِيمٌ",
   "src": "Quran 2:225",
   "itemId": "quran-2-225-complete",
   "section": "surah-2",
   "ar": "لَا يُؤَاخِذُكُمُ اللَّهُ بِاللَّغْوِ فِي ـــــــ وَلَٰكِنْ يُؤَاخِذُكُمْ بِمَا كَسَبَتْ قُلُوبُكُمْ ۗ وَاللَّهُ غَفُورٌ حَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-14"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَيُشْرِكُونَ",
    "نِسَائِهِمْ",
    "التَّوْرَاةِ",
    "الِاسْمُ"
   ],
   "a": 1,
   "why": "The ayah reads: لِلَّذِينَ يُؤْلُونَ مِنْ نِسَائِهِمْ تَرَبُّصُ أَرْبَعَةِ أَشْهُرٍ ۖ فَإِنْ فَاءُوا فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "src": "Quran 2:226",
   "itemId": "quran-2-226-complete",
   "section": "surah-2",
   "ar": "لِلَّذِينَ يُؤْلُونَ مِنْ ـــــــ تَرَبُّصُ أَرْبَعَةِ أَشْهُرٍ ۖ فَإِنْ فَاءُوا فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-14"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمُسْتَأْخِرِينَ",
    "وَالْمُطَلَّقَاتُ",
    "يَعْرِفُونَهُمْ",
    "وَالذَّاكِرَاتِ"
   ],
   "a": 1,
   "why": "The ayah reads: وَالْمُطَلَّقَاتُ يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ ثَلَاثَةَ قُرُوءٍ ۚ وَلَا يَحِلُّ لَهُنَّ أَنْ يَكْتُمْنَ مَا خَلَقَ اللَّهُ فِي أَرْحَامِهِنَّ إِنْ كُنَّ يُؤْمِنَّ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۚ وَبُعُولَتُهُنَّ أَحَقُّ بِرَدِّهِنَّ فِي ذَٰلِكَ إِنْ أَرَادُوا إِصْلَاحًا ۚ وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ ۚ وَلِلرِّجَالِ عَلَيْهِنَّ دَرَجَةٌ ۗ وَاللَّهُ عَزِيزٌ حَكِيمٌ",
   "src": "Quran 2:228",
   "itemId": "quran-2-228-complete",
   "section": "surah-2",
   "ar": "ـــــــ يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ ثَلَاثَةَ قُرُوءٍ ۚ وَلَا يَحِلُّ لَهُنَّ أَنْ يَكْتُمْنَ مَا خَلَقَ اللَّهُ فِي أَرْحَامِهِنَّ إِنْ كُنَّ يُؤْمِنَّ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۚ وَبُعُولَتُهُنَّ أَحَقُّ بِرَدِّهِنَّ فِي ذَٰلِكَ إِنْ أَرَادُوا إِصْلَاحًا ۚ وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ ۚ وَلِلرِّجَالِ عَلَيْهِنَّ دَرَجَةٌ ۗ وَاللَّهُ عَزِيزٌ حَكِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-14"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَتَرْحَمْنِي",
    "وَأَمْدَدْنَاهُمْ",
    "آتَيْتُمُوهُنَّ",
    "الْحُجُرَاتِ"
   ],
   "a": 2,
   "why": "The ayah reads: الطَّلَاقُ مَرَّتَانِ ۖ فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ ۗ وَلَا يَحِلُّ لَكُمْ أَنْ تَأْخُذُوا مِمَّا آتَيْتُمُوهُنَّ شَيْئًا إِلَّا أَنْ يَخَافَا أَلَّا يُقِيمَا حُدُودَ اللَّهِ ۖ فَإِنْ خِفْتُمْ أَلَّا يُقِيمَا حُدُودَ اللَّهِ فَلَا جُنَاحَ عَلَيْهِمَا فِيمَا افْتَدَتْ بِهِ ۗ تِلْكَ حُدُودُ اللَّهِ فَلَا تَعْتَدُوهَا ۚ وَمَنْ يَتَعَدَّ حُدُودَ اللَّهِ فَأُولَٰئِكَ هُمُ الظَّالِمُونَ",
   "src": "Quran 2:229",
   "itemId": "quran-2-229-complete",
   "section": "surah-2",
   "ar": "الطَّلَاقُ مَرَّتَانِ ۖ فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ ۗ وَلَا يَحِلُّ لَكُمْ أَنْ تَأْخُذُوا مِمَّا ـــــــ شَيْئًا إِلَّا أَنْ يَخَافَا أَلَّا يُقِيمَا حُدُودَ اللَّهِ ۖ فَإِنْ خِفْتُمْ أَلَّا يُقِيمَا حُدُودَ اللَّهِ فَلَا جُنَاحَ عَلَيْهِمَا فِيمَا افْتَدَتْ بِهِ ۗ تِلْكَ حُدُودُ اللَّهِ فَلَا تَعْتَدُوهَا ۚ وَمَنْ يَتَعَدَّ حُدُودَ اللَّهِ فَأُولَٰئِكَ هُمُ الظَّالِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-14"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "مُسْتَخْلَفِينَ",
    "شُهَدَاءَكُمْ",
    "مُفْتَرُونَ",
    "يَنَالُوا"
   ],
   "a": 1,
   "why": "The ayah reads: وَإِنْ كُنْتُمْ فِي رَيْبٍ مِمَّا نَزَّلْنَا عَلَىٰ عَبْدِنَا فَأْتُوا بِسُورَةٍ مِنْ مِثْلِهِ وَادْعُوا شُهَدَاءَكُمْ مِنْ دُونِ اللَّهِ إِنْ كُنْتُمْ صَادِقِينَ",
   "src": "Quran 2:23",
   "itemId": "quran-2-23-complete",
   "section": "surah-2",
   "ar": "وَإِنْ كُنْتُمْ فِي رَيْبٍ مِمَّا نَزَّلْنَا عَلَىٰ عَبْدِنَا فَأْتُوا بِسُورَةٍ مِنْ مِثْلِهِ وَادْعُوا ـــــــ مِنْ دُونِ اللَّهِ إِنْ كُنْتُمْ صَادِقِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-14"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَأَهْلُهَا",
    "وَهَدَيْنَاهُ",
    "يَتَرَاجَعَا",
    "الْخِيَامِ"
   ],
   "a": 2,
   "why": "The ayah reads: فَإِنْ طَلَّقَهَا فَلَا تَحِلُّ لَهُ مِنْ بَعْدُ حَتَّىٰ تَنْكِحَ زَوْجًا غَيْرَهُ ۗ فَإِنْ طَلَّقَهَا فَلَا جُنَاحَ عَلَيْهِمَا أَنْ يَتَرَاجَعَا إِنْ ظَنَّا أَنْ يُقِيمَا حُدُودَ اللَّهِ ۗ وَتِلْكَ حُدُودُ اللَّهِ يُبَيِّنُهَا لِقَوْمٍ يَعْلَمُونَ",
   "src": "Quran 2:230",
   "itemId": "quran-2-230-complete",
   "section": "surah-2",
   "ar": "فَإِنْ طَلَّقَهَا فَلَا تَحِلُّ لَهُ مِنْ بَعْدُ حَتَّىٰ تَنْكِحَ زَوْجًا غَيْرَهُ ۗ فَإِنْ طَلَّقَهَا فَلَا جُنَاحَ عَلَيْهِمَا أَنْ ـــــــ إِنْ ظَنَّا أَنْ يُقِيمَا حُدُودَ اللَّهِ ۗ وَتِلْكَ حُدُودُ اللَّهِ يُبَيِّنُهَا لِقَوْمٍ يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-14"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَاعْمَلُوا",
    "فَأَصْلِحُوا",
    "وَالْمَغْرِبُ",
    "فَأَمْسِكُوهُنَّ"
   ],
   "a": 3,
   "why": "The ayah reads: وَإِذَا طَلَّقْتُمُ النِّسَاءَ فَبَلَغْنَ أَجَلَهُنَّ فَأَمْسِكُوهُنَّ بِمَعْرُوفٍ أَوْ سَرِّحُوهُنَّ بِمَعْرُوفٍ ۚ وَلَا تُمْسِكُوهُنَّ ضِرَارًا لِتَعْتَدُوا ۚ وَمَنْ يَفْعَلْ ذَٰلِكَ فَقَدْ ظَلَمَ نَفْسَهُ ۚ وَلَا تَتَّخِذُوا آيَاتِ اللَّهِ هُزُوًا ۚ وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ وَمَا أَنْزَلَ عَلَيْكُمْ مِنَ الْكِتَابِ وَالْحِكْمَةِ يَعِظُكُمْ بِهِ ۚ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ بِكُلِّ شَيْءٍ عَلِيمٌ",
   "src": "Quran 2:231",
   "itemId": "quran-2-231-complete",
   "section": "surah-2",
   "ar": "وَإِذَا طَلَّقْتُمُ النِّسَاءَ فَبَلَغْنَ أَجَلَهُنَّ ـــــــ بِمَعْرُوفٍ أَوْ سَرِّحُوهُنَّ بِمَعْرُوفٍ ۚ وَلَا تُمْسِكُوهُنَّ ضِرَارًا لِتَعْتَدُوا ۚ وَمَنْ يَفْعَلْ ذَٰلِكَ فَقَدْ ظَلَمَ نَفْسَهُ ۚ وَلَا تَتَّخِذُوا آيَاتِ اللَّهِ هُزُوًا ۚ وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ وَمَا أَنْزَلَ عَلَيْكُمْ مِنَ الْكِتَابِ وَالْحِكْمَةِ يَعِظُكُمْ بِهِ ۚ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ بِكُلِّ شَيْءٍ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-14"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أُمَّهَاتُهُمْ",
    "وَبِالْيَوْمِ",
    "بِالْمَعْرُوفِ",
    "فَاطَّهَّرُوا"
   ],
   "a": 2,
   "why": "The ayah reads: وَإِذَا طَلَّقْتُمُ النِّسَاءَ فَبَلَغْنَ أَجَلَهُنَّ فَلَا تَعْضُلُوهُنَّ أَنْ يَنْكِحْنَ أَزْوَاجَهُنَّ إِذَا تَرَاضَوْا بَيْنَهُمْ بِالْمَعْرُوفِ ۗ ذَٰلِكَ يُوعَظُ بِهِ مَنْ كَانَ مِنْكُمْ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۗ ذَٰلِكُمْ أَزْكَىٰ لَكُمْ وَأَطْهَرُ ۗ وَاللَّهُ يَعْلَمُ وَأَنْتُمْ لَا تَعْلَمُونَ",
   "src": "Quran 2:232",
   "itemId": "quran-2-232-complete",
   "section": "surah-2",
   "ar": "وَإِذَا طَلَّقْتُمُ النِّسَاءَ فَبَلَغْنَ أَجَلَهُنَّ فَلَا تَعْضُلُوهُنَّ أَنْ يَنْكِحْنَ أَزْوَاجَهُنَّ إِذَا تَرَاضَوْا بَيْنَهُمْ ـــــــ ۗ ذَٰلِكَ يُوعَظُ بِهِ مَنْ كَانَ مِنْكُمْ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۗ ذَٰلِكُمْ أَزْكَىٰ لَكُمْ وَأَطْهَرُ ۗ وَاللَّهُ يَعْلَمُ وَأَنْتُمْ لَا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-14"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمُفْلِحِينَ",
    "وَالْوَالِدَاتُ",
    "وَأَمْوَالِهِمْ",
    "بِأَفْوَاهِهِمْ"
   ],
   "a": 1,
   "why": "The ayah reads: ۞ وَالْوَالِدَاتُ يُرْضِعْنَ أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ ۖ لِمَنْ أَرَادَ أَنْ يُتِمَّ الرَّضَاعَةَ ۚ وَعَلَى الْمَوْلُودِ لَهُ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ ۚ لَا تُكَلَّفُ نَفْسٌ إِلَّا وُسْعَهَا ۚ لَا تُضَارَّ وَالِدَةٌ بِوَلَدِهَا وَلَا مَوْلُودٌ لَهُ بِوَلَدِهِ ۚ وَعَلَى الْوَارِثِ مِثْلُ ذَٰلِكَ ۗ فَإِنْ أَرَادَا فِصَالًا عَنْ تَرَاضٍ مِنْهُمَا وَتَشَاوُرٍ فَلَا جُنَاحَ عَلَيْهِمَا ۗ وَإِنْ أَرَدْتُمْ أَنْ تَسْتَرْضِعُوا أَوْلَادَكُمْ فَلَا جُنَاحَ عَلَيْكُمْ إِذَا سَلَّمْتُمْ مَا آتَيْتُمْ بِالْمَعْرُوفِ ۗ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "src": "Quran 2:233",
   "itemId": "quran-2-233-complete",
   "section": "surah-2",
   "ar": "۞ ـــــــ يُرْضِعْنَ أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ ۖ لِمَنْ أَرَادَ أَنْ يُتِمَّ الرَّضَاعَةَ ۚ وَعَلَى الْمَوْلُودِ لَهُ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ ۚ لَا تُكَلَّفُ نَفْسٌ إِلَّا وُسْعَهَا ۚ لَا تُضَارَّ وَالِدَةٌ بِوَلَدِهَا وَلَا مَوْلُودٌ لَهُ بِوَلَدِهِ ۚ وَعَلَى الْوَارِثِ مِثْلُ ذَٰلِكَ ۗ فَإِنْ أَرَادَا فِصَالًا عَنْ تَرَاضٍ مِنْهُمَا وَتَشَاوُرٍ فَلَا جُنَاحَ عَلَيْهِمَا ۗ وَإِنْ أَرَدْتُمْ أَنْ تَسْتَرْضِعُوا أَوْلَادَكُمْ فَلَا جُنَاحَ عَلَيْكُمْ إِذَا سَلَّمْتُمْ مَا آتَيْتُمْ بِالْمَعْرُوفِ ۗ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-15"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "اسْتَكَانُوا",
    "بِالْمَعْرُوفِ",
    "أَتَقُولُونَ",
    "يَمُدُّونَهُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: وَالَّذِينَ يُتَوَفَّوْنَ مِنْكُمْ وَيَذَرُونَ أَزْوَاجًا يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ أَرْبَعَةَ أَشْهُرٍ وَعَشْرًا ۖ فَإِذَا بَلَغْنَ أَجَلَهُنَّ فَلَا جُنَاحَ عَلَيْكُمْ فِيمَا فَعَلْنَ فِي أَنْفُسِهِنَّ بِالْمَعْرُوفِ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ",
   "src": "Quran 2:234",
   "itemId": "quran-2-234-complete",
   "section": "surah-2",
   "ar": "وَالَّذِينَ يُتَوَفَّوْنَ مِنْكُمْ وَيَذَرُونَ أَزْوَاجًا يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ أَرْبَعَةَ أَشْهُرٍ وَعَشْرًا ۖ فَإِذَا بَلَغْنَ أَجَلَهُنَّ فَلَا جُنَاحَ عَلَيْكُمْ فِيمَا فَعَلْنَ فِي أَنْفُسِهِنَّ ـــــــ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-15"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالضَّفَادِعَ",
    "وَهَدَيْنَاهُمْ",
    "سَتَذْكُرُونَهُنَّ",
    "آذَيْتُمُونَا"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَا جُنَاحَ عَلَيْكُمْ فِيمَا عَرَّضْتُمْ بِهِ مِنْ خِطْبَةِ النِّسَاءِ أَوْ أَكْنَنْتُمْ فِي أَنْفُسِكُمْ ۚ عَلِمَ اللَّهُ أَنَّكُمْ سَتَذْكُرُونَهُنَّ وَلَٰكِنْ لَا تُوَاعِدُوهُنَّ سِرًّا إِلَّا أَنْ تَقُولُوا قَوْلًا مَعْرُوفًا ۚ وَلَا تَعْزِمُوا عُقْدَةَ النِّكَاحِ حَتَّىٰ يَبْلُغَ الْكِتَابُ أَجَلَهُ ۚ وَاعْلَمُوا أَنَّ اللَّهَ يَعْلَمُ مَا فِي أَنْفُسِكُمْ فَاحْذَرُوهُ ۚ وَاعْلَمُوا أَنَّ اللَّهَ غَفُورٌ حَلِيمٌ",
   "src": "Quran 2:235",
   "itemId": "quran-2-235-complete",
   "section": "surah-2",
   "ar": "وَلَا جُنَاحَ عَلَيْكُمْ فِيمَا عَرَّضْتُمْ بِهِ مِنْ خِطْبَةِ النِّسَاءِ أَوْ أَكْنَنْتُمْ فِي أَنْفُسِكُمْ ۚ عَلِمَ اللَّهُ أَنَّكُمْ ـــــــ وَلَٰكِنْ لَا تُوَاعِدُوهُنَّ سِرًّا إِلَّا أَنْ تَقُولُوا قَوْلًا مَعْرُوفًا ۚ وَلَا تَعْزِمُوا عُقْدَةَ النِّكَاحِ حَتَّىٰ يَبْلُغَ الْكِتَابُ أَجَلَهُ ۚ وَاعْلَمُوا أَنَّ اللَّهَ يَعْلَمُ مَا فِي أَنْفُسِكُمْ فَاحْذَرُوهُ ۚ وَاعْلَمُوا أَنَّ اللَّهَ غَفُورٌ حَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-15"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لِيُوَفِّيَهُمْ",
    "وَأَمْوَالِهِمْ",
    "بِالْمَعْرُوفِ",
    "وَبِالْأَسْحَارِ"
   ],
   "a": 2,
   "why": "The ayah reads: لَا جُنَاحَ عَلَيْكُمْ إِنْ طَلَّقْتُمُ النِّسَاءَ مَا لَمْ تَمَسُّوهُنَّ أَوْ تَفْرِضُوا لَهُنَّ فَرِيضَةً ۚ وَمَتِّعُوهُنَّ عَلَى الْمُوسِعِ قَدَرُهُ وَعَلَى الْمُقْتِرِ قَدَرُهُ مَتَاعًا بِالْمَعْرُوفِ ۖ حَقًّا عَلَى الْمُحْسِنِينَ",
   "src": "Quran 2:236",
   "itemId": "quran-2-236-complete",
   "section": "surah-2",
   "ar": "لَا جُنَاحَ عَلَيْكُمْ إِنْ طَلَّقْتُمُ النِّسَاءَ مَا لَمْ تَمَسُّوهُنَّ أَوْ تَفْرِضُوا لَهُنَّ فَرِيضَةً ۚ وَمَتِّعُوهُنَّ عَلَى الْمُوسِعِ قَدَرُهُ وَعَلَى الْمُقْتِرِ قَدَرُهُ مَتَاعًا ـــــــ ۖ حَقًّا عَلَى الْمُحْسِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-15"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْعَامِلِينَ",
    "وَنَجْعَلَهُمْ",
    "طَلَّقْتُمُوهُنَّ",
    "الطَّرِيقَةِ"
   ],
   "a": 2,
   "why": "The ayah reads: وَإِنْ طَلَّقْتُمُوهُنَّ مِنْ قَبْلِ أَنْ تَمَسُّوهُنَّ وَقَدْ فَرَضْتُمْ لَهُنَّ فَرِيضَةً فَنِصْفُ مَا فَرَضْتُمْ إِلَّا أَنْ يَعْفُونَ أَوْ يَعْفُوَ الَّذِي بِيَدِهِ عُقْدَةُ النِّكَاحِ ۚ وَأَنْ تَعْفُوا أَقْرَبُ لِلتَّقْوَىٰ ۚ وَلَا تَنْسَوُا الْفَضْلَ بَيْنَكُمْ ۚ إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "src": "Quran 2:237",
   "itemId": "quran-2-237-complete",
   "section": "surah-2",
   "ar": "وَإِنْ ـــــــ مِنْ قَبْلِ أَنْ تَمَسُّوهُنَّ وَقَدْ فَرَضْتُمْ لَهُنَّ فَرِيضَةً فَنِصْفُ مَا فَرَضْتُمْ إِلَّا أَنْ يَعْفُونَ أَوْ يَعْفُوَ الَّذِي بِيَدِهِ عُقْدَةُ النِّكَاحِ ۚ وَأَنْ تَعْفُوا أَقْرَبُ لِلتَّقْوَىٰ ۚ وَلَا تَنْسَوُا الْفَضْلَ بَيْنَكُمْ ۚ إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-15"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَنْتَصِرُونَ",
    "فَاذْكُرُوا",
    "الْإِيمَانَ",
    "الْأَصْفَادِ"
   ],
   "a": 1,
   "why": "The ayah reads: فَإِنْ خِفْتُمْ فَرِجَالًا أَوْ رُكْبَانًا ۖ فَإِذَا أَمِنْتُمْ فَاذْكُرُوا اللَّهَ كَمَا عَلَّمَكُمْ مَا لَمْ تَكُونُوا تَعْلَمُونَ",
   "src": "Quran 2:239",
   "itemId": "quran-2-239-complete",
   "section": "surah-2",
   "ar": "فَإِنْ خِفْتُمْ فَرِجَالًا أَوْ رُكْبَانًا ۖ فَإِذَا أَمِنْتُمْ ـــــــ اللَّهَ كَمَا عَلَّمَكُمْ مَا لَمْ تَكُونُوا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-15"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْحِجَارَةُ",
    "الْأَقْرَبِينَ",
    "سَنُدْخِلُهُمْ",
    "فَأَسْكَنَّاهُ"
   ],
   "a": 0,
   "why": "The ayah reads: فَإِنْ لَمْ تَفْعَلُوا وَلَنْ تَفْعَلُوا فَاتَّقُوا النَّارَ الَّتِي وَقُودُهَا النَّاسُ وَالْحِجَارَةُ ۖ أُعِدَّتْ لِلْكَافِرِينَ",
   "src": "Quran 2:24",
   "itemId": "quran-2-24-complete",
   "section": "surah-2",
   "ar": "فَإِنْ لَمْ تَفْعَلُوا وَلَنْ تَفْعَلُوا فَاتَّقُوا النَّارَ الَّتِي وَقُودُهَا النَّاسُ ـــــــ ۖ أُعِدَّتْ لِلْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-15"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَزَيَّنَّاهَا",
    "لِأَزْوَاجِهِمْ",
    "السَّائِحُونَ",
    "وَبِكُفْرِهِمْ"
   ],
   "a": 1,
   "why": "The ayah reads: وَالَّذِينَ يُتَوَفَّوْنَ مِنْكُمْ وَيَذَرُونَ أَزْوَاجًا وَصِيَّةً لِأَزْوَاجِهِمْ مَتَاعًا إِلَى الْحَوْلِ غَيْرَ إِخْرَاجٍ ۚ فَإِنْ خَرَجْنَ فَلَا جُنَاحَ عَلَيْكُمْ فِي مَا فَعَلْنَ فِي أَنْفُسِهِنَّ مِنْ مَعْرُوفٍ ۗ وَاللَّهُ عَزِيزٌ حَكِيمٌ",
   "src": "Quran 2:240",
   "itemId": "quran-2-240-complete",
   "section": "surah-2",
   "ar": "وَالَّذِينَ يُتَوَفَّوْنَ مِنْكُمْ وَيَذَرُونَ أَزْوَاجًا وَصِيَّةً ـــــــ مَتَاعًا إِلَى الْحَوْلِ غَيْرَ إِخْرَاجٍ ۚ فَإِنْ خَرَجْنَ فَلَا جُنَاحَ عَلَيْكُمْ فِي مَا فَعَلْنَ فِي أَنْفُسِهِنَّ مِنْ مَعْرُوفٍ ۗ وَاللَّهُ عَزِيزٌ حَكِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-15"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "۞ وَإِنْ كُنْتُمْ عَلَىٰ سَفَرٍ وَلَمْ تَجِدُوا كَاتِبًا فَرِهَانٌ مَقْبُوضَةٌ ۖ فَإِنْ أَمِنَ بَعْضُكُمْ بَعْضًا فَلْيُؤَدِّ الَّذِي اؤْتُمِنَ أَمَانَتَهُ وَلْيَتَّقِ اللَّهَ رَبَّهُ ۗ وَلَا تَكْتُمُوا الشَّهَادَةَ ۚ وَمَنْ يَكْتُمْهَا فَإِنَّهُ آثِمٌ قَلْبُهُ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ عَلِيمٌ",
    "كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمْ آيَاتِهِ لَعَلَّكُمْ تَعْقِلُونَ",
    "فِي قُلُوبِهِمْ مَرَضٌ فَزَادَهُمُ اللَّهُ مَرَضًا ۖ وَلَهُمْ عَذَابٌ أَلِيمٌ بِمَا كَانُوا يَكْذِبُونَ",
    "فَإِنْ زَلَلْتُمْ مِنْ بَعْدِ مَا جَاءَتْكُمُ الْبَيِّنَاتُ فَاعْلَمُوا أَنَّ اللَّهَ عَزِيزٌ حَكِيمٌ"
   ],
   "a": 1,
   "why": "It is ayah 242 of the surah.",
   "src": "Quran 2:242",
   "itemId": "quran-2-241-next",
   "section": "surah-2",
   "ar": "وَلِلْمُطَلَّقَاتِ مَتَاعٌ بِالْمَعْرُوفِ ۖ حَقًّا عَلَى الْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-15"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَجَاءَتْهُمْ",
    "أَرْبَعَةَ",
    "دِيَارِهِمْ",
    "لَعَادُوا"
   ],
   "a": 2,
   "why": "The ayah reads: ۞ أَلَمْ تَرَ إِلَى الَّذِينَ خَرَجُوا مِنْ دِيَارِهِمْ وَهُمْ أُلُوفٌ حَذَرَ الْمَوْتِ فَقَالَ لَهُمُ اللَّهُ مُوتُوا ثُمَّ أَحْيَاهُمْ ۚ إِنَّ اللَّهَ لَذُو فَضْلٍ عَلَى النَّاسِ وَلَٰكِنَّ أَكْثَرَ النَّاسِ لَا يَشْكُرُونَ",
   "src": "Quran 2:243",
   "itemId": "quran-2-243-complete",
   "section": "surah-2",
   "ar": "۞ أَلَمْ تَرَ إِلَى الَّذِينَ خَرَجُوا مِنْ ـــــــ وَهُمْ أُلُوفٌ حَذَرَ الْمَوْتِ فَقَالَ لَهُمُ اللَّهُ مُوتُوا ثُمَّ أَحْيَاهُمْ ۚ إِنَّ اللَّهَ لَذُو فَضْلٍ عَلَى النَّاسِ وَلَٰكِنَّ أَكْثَرَ النَّاسِ لَا يَشْكُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-15"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمُسْلِمُونَ",
    "فَيُضَاعِفَهُ",
    "أَكَفَرْتُمْ",
    "تُغْمِضُوا"
   ],
   "a": 1,
   "why": "The ayah reads: مَنْ ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً ۚ وَاللَّهُ يَقْبِضُ وَيَبْسُطُ وَإِلَيْهِ تُرْجَعُونَ",
   "src": "Quran 2:245",
   "itemId": "quran-2-245-complete",
   "section": "surah-2",
   "ar": "مَنْ ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا ـــــــ لَهُ أَضْعَافًا كَثِيرَةً ۚ وَاللَّهُ يَقْبِضُ وَيَبْسُطُ وَإِلَيْهِ تُرْجَعُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-16"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَانْكِحُوهُنَّ",
    "بِالظَّالِمِينَ",
    "وَلَنُسْكِنَنَّكُمُ",
    "وَالْقَاسِيَةِ"
   ],
   "a": 1,
   "why": "The ayah reads: أَلَمْ تَرَ إِلَى الْمَلَإِ مِنْ بَنِي إِسْرَائِيلَ مِنْ بَعْدِ مُوسَىٰ إِذْ قَالُوا لِنَبِيٍّ لَهُمُ ابْعَثْ لَنَا مَلِكًا نُقَاتِلْ فِي سَبِيلِ اللَّهِ ۖ قَالَ هَلْ عَسَيْتُمْ إِنْ كُتِبَ عَلَيْكُمُ الْقِتَالُ أَلَّا تُقَاتِلُوا ۖ قَالُوا وَمَا لَنَا أَلَّا نُقَاتِلَ فِي سَبِيلِ اللَّهِ وَقَدْ أُخْرِجْنَا مِنْ دِيَارِنَا وَأَبْنَائِنَا ۖ فَلَمَّا كُتِبَ عَلَيْهِمُ الْقِتَالُ تَوَلَّوْا إِلَّا قَلِيلًا مِنْهُمْ ۗ وَاللَّهُ عَلِيمٌ بِالظَّالِمِينَ",
   "src": "Quran 2:246",
   "itemId": "quran-2-246-complete",
   "section": "surah-2",
   "ar": "أَلَمْ تَرَ إِلَى الْمَلَإِ مِنْ بَنِي إِسْرَائِيلَ مِنْ بَعْدِ مُوسَىٰ إِذْ قَالُوا لِنَبِيٍّ لَهُمُ ابْعَثْ لَنَا مَلِكًا نُقَاتِلْ فِي سَبِيلِ اللَّهِ ۖ قَالَ هَلْ عَسَيْتُمْ إِنْ كُتِبَ عَلَيْكُمُ الْقِتَالُ أَلَّا تُقَاتِلُوا ۖ قَالُوا وَمَا لَنَا أَلَّا نُقَاتِلَ فِي سَبِيلِ اللَّهِ وَقَدْ أُخْرِجْنَا مِنْ دِيَارِنَا وَأَبْنَائِنَا ۖ فَلَمَّا كُتِبَ عَلَيْهِمُ الْقِتَالُ تَوَلَّوْا إِلَّا قَلِيلًا مِنْهُمْ ۗ وَاللَّهُ عَلِيمٌ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-16"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَزْوَاجُكُمْ",
    "وُسْعَهَا",
    "بِالْمُلْكِ",
    "وَاتَّقَىٰ"
   ],
   "a": 2,
   "why": "The ayah reads: وَقَالَ لَهُمْ نَبِيُّهُمْ إِنَّ اللَّهَ قَدْ بَعَثَ لَكُمْ طَالُوتَ مَلِكًا ۚ قَالُوا أَنَّىٰ يَكُونُ لَهُ الْمُلْكُ عَلَيْنَا وَنَحْنُ أَحَقُّ بِالْمُلْكِ مِنْهُ وَلَمْ يُؤْتَ سَعَةً مِنَ الْمَالِ ۚ قَالَ إِنَّ اللَّهَ اصْطَفَاهُ عَلَيْكُمْ وَزَادَهُ بَسْطَةً فِي الْعِلْمِ وَالْجِسْمِ ۖ وَاللَّهُ يُؤْتِي مُلْكَهُ مَنْ يَشَاءُ ۚ وَاللَّهُ وَاسِعٌ عَلِيمٌ",
   "src": "Quran 2:247",
   "itemId": "quran-2-247-complete",
   "section": "surah-2",
   "ar": "وَقَالَ لَهُمْ نَبِيُّهُمْ إِنَّ اللَّهَ قَدْ بَعَثَ لَكُمْ طَالُوتَ مَلِكًا ۚ قَالُوا أَنَّىٰ يَكُونُ لَهُ الْمُلْكُ عَلَيْنَا وَنَحْنُ أَحَقُّ ـــــــ مِنْهُ وَلَمْ يُؤْتَ سَعَةً مِنَ الْمَالِ ۚ قَالَ إِنَّ اللَّهَ اصْطَفَاهُ عَلَيْكُمْ وَزَادَهُ بَسْطَةً فِي الْعِلْمِ وَالْجِسْمِ ۖ وَاللَّهُ يُؤْتِي مُلْكَهُ مَنْ يَشَاءُ ۚ وَاللَّهُ وَاسِعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-16"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِمَبْعُوثِينَ",
    "لَأُصَلِّبَنَّكُمْ",
    "وَاذْكُرُوا",
    "الْمَلَائِكَةُ"
   ],
   "a": 3,
   "why": "The ayah reads: وَقَالَ لَهُمْ نَبِيُّهُمْ إِنَّ آيَةَ مُلْكِهِ أَنْ يَأْتِيَكُمُ التَّابُوتُ فِيهِ سَكِينَةٌ مِنْ رَبِّكُمْ وَبَقِيَّةٌ مِمَّا تَرَكَ آلُ مُوسَىٰ وَآلُ هَارُونَ تَحْمِلُهُ الْمَلَائِكَةُ ۚ إِنَّ فِي ذَٰلِكَ لَآيَةً لَكُمْ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "src": "Quran 2:248",
   "itemId": "quran-2-248-complete",
   "section": "surah-2",
   "ar": "وَقَالَ لَهُمْ نَبِيُّهُمْ إِنَّ آيَةَ مُلْكِهِ أَنْ يَأْتِيَكُمُ التَّابُوتُ فِيهِ سَكِينَةٌ مِنْ رَبِّكُمْ وَبَقِيَّةٌ مِمَّا تَرَكَ آلُ مُوسَىٰ وَآلُ هَارُونَ تَحْمِلُهُ ـــــــ ۚ إِنَّ فِي ذَٰلِكَ لَآيَةً لَكُمْ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-16"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "طَائِفَتَانِ",
    "فَأَتْبَعْنَا",
    "الصَّابِرِينَ",
    "أَتُهْلِكُنَا"
   ],
   "a": 2,
   "why": "The ayah reads: فَلَمَّا فَصَلَ طَالُوتُ بِالْجُنُودِ قَالَ إِنَّ اللَّهَ مُبْتَلِيكُمْ بِنَهَرٍ فَمَنْ شَرِبَ مِنْهُ فَلَيْسَ مِنِّي وَمَنْ لَمْ يَطْعَمْهُ فَإِنَّهُ مِنِّي إِلَّا مَنِ اغْتَرَفَ غُرْفَةً بِيَدِهِ ۚ فَشَرِبُوا مِنْهُ إِلَّا قَلِيلًا مِنْهُمْ ۚ فَلَمَّا جَاوَزَهُ هُوَ وَالَّذِينَ آمَنُوا مَعَهُ قَالُوا لَا طَاقَةَ لَنَا الْيَوْمَ بِجَالُوتَ وَجُنُودِهِ ۚ قَالَ الَّذِينَ يَظُنُّونَ أَنَّهُمْ مُلَاقُو اللَّهِ كَمْ مِنْ فِئَةٍ قَلِيلَةٍ غَلَبَتْ فِئَةً كَثِيرَةً بِإِذْنِ اللَّهِ ۗ وَاللَّهُ مَعَ الصَّابِرِينَ",
   "src": "Quran 2:249",
   "itemId": "quran-2-249-complete",
   "section": "surah-2",
   "ar": "فَلَمَّا فَصَلَ طَالُوتُ بِالْجُنُودِ قَالَ إِنَّ اللَّهَ مُبْتَلِيكُمْ بِنَهَرٍ فَمَنْ شَرِبَ مِنْهُ فَلَيْسَ مِنِّي وَمَنْ لَمْ يَطْعَمْهُ فَإِنَّهُ مِنِّي إِلَّا مَنِ اغْتَرَفَ غُرْفَةً بِيَدِهِ ۚ فَشَرِبُوا مِنْهُ إِلَّا قَلِيلًا مِنْهُمْ ۚ فَلَمَّا جَاوَزَهُ هُوَ وَالَّذِينَ آمَنُوا مَعَهُ قَالُوا لَا طَاقَةَ لَنَا الْيَوْمَ بِجَالُوتَ وَجُنُودِهِ ۚ قَالَ الَّذِينَ يَظُنُّونَ أَنَّهُمْ مُلَاقُو اللَّهِ كَمْ مِنْ فِئَةٍ قَلِيلَةٍ غَلَبَتْ فِئَةً كَثِيرَةً بِإِذْنِ اللَّهِ ۗ وَاللَّهُ مَعَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-16"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَسْتَخِفَّنَّكَ",
    "الصَّالِحَاتِ",
    "فَأَغْشَيْنَاهُمْ",
    "الْوِلْدَانَ"
   ],
   "a": 1,
   "why": "The ayah reads: وَبَشِّرِ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أَنَّ لَهُمْ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ ۖ كُلَّمَا رُزِقُوا مِنْهَا مِنْ ثَمَرَةٍ رِزْقًا ۙ قَالُوا هَٰذَا الَّذِي رُزِقْنَا مِنْ قَبْلُ ۖ وَأُتُوا بِهِ مُتَشَابِهًا ۖ وَلَهُمْ فِيهَا أَزْوَاجٌ مُطَهَّرَةٌ ۖ وَهُمْ فِيهَا خَالِدُونَ",
   "src": "Quran 2:25",
   "itemId": "quran-2-25-complete",
   "section": "surah-2",
   "ar": "وَبَشِّرِ الَّذِينَ آمَنُوا وَعَمِلُوا ـــــــ أَنَّ لَهُمْ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ ۖ كُلَّمَا رُزِقُوا مِنْهَا مِنْ ثَمَرَةٍ رِزْقًا ۙ قَالُوا هَٰذَا الَّذِي رُزِقْنَا مِنْ قَبْلُ ۖ وَأُتُوا بِهِ مُتَشَابِهًا ۖ وَلَهُمْ فِيهَا أَزْوَاجٌ مُطَهَّرَةٌ ۖ وَهُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-16"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَسْتَغْفَرْتَ",
    "الْكَافِرِينَ",
    "سَيَنَالُهُمْ",
    "التَّابِعِينَ"
   ],
   "a": 1,
   "why": "The ayah reads: وَلَمَّا بَرَزُوا لِجَالُوتَ وَجُنُودِهِ قَالُوا رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
   "src": "Quran 2:250",
   "itemId": "quran-2-250-complete",
   "section": "surah-2",
   "ar": "وَلَمَّا بَرَزُوا لِجَالُوتَ وَجُنُودِهِ قَالُوا رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-16"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَأَزْوَاجَهُمْ",
    "لِتَرْكَبُوهَا",
    "الْعَالَمِينَ",
    "وَأَزْلَفْنَا"
   ],
   "a": 2,
   "why": "The ayah reads: فَهَزَمُوهُمْ بِإِذْنِ اللَّهِ وَقَتَلَ دَاوُودُ جَالُوتَ وَآتَاهُ اللَّهُ الْمُلْكَ وَالْحِكْمَةَ وَعَلَّمَهُ مِمَّا يَشَاءُ ۗ وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ بَعْضَهُمْ بِبَعْضٍ لَفَسَدَتِ الْأَرْضُ وَلَٰكِنَّ اللَّهَ ذُو فَضْلٍ عَلَى الْعَالَمِينَ",
   "src": "Quran 2:251",
   "itemId": "quran-2-251-complete",
   "section": "surah-2",
   "ar": "فَهَزَمُوهُمْ بِإِذْنِ اللَّهِ وَقَتَلَ دَاوُودُ جَالُوتَ وَآتَاهُ اللَّهُ الْمُلْكَ وَالْحِكْمَةَ وَعَلَّمَهُ مِمَّا يَشَاءُ ۗ وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ بَعْضَهُمْ بِبَعْضٍ لَفَسَدَتِ الْأَرْضُ وَلَٰكِنَّ اللَّهَ ذُو فَضْلٍ عَلَى ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-16"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَسْتَغِيثُوا",
    "بُيُوتِكُنَّ",
    "عِبَادَتِكُمْ",
    "وَأَيَّدْنَاهُ"
   ],
   "a": 3,
   "why": "The ayah reads: ۞ تِلْكَ الرُّسُلُ فَضَّلْنَا بَعْضَهُمْ عَلَىٰ بَعْضٍ ۘ مِنْهُمْ مَنْ كَلَّمَ اللَّهُ ۖ وَرَفَعَ بَعْضَهُمْ دَرَجَاتٍ ۚ وَآتَيْنَا عِيسَى ابْنَ مَرْيَمَ الْبَيِّنَاتِ وَأَيَّدْنَاهُ بِرُوحِ الْقُدُسِ ۗ وَلَوْ شَاءَ اللَّهُ مَا اقْتَتَلَ الَّذِينَ مِنْ بَعْدِهِمْ مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَاتُ وَلَٰكِنِ اخْتَلَفُوا فَمِنْهُمْ مَنْ آمَنَ وَمِنْهُمْ مَنْ كَفَرَ ۚ وَلَوْ شَاءَ اللَّهُ مَا اقْتَتَلُوا وَلَٰكِنَّ اللَّهَ يَفْعَلُ مَا يُرِيدُ",
   "src": "Quran 2:253",
   "itemId": "quran-2-253-complete",
   "section": "surah-2",
   "ar": "۞ تِلْكَ الرُّسُلُ فَضَّلْنَا بَعْضَهُمْ عَلَىٰ بَعْضٍ ۘ مِنْهُمْ مَنْ كَلَّمَ اللَّهُ ۖ وَرَفَعَ بَعْضَهُمْ دَرَجَاتٍ ۚ وَآتَيْنَا عِيسَى ابْنَ مَرْيَمَ الْبَيِّنَاتِ ـــــــ بِرُوحِ الْقُدُسِ ۗ وَلَوْ شَاءَ اللَّهُ مَا اقْتَتَلَ الَّذِينَ مِنْ بَعْدِهِمْ مِنْ بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَاتُ وَلَٰكِنِ اخْتَلَفُوا فَمِنْهُمْ مَنْ آمَنَ وَمِنْهُمْ مَنْ كَفَرَ ۚ وَلَوْ شَاءَ اللَّهُ مَا اقْتَتَلُوا وَلَٰكِنَّ اللَّهَ يَفْعَلُ مَا يُرِيدُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-16"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْعَنْكَبُوتِ",
    "الصَّالِحَاتُ",
    "بِشَهَادَاتِهِمْ",
    "وَالْكَافِرُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا أَنْفِقُوا مِمَّا رَزَقْنَاكُمْ مِنْ قَبْلِ أَنْ يَأْتِيَ يَوْمٌ لَا بَيْعٌ فِيهِ وَلَا خُلَّةٌ وَلَا شَفَاعَةٌ ۗ وَالْكَافِرُونَ هُمُ الظَّالِمُونَ",
   "src": "Quran 2:254",
   "itemId": "quran-2-254-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا أَنْفِقُوا مِمَّا رَزَقْنَاكُمْ مِنْ قَبْلِ أَنْ يَأْتِيَ يَوْمٌ لَا بَيْعٌ فِيهِ وَلَا خُلَّةٌ وَلَا شَفَاعَةٌ ۗ ـــــــ هُمُ الظَّالِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-16"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَتَخْلُقُونَ",
    "يَعُودُوا",
    "تَمْنَعُهُمْ",
    "الْقَيُّومُ"
   ],
   "a": 3,
   "why": "The ayah reads: اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
   "src": "Quran 2:255",
   "itemId": "quran-2-255-complete",
   "section": "surah-2",
   "ar": "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ ـــــــ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-17"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَمُقَصِّرِينَ",
    "تُوَاعِدُوهُنَّ",
    "أَرَأَيْتَكُمْ",
    "بِالطَّاغُوتِ"
   ],
   "a": 3,
   "why": "The ayah reads: لَا إِكْرَاهَ فِي الدِّينِ ۖ قَدْ تَبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ ۚ فَمَنْ يَكْفُرْ بِالطَّاغُوتِ وَيُؤْمِنْ بِاللَّهِ فَقَدِ اسْتَمْسَكَ بِالْعُرْوَةِ الْوُثْقَىٰ لَا انْفِصَامَ لَهَا ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ",
   "src": "Quran 2:256",
   "itemId": "quran-2-256-complete",
   "section": "surah-2",
   "ar": "لَا إِكْرَاهَ فِي الدِّينِ ۖ قَدْ تَبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ ۚ فَمَنْ يَكْفُرْ ـــــــ وَيُؤْمِنْ بِاللَّهِ فَقَدِ اسْتَمْسَكَ بِالْعُرْوَةِ الْوُثْقَىٰ لَا انْفِصَامَ لَهَا ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-17"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَيَقْتُلُونَ",
    "أَوْلِيَاؤُهُمُ",
    "وَأَغْرَقْنَا",
    "وَأَزْوَاجُهُ"
   ],
   "a": 1,
   "why": "The ayah reads: اللَّهُ وَلِيُّ الَّذِينَ آمَنُوا يُخْرِجُهُمْ مِنَ الظُّلُمَاتِ إِلَى النُّورِ ۖ وَالَّذِينَ كَفَرُوا أَوْلِيَاؤُهُمُ الطَّاغُوتُ يُخْرِجُونَهُمْ مِنَ النُّورِ إِلَى الظُّلُمَاتِ ۗ أُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "src": "Quran 2:257",
   "itemId": "quran-2-257-complete",
   "section": "surah-2",
   "ar": "اللَّهُ وَلِيُّ الَّذِينَ آمَنُوا يُخْرِجُهُمْ مِنَ الظُّلُمَاتِ إِلَى النُّورِ ۖ وَالَّذِينَ كَفَرُوا ـــــــ الطَّاغُوتُ يُخْرِجُونَهُمْ مِنَ النُّورِ إِلَى الظُّلُمَاتِ ۗ أُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-17"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "خَوَّلْنَاكُمْ",
    "وَنَجَّيْنَاهُمَا",
    "وَتُقَطِّعُوا",
    "الظَّالِمِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: أَلَمْ تَرَ إِلَى الَّذِي حَاجَّ إِبْرَاهِيمَ فِي رَبِّهِ أَنْ آتَاهُ اللَّهُ الْمُلْكَ إِذْ قَالَ إِبْرَاهِيمُ رَبِّيَ الَّذِي يُحْيِي وَيُمِيتُ قَالَ أَنَا أُحْيِي وَأُمِيتُ ۖ قَالَ إِبْرَاهِيمُ فَإِنَّ اللَّهَ يَأْتِي بِالشَّمْسِ مِنَ الْمَشْرِقِ فَأْتِ بِهَا مِنَ الْمَغْرِبِ فَبُهِتَ الَّذِي كَفَرَ ۗ وَاللَّهُ لَا يَهْدِي الْقَوْمَ الظَّالِمِينَ",
   "src": "Quran 2:258",
   "itemId": "quran-2-258-complete",
   "section": "surah-2",
   "ar": "أَلَمْ تَرَ إِلَى الَّذِي حَاجَّ إِبْرَاهِيمَ فِي رَبِّهِ أَنْ آتَاهُ اللَّهُ الْمُلْكَ إِذْ قَالَ إِبْرَاهِيمُ رَبِّيَ الَّذِي يُحْيِي وَيُمِيتُ قَالَ أَنَا أُحْيِي وَأُمِيتُ ۖ قَالَ إِبْرَاهِيمُ فَإِنَّ اللَّهَ يَأْتِي بِالشَّمْسِ مِنَ الْمَشْرِقِ فَأْتِ بِهَا مِنَ الْمَغْرِبِ فَبُهِتَ الَّذِي كَفَرَ ۗ وَاللَّهُ لَا يَهْدِي الْقَوْمَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-17"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَسْتَغْفِرْ",
    "اتُّبِعُوا",
    "وَلِنَجْعَلَكَ",
    "وَنَجْوَاهُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: أَوْ كَالَّذِي مَرَّ عَلَىٰ قَرْيَةٍ وَهِيَ خَاوِيَةٌ عَلَىٰ عُرُوشِهَا قَالَ أَنَّىٰ يُحْيِي هَٰذِهِ اللَّهُ بَعْدَ مَوْتِهَا ۖ فَأَمَاتَهُ اللَّهُ مِائَةَ عَامٍ ثُمَّ بَعَثَهُ ۖ قَالَ كَمْ لَبِثْتَ ۖ قَالَ لَبِثْتُ يَوْمًا أَوْ بَعْضَ يَوْمٍ ۖ قَالَ بَلْ لَبِثْتَ مِائَةَ عَامٍ فَانْظُرْ إِلَىٰ طَعَامِكَ وَشَرَابِكَ لَمْ يَتَسَنَّهْ ۖ وَانْظُرْ إِلَىٰ حِمَارِكَ وَلِنَجْعَلَكَ آيَةً لِلنَّاسِ ۖ وَانْظُرْ إِلَى الْعِظَامِ كَيْفَ نُنْشِزُهَا ثُمَّ نَكْسُوهَا لَحْمًا ۚ فَلَمَّا تَبَيَّنَ لَهُ قَالَ أَعْلَمُ أَنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "src": "Quran 2:259",
   "itemId": "quran-2-259-complete",
   "section": "surah-2",
   "ar": "أَوْ كَالَّذِي مَرَّ عَلَىٰ قَرْيَةٍ وَهِيَ خَاوِيَةٌ عَلَىٰ عُرُوشِهَا قَالَ أَنَّىٰ يُحْيِي هَٰذِهِ اللَّهُ بَعْدَ مَوْتِهَا ۖ فَأَمَاتَهُ اللَّهُ مِائَةَ عَامٍ ثُمَّ بَعَثَهُ ۖ قَالَ كَمْ لَبِثْتَ ۖ قَالَ لَبِثْتُ يَوْمًا أَوْ بَعْضَ يَوْمٍ ۖ قَالَ بَلْ لَبِثْتَ مِائَةَ عَامٍ فَانْظُرْ إِلَىٰ طَعَامِكَ وَشَرَابِكَ لَمْ يَتَسَنَّهْ ۖ وَانْظُرْ إِلَىٰ حِمَارِكَ ـــــــ آيَةً لِلنَّاسِ ۖ وَانْظُرْ إِلَى الْعِظَامِ كَيْفَ نُنْشِزُهَا ثُمَّ نَكْسُوهَا لَحْمًا ۚ فَلَمَّا تَبَيَّنَ لَهُ قَالَ أَعْلَمُ أَنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-17"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالزَّيْتُونَ",
    "وَلِنُعَلِّمَهُ",
    "فَاسْتَأْذَنُوكَ",
    "الْفَاسِقِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: ۞ إِنَّ اللَّهَ لَا يَسْتَحْيِي أَنْ يَضْرِبَ مَثَلًا مَا بَعُوضَةً فَمَا فَوْقَهَا ۚ فَأَمَّا الَّذِينَ آمَنُوا فَيَعْلَمُونَ أَنَّهُ الْحَقُّ مِنْ رَبِّهِمْ ۖ وَأَمَّا الَّذِينَ كَفَرُوا فَيَقُولُونَ مَاذَا أَرَادَ اللَّهُ بِهَٰذَا مَثَلًا ۘ يُضِلُّ بِهِ كَثِيرًا وَيَهْدِي بِهِ كَثِيرًا ۚ وَمَا يُضِلُّ بِهِ إِلَّا الْفَاسِقِينَ",
   "src": "Quran 2:26",
   "itemId": "quran-2-26-complete",
   "section": "surah-2",
   "ar": "۞ إِنَّ اللَّهَ لَا يَسْتَحْيِي أَنْ يَضْرِبَ مَثَلًا مَا بَعُوضَةً فَمَا فَوْقَهَا ۚ فَأَمَّا الَّذِينَ آمَنُوا فَيَعْلَمُونَ أَنَّهُ الْحَقُّ مِنْ رَبِّهِمْ ۖ وَأَمَّا الَّذِينَ كَفَرُوا فَيَقُولُونَ مَاذَا أَرَادَ اللَّهُ بِهَٰذَا مَثَلًا ۘ يُضِلُّ بِهِ كَثِيرًا وَيَهْدِي بِهِ كَثِيرًا ۚ وَمَا يُضِلُّ بِهِ إِلَّا ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-17"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَاكْتُبُوهُ",
    "وَعَاشِرُوهُنَّ",
    "فَأَثَابَكُمْ",
    "إِبْرَاهِيمُ"
   ],
   "a": 3,
   "why": "The ayah reads: وَإِذْ قَالَ إِبْرَاهِيمُ رَبِّ أَرِنِي كَيْفَ تُحْيِي الْمَوْتَىٰ ۖ قَالَ أَوَلَمْ تُؤْمِنْ ۖ قَالَ بَلَىٰ وَلَٰكِنْ لِيَطْمَئِنَّ قَلْبِي ۖ قَالَ فَخُذْ أَرْبَعَةً مِنَ الطَّيْرِ فَصُرْهُنَّ إِلَيْكَ ثُمَّ اجْعَلْ عَلَىٰ كُلِّ جَبَلٍ مِنْهُنَّ جُزْءًا ثُمَّ ادْعُهُنَّ يَأْتِينَكَ سَعْيًا ۚ وَاعْلَمْ أَنَّ اللَّهَ عَزِيزٌ حَكِيمٌ",
   "src": "Quran 2:260",
   "itemId": "quran-2-260-complete",
   "section": "surah-2",
   "ar": "وَإِذْ قَالَ ـــــــ رَبِّ أَرِنِي كَيْفَ تُحْيِي الْمَوْتَىٰ ۖ قَالَ أَوَلَمْ تُؤْمِنْ ۖ قَالَ بَلَىٰ وَلَٰكِنْ لِيَطْمَئِنَّ قَلْبِي ۖ قَالَ فَخُذْ أَرْبَعَةً مِنَ الطَّيْرِ فَصُرْهُنَّ إِلَيْكَ ثُمَّ اجْعَلْ عَلَىٰ كُلِّ جَبَلٍ مِنْهُنَّ جُزْءًا ثُمَّ ادْعُهُنَّ يَأْتِينَكَ سَعْيًا ۚ وَاعْلَمْ أَنَّ اللَّهَ عَزِيزٌ حَكِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-17"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالنَّاهُونَ",
    "الْفَرِيقَيْنِ",
    "الْأَبْصَارَ",
    "أَمْوَالَهُمْ"
   ],
   "a": 3,
   "why": "The ayah reads: مَثَلُ الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنْبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنْبُلَةٍ مِائَةُ حَبَّةٍ ۗ وَاللَّهُ يُضَاعِفُ لِمَنْ يَشَاءُ ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ",
   "src": "Quran 2:261",
   "itemId": "quran-2-261-complete",
   "section": "surah-2",
   "ar": "مَثَلُ الَّذِينَ يُنْفِقُونَ ـــــــ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنْبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنْبُلَةٍ مِائَةُ حَبَّةٍ ۗ وَاللَّهُ يُضَاعِفُ لِمَنْ يَشَاءُ ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-17"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "خَلَقْتَنِي",
    "لَتَارِكُو",
    "أَمْوَالَهُمْ",
    "يَلْحَقُوا"
   ],
   "a": 2,
   "why": "The ayah reads: الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ ثُمَّ لَا يُتْبِعُونَ مَا أَنْفَقُوا مَنًّا وَلَا أَذًى ۙ لَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "src": "Quran 2:262",
   "itemId": "quran-2-262-complete",
   "section": "surah-2",
   "ar": "الَّذِينَ يُنْفِقُونَ ـــــــ فِي سَبِيلِ اللَّهِ ثُمَّ لَا يُتْبِعُونَ مَا أَنْفَقُوا مَنًّا وَلَا أَذًى ۙ لَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-17"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَمَغْفِرَةٌ",
    "ثَلَاثُونَ",
    "وَيُكَلِّمُ",
    "لَأَوَّاهٌ"
   ],
   "a": 0,
   "why": "The ayah reads: ۞ قَوْلٌ مَعْرُوفٌ وَمَغْفِرَةٌ خَيْرٌ مِنْ صَدَقَةٍ يَتْبَعُهَا أَذًى ۗ وَاللَّهُ غَنِيٌّ حَلِيمٌ",
   "src": "Quran 2:263",
   "itemId": "quran-2-263-complete",
   "section": "surah-2",
   "ar": "۞ قَوْلٌ مَعْرُوفٌ ـــــــ خَيْرٌ مِنْ صَدَقَةٍ يَتْبَعُهَا أَذًى ۗ وَاللَّهُ غَنِيٌّ حَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-17"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "اسْتَسْقَاهُ",
    "وَهَدَيْنَاهُمْ",
    "الْكَافِرِينَ",
    "الزَّارِعُونَ"
   ],
   "a": 2,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُبْطِلُوا صَدَقَاتِكُمْ بِالْمَنِّ وَالْأَذَىٰ كَالَّذِي يُنْفِقُ مَالَهُ رِئَاءَ النَّاسِ وَلَا يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۖ فَمَثَلُهُ كَمَثَلِ صَفْوَانٍ عَلَيْهِ تُرَابٌ فَأَصَابَهُ وَابِلٌ فَتَرَكَهُ صَلْدًا ۖ لَا يَقْدِرُونَ عَلَىٰ شَيْءٍ مِمَّا كَسَبُوا ۗ وَاللَّهُ لَا يَهْدِي الْقَوْمَ الْكَافِرِينَ",
   "src": "Quran 2:264",
   "itemId": "quran-2-264-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُبْطِلُوا صَدَقَاتِكُمْ بِالْمَنِّ وَالْأَذَىٰ كَالَّذِي يُنْفِقُ مَالَهُ رِئَاءَ النَّاسِ وَلَا يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۖ فَمَثَلُهُ كَمَثَلِ صَفْوَانٍ عَلَيْهِ تُرَابٌ فَأَصَابَهُ وَابِلٌ فَتَرَكَهُ صَلْدًا ۖ لَا يَقْدِرُونَ عَلَىٰ شَيْءٍ مِمَّا كَسَبُوا ۗ وَاللَّهُ لَا يَهْدِي الْقَوْمَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-18"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "عَلِمْتُمُوهُنَّ",
    "أَمْوَالَهُمُ",
    "تَسْتَقْدِمُونَ",
    "تَقْعُدُوا"
   ],
   "a": 1,
   "why": "The ayah reads: وَمَثَلُ الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ وَتَثْبِيتًا مِنْ أَنْفُسِهِمْ كَمَثَلِ جَنَّةٍ بِرَبْوَةٍ أَصَابَهَا وَابِلٌ فَآتَتْ أُكُلَهَا ضِعْفَيْنِ فَإِنْ لَمْ يُصِبْهَا وَابِلٌ فَطَلٌّ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "src": "Quran 2:265",
   "itemId": "quran-2-265-complete",
   "section": "surah-2",
   "ar": "وَمَثَلُ الَّذِينَ يُنْفِقُونَ ـــــــ ابْتِغَاءَ مَرْضَاتِ اللَّهِ وَتَثْبِيتًا مِنْ أَنْفُسِهِمْ كَمَثَلِ جَنَّةٍ بِرَبْوَةٍ أَصَابَهَا وَابِلٌ فَآتَتْ أُكُلَهَا ضِعْفَيْنِ فَإِنْ لَمْ يُصِبْهَا وَابِلٌ فَطَلٌّ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-18"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْأَنْهَارُ",
    "وَاسْتَحْيُوا",
    "شَغَلَتْنَا",
    "وَلِتُجْزَىٰ"
   ],
   "a": 0,
   "why": "The ayah reads: أَيَوَدُّ أَحَدُكُمْ أَنْ تَكُونَ لَهُ جَنَّةٌ مِنْ نَخِيلٍ وَأَعْنَابٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ لَهُ فِيهَا مِنْ كُلِّ الثَّمَرَاتِ وَأَصَابَهُ الْكِبَرُ وَلَهُ ذُرِّيَّةٌ ضُعَفَاءُ فَأَصَابَهَا إِعْصَارٌ فِيهِ نَارٌ فَاحْتَرَقَتْ ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمُ الْآيَاتِ لَعَلَّكُمْ تَتَفَكَّرُونَ",
   "src": "Quran 2:266",
   "itemId": "quran-2-266-complete",
   "section": "surah-2",
   "ar": "أَيَوَدُّ أَحَدُكُمْ أَنْ تَكُونَ لَهُ جَنَّةٌ مِنْ نَخِيلٍ وَأَعْنَابٍ تَجْرِي مِنْ تَحْتِهَا ـــــــ لَهُ فِيهَا مِنْ كُلِّ الثَّمَرَاتِ وَأَصَابَهُ الْكِبَرُ وَلَهُ ذُرِّيَّةٌ ضُعَفَاءُ فَأَصَابَهَا إِعْصَارٌ فِيهِ نَارٌ فَاحْتَرَقَتْ ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمُ الْآيَاتِ لَعَلَّكُمْ تَتَفَكَّرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-18"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَدَرَسُوا",
    "الْمُسْلِمُونَ",
    "يَقْتُلُونِ",
    "وَاعْلَمُوا"
   ],
   "a": 3,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا أَنْفِقُوا مِنْ طَيِّبَاتِ مَا كَسَبْتُمْ وَمِمَّا أَخْرَجْنَا لَكُمْ مِنَ الْأَرْضِ ۖ وَلَا تَيَمَّمُوا الْخَبِيثَ مِنْهُ تُنْفِقُونَ وَلَسْتُمْ بِآخِذِيهِ إِلَّا أَنْ تُغْمِضُوا فِيهِ ۚ وَاعْلَمُوا أَنَّ اللَّهَ غَنِيٌّ حَمِيدٌ",
   "src": "Quran 2:267",
   "itemId": "quran-2-267-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا أَنْفِقُوا مِنْ طَيِّبَاتِ مَا كَسَبْتُمْ وَمِمَّا أَخْرَجْنَا لَكُمْ مِنَ الْأَرْضِ ۖ وَلَا تَيَمَّمُوا الْخَبِيثَ مِنْهُ تُنْفِقُونَ وَلَسْتُمْ بِآخِذِيهِ إِلَّا أَنْ تُغْمِضُوا فِيهِ ۚ ـــــــ أَنَّ اللَّهَ غَنِيٌّ حَمِيدٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-18"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَاعْتَرَفُوا",
    "تَقَاسَمُوا",
    "وَلَنَجْزِيَنَّ",
    "بِالْفَحْشَاءِ"
   ],
   "a": 3,
   "why": "The ayah reads: الشَّيْطَانُ يَعِدُكُمُ الْفَقْرَ وَيَأْمُرُكُمْ بِالْفَحْشَاءِ ۖ وَاللَّهُ يَعِدُكُمْ مَغْفِرَةً مِنْهُ وَفَضْلًا ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ",
   "src": "Quran 2:268",
   "itemId": "quran-2-268-complete",
   "section": "surah-2",
   "ar": "الشَّيْطَانُ يَعِدُكُمُ الْفَقْرَ وَيَأْمُرُكُمْ ـــــــ ۖ وَاللَّهُ يَعِدُكُمْ مَغْفِرَةً مِنْهُ وَفَضْلًا ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-18"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَصَابَهُمُ",
    "الْأَلْبَابِ",
    "فَاعْتَبِرُوا",
    "يَسْتَعْجِلُونِ"
   ],
   "a": 1,
   "why": "The ayah reads: يُؤْتِي الْحِكْمَةَ مَنْ يَشَاءُ ۚ وَمَنْ يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا ۗ وَمَا يَذَّكَّرُ إِلَّا أُولُو الْأَلْبَابِ",
   "src": "Quran 2:269",
   "itemId": "quran-2-269-complete",
   "section": "surah-2",
   "ar": "يُؤْتِي الْحِكْمَةَ مَنْ يَشَاءُ ۚ وَمَنْ يُؤْتَ الْحِكْمَةَ فَقَدْ أُوتِيَ خَيْرًا كَثِيرًا ۗ وَمَا يَذَّكَّرُ إِلَّا أُولُو ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-18"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالرَّقِيمِ",
    "الْخَاسِرُونَ",
    "وَزَيَّنَّاهَا",
    "فَادَّارَأْتُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: الَّذِينَ يَنْقُضُونَ عَهْدَ اللَّهِ مِنْ بَعْدِ مِيثَاقِهِ وَيَقْطَعُونَ مَا أَمَرَ اللَّهُ بِهِ أَنْ يُوصَلَ وَيُفْسِدُونَ فِي الْأَرْضِ ۚ أُولَٰئِكَ هُمُ الْخَاسِرُونَ",
   "src": "Quran 2:27",
   "itemId": "quran-2-27-complete",
   "section": "surah-2",
   "ar": "الَّذِينَ يَنْقُضُونَ عَهْدَ اللَّهِ مِنْ بَعْدِ مِيثَاقِهِ وَيَقْطَعُونَ مَا أَمَرَ اللَّهُ بِهِ أَنْ يُوصَلَ وَيُفْسِدُونَ فِي الْأَرْضِ ۚ أُولَٰئِكَ هُمُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-18"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَأَسْلِحَتَهُمْ",
    "وَاتَّبَعْنَا",
    "لِلظَّالِمِينَ",
    "يَأْتِيَكُمَا"
   ],
   "a": 2,
   "why": "The ayah reads: وَمَا أَنْفَقْتُمْ مِنْ نَفَقَةٍ أَوْ نَذَرْتُمْ مِنْ نَذْرٍ فَإِنَّ اللَّهَ يَعْلَمُهُ ۗ وَمَا لِلظَّالِمِينَ مِنْ أَنْصَارٍ",
   "src": "Quran 2:270",
   "itemId": "quran-2-270-complete",
   "section": "surah-2",
   "ar": "وَمَا أَنْفَقْتُمْ مِنْ نَفَقَةٍ أَوْ نَذَرْتُمْ مِنْ نَذْرٍ فَإِنَّ اللَّهَ يَعْلَمُهُ ۗ وَمَا ـــــــ مِنْ أَنْصَارٍ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-18"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَدْعُوكُمْ",
    "التِّجَارَةِ",
    "مُنَزِّلُهَا",
    "الصَّدَقَاتِ"
   ],
   "a": 3,
   "why": "The ayah reads: إِنْ تُبْدُوا الصَّدَقَاتِ فَنِعِمَّا هِيَ ۖ وَإِنْ تُخْفُوهَا وَتُؤْتُوهَا الْفُقَرَاءَ فَهُوَ خَيْرٌ لَكُمْ ۚ وَيُكَفِّرُ عَنْكُمْ مِنْ سَيِّئَاتِكُمْ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ",
   "src": "Quran 2:271",
   "itemId": "quran-2-271-complete",
   "section": "surah-2",
   "ar": "إِنْ تُبْدُوا ـــــــ فَنِعِمَّا هِيَ ۖ وَإِنْ تُخْفُوهَا وَتُؤْتُوهَا الْفُقَرَاءَ فَهُوَ خَيْرٌ لَكُمْ ۚ وَيُكَفِّرُ عَنْكُمْ مِنْ سَيِّئَاتِكُمْ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-18"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمِيثَاقَ",
    "اتَّبَعْتَنِي",
    "فَلِأَنْفُسِكُمْ",
    "وَتُقَطِّعُوا"
   ],
   "a": 2,
   "why": "The ayah reads: ۞ لَيْسَ عَلَيْكَ هُدَاهُمْ وَلَٰكِنَّ اللَّهَ يَهْدِي مَنْ يَشَاءُ ۗ وَمَا تُنْفِقُوا مِنْ خَيْرٍ فَلِأَنْفُسِكُمْ ۚ وَمَا تُنْفِقُونَ إِلَّا ابْتِغَاءَ وَجْهِ اللَّهِ ۚ وَمَا تُنْفِقُوا مِنْ خَيْرٍ يُوَفَّ إِلَيْكُمْ وَأَنْتُمْ لَا تُظْلَمُونَ",
   "src": "Quran 2:272",
   "itemId": "quran-2-272-complete",
   "section": "surah-2",
   "ar": "۞ لَيْسَ عَلَيْكَ هُدَاهُمْ وَلَٰكِنَّ اللَّهَ يَهْدِي مَنْ يَشَاءُ ۗ وَمَا تُنْفِقُوا مِنْ خَيْرٍ ـــــــ ۚ وَمَا تُنْفِقُونَ إِلَّا ابْتِغَاءَ وَجْهِ اللَّهِ ۚ وَمَا تُنْفِقُوا مِنْ خَيْرٍ يُوَفَّ إِلَيْكُمْ وَأَنْتُمْ لَا تُظْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-18"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "سَيَقُولُونَ",
    "مُشْتَرِكُونَ",
    "فَتَذَرُوهَا",
    "يَسْتَطِيعُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: لِلْفُقَرَاءِ الَّذِينَ أُحْصِرُوا فِي سَبِيلِ اللَّهِ لَا يَسْتَطِيعُونَ ضَرْبًا فِي الْأَرْضِ يَحْسَبُهُمُ الْجَاهِلُ أَغْنِيَاءَ مِنَ التَّعَفُّفِ تَعْرِفُهُمْ بِسِيمَاهُمْ لَا يَسْأَلُونَ النَّاسَ إِلْحَافًا ۗ وَمَا تُنْفِقُوا مِنْ خَيْرٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ",
   "src": "Quran 2:273",
   "itemId": "quran-2-273-complete",
   "section": "surah-2",
   "ar": "لِلْفُقَرَاءِ الَّذِينَ أُحْصِرُوا فِي سَبِيلِ اللَّهِ لَا ـــــــ ضَرْبًا فِي الْأَرْضِ يَحْسَبُهُمُ الْجَاهِلُ أَغْنِيَاءَ مِنَ التَّعَفُّفِ تَعْرِفُهُمْ بِسِيمَاهُمْ لَا يَسْأَلُونَ النَّاسَ إِلْحَافًا ۗ وَمَا تُنْفِقُوا مِنْ خَيْرٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-19"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَبْنَاءَكُمْ",
    "أَمْوَالَهُمْ",
    "لَمَرْدُودُونَ",
    "وَازْدُجِرَ"
   ],
   "a": 1,
   "why": "The ayah reads: الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمْ بِاللَّيْلِ وَالنَّهَارِ سِرًّا وَعَلَانِيَةً فَلَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "src": "Quran 2:274",
   "itemId": "quran-2-274-complete",
   "section": "surah-2",
   "ar": "الَّذِينَ يُنْفِقُونَ ـــــــ بِاللَّيْلِ وَالنَّهَارِ سِرًّا وَعَلَانِيَةً فَلَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-19"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الشَّيْطَانُ",
    "تَائِبَاتٍ",
    "مُسْتَقِيمًا",
    "وَصَبَرُوا"
   ],
   "a": 0,
   "why": "The ayah reads: الَّذِينَ يَأْكُلُونَ الرِّبَا لَا يَقُومُونَ إِلَّا كَمَا يَقُومُ الَّذِي يَتَخَبَّطُهُ الشَّيْطَانُ مِنَ الْمَسِّ ۚ ذَٰلِكَ بِأَنَّهُمْ قَالُوا إِنَّمَا الْبَيْعُ مِثْلُ الرِّبَا ۗ وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا ۚ فَمَنْ جَاءَهُ مَوْعِظَةٌ مِنْ رَبِّهِ فَانْتَهَىٰ فَلَهُ مَا سَلَفَ وَأَمْرُهُ إِلَى اللَّهِ ۖ وَمَنْ عَادَ فَأُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "src": "Quran 2:275",
   "itemId": "quran-2-275-complete",
   "section": "surah-2",
   "ar": "الَّذِينَ يَأْكُلُونَ الرِّبَا لَا يَقُومُونَ إِلَّا كَمَا يَقُومُ الَّذِي يَتَخَبَّطُهُ ـــــــ مِنَ الْمَسِّ ۚ ذَٰلِكَ بِأَنَّهُمْ قَالُوا إِنَّمَا الْبَيْعُ مِثْلُ الرِّبَا ۗ وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا ۚ فَمَنْ جَاءَهُ مَوْعِظَةٌ مِنْ رَبِّهِ فَانْتَهَىٰ فَلَهُ مَا سَلَفَ وَأَمْرُهُ إِلَى اللَّهِ ۖ وَمَنْ عَادَ فَأُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-19"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَلَنَصْبِرَنَّ",
    "الصَّدَقَاتِ",
    "فَتَحَسَّسُوا",
    "حُوتَهُمَا"
   ],
   "a": 1,
   "why": "The ayah reads: يَمْحَقُ اللَّهُ الرِّبَا وَيُرْبِي الصَّدَقَاتِ ۗ وَاللَّهُ لَا يُحِبُّ كُلَّ كَفَّارٍ أَثِيمٍ",
   "src": "Quran 2:276",
   "itemId": "quran-2-276-complete",
   "section": "surah-2",
   "ar": "يَمْحَقُ اللَّهُ الرِّبَا وَيُرْبِي ـــــــ ۗ وَاللَّهُ لَا يُحِبُّ كُلَّ كَفَّارٍ أَثِيمٍ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-19"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَأَهْلَكَتْهُ",
    "لَمُبْتَلِينَ",
    "وَبِأَيْمَانِهِمْ",
    "الصَّالِحَاتِ"
   ],
   "a": 3,
   "why": "The ayah reads: إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَأَقَامُوا الصَّلَاةَ وَآتَوُا الزَّكَاةَ لَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "src": "Quran 2:277",
   "itemId": "quran-2-277-complete",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا ـــــــ وَأَقَامُوا الصَّلَاةَ وَآتَوُا الزَّكَاةَ لَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-19"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "كَبَائِرَ",
    "دِينَهُمْ",
    "وَالْمَيْسِرُ",
    "مُؤْمِنِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَذَرُوا مَا بَقِيَ مِنَ الرِّبَا إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "src": "Quran 2:278",
   "itemId": "quran-2-278-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَذَرُوا مَا بَقِيَ مِنَ الرِّبَا إِنْ كُنْتُمْ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-19"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَمْوَالِكُمْ",
    "الْحَوَايَا",
    "الْأَحَادِيثِ",
    "تَذُودَانِ"
   ],
   "a": 0,
   "why": "The ayah reads: فَإِنْ لَمْ تَفْعَلُوا فَأْذَنُوا بِحَرْبٍ مِنَ اللَّهِ وَرَسُولِهِ ۖ وَإِنْ تُبْتُمْ فَلَكُمْ رُءُوسُ أَمْوَالِكُمْ لَا تَظْلِمُونَ وَلَا تُظْلَمُونَ",
   "src": "Quran 2:279",
   "itemId": "quran-2-279-complete",
   "section": "surah-2",
   "ar": "فَإِنْ لَمْ تَفْعَلُوا فَأْذَنُوا بِحَرْبٍ مِنَ اللَّهِ وَرَسُولِهِ ۖ وَإِنْ تُبْتُمْ فَلَكُمْ رُءُوسُ ـــــــ لَا تَظْلِمُونَ وَلَا تُظْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-19"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "ذُرِّيَّتِنَا",
    "فَأَحْيَاكُمْ",
    "يَأْكُلُهُنَّ",
    "الْفَاحِشَةَ"
   ],
   "a": 1,
   "why": "The ayah reads: كَيْفَ تَكْفُرُونَ بِاللَّهِ وَكُنْتُمْ أَمْوَاتًا فَأَحْيَاكُمْ ۖ ثُمَّ يُمِيتُكُمْ ثُمَّ يُحْيِيكُمْ ثُمَّ إِلَيْهِ تُرْجَعُونَ",
   "src": "Quran 2:28",
   "itemId": "quran-2-28-complete",
   "section": "surah-2",
   "ar": "كَيْفَ تَكْفُرُونَ بِاللَّهِ وَكُنْتُمْ أَمْوَاتًا ـــــــ ۖ ثُمَّ يُمِيتُكُمْ ثُمَّ يُحْيِيكُمْ ثُمَّ إِلَيْهِ تُرْجَعُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-19"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "اللَّهَبِ",
    "تَصَدَّقُوا",
    "وَعِمَارَةَ",
    "يَرِثُونَ"
   ],
   "a": 1,
   "why": "The ayah reads: وَإِنْ كَانَ ذُو عُسْرَةٍ فَنَظِرَةٌ إِلَىٰ مَيْسَرَةٍ ۚ وَأَنْ تَصَدَّقُوا خَيْرٌ لَكُمْ ۖ إِنْ كُنْتُمْ تَعْلَمُونَ",
   "src": "Quran 2:280",
   "itemId": "quran-2-280-complete",
   "section": "surah-2",
   "ar": "وَإِنْ كَانَ ذُو عُسْرَةٍ فَنَظِرَةٌ إِلَىٰ مَيْسَرَةٍ ۚ وَأَنْ ـــــــ خَيْرٌ لَكُمْ ۖ إِنْ كُنْتُمْ تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-19"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْأَلْوَاحِ",
    "وَالْبَصِيرِ",
    "فَهَزَمُوهُمْ",
    "وَاتَّقُوا"
   ],
   "a": 3,
   "why": "The ayah reads: وَاتَّقُوا يَوْمًا تُرْجَعُونَ فِيهِ إِلَى اللَّهِ ۖ ثُمَّ تُوَفَّىٰ كُلُّ نَفْسٍ مَا كَسَبَتْ وَهُمْ لَا يُظْلَمُونَ",
   "src": "Quran 2:281",
   "itemId": "quran-2-281-complete",
   "section": "surah-2",
   "ar": "ـــــــ يَوْمًا تُرْجَعُونَ فِيهِ إِلَى اللَّهِ ۖ ثُمَّ تُوَفَّىٰ كُلُّ نَفْسٍ مَا كَسَبَتْ وَهُمْ لَا يُظْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-19"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْإِنْجِيلَ",
    "يَسْتَقْدِمُونَ",
    "وَلِيَعْلَمُوا",
    "وَاسْتَشْهِدُوا"
   ],
   "a": 3,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا تَدَايَنْتُمْ بِدَيْنٍ إِلَىٰ أَجَلٍ مُسَمًّى فَاكْتُبُوهُ ۚ وَلْيَكْتُبْ بَيْنَكُمْ كَاتِبٌ بِالْعَدْلِ ۚ وَلَا يَأْبَ كَاتِبٌ أَنْ يَكْتُبَ كَمَا عَلَّمَهُ اللَّهُ ۚ فَلْيَكْتُبْ وَلْيُمْلِلِ الَّذِي عَلَيْهِ الْحَقُّ وَلْيَتَّقِ اللَّهَ رَبَّهُ وَلَا يَبْخَسْ مِنْهُ شَيْئًا ۚ فَإِنْ كَانَ الَّذِي عَلَيْهِ الْحَقُّ سَفِيهًا أَوْ ضَعِيفًا أَوْ لَا يَسْتَطِيعُ أَنْ يُمِلَّ هُوَ فَلْيُمْلِلْ وَلِيُّهُ بِالْعَدْلِ ۚ وَاسْتَشْهِدُوا شَهِيدَيْنِ مِنْ رِجَالِكُمْ ۖ فَإِنْ لَمْ يَكُونَا رَجُلَيْنِ فَرَجُلٌ وَامْرَأَتَانِ مِمَّنْ تَرْضَوْنَ مِنَ الشُّهَدَاءِ أَنْ تَضِلَّ إِحْدَاهُمَا فَتُذَكِّرَ إِحْدَاهُمَا الْأُخْرَىٰ ۚ وَلَا يَأْبَ الشُّهَدَاءُ إِذَا مَا دُعُوا ۚ وَلَا تَسْأَمُوا أَنْ تَكْتُبُوهُ صَغِيرًا أَوْ كَبِيرًا إِلَىٰ أَجَلِهِ ۚ ذَٰلِكُمْ أَقْسَطُ عِنْدَ اللَّهِ وَأَقْوَمُ لِلشَّهَادَةِ وَأَدْنَىٰ أَلَّا تَرْتَابُوا ۖ إِلَّا أَنْ تَكُونَ تِجَارَةً حَاضِرَةً تُدِيرُونَهَا بَيْنَكُمْ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَلَّا تَكْتُبُوهَا ۗ وَأَشْهِدُوا إِذَا تَبَايَعْتُمْ ۚ وَلَا يُضَارَّ كَاتِبٌ وَلَا شَهِيدٌ ۚ وَإِنْ تَفْعَلُوا فَإِنَّهُ فُسُوقٌ بِكُمْ ۗ وَاتَّقُوا اللَّهَ ۖ وَيُعَلِّمُكُمُ اللَّهُ ۗ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ",
   "src": "Quran 2:282",
   "itemId": "quran-2-282-complete",
   "section": "surah-2",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا تَدَايَنْتُمْ بِدَيْنٍ إِلَىٰ أَجَلٍ مُسَمًّى فَاكْتُبُوهُ ۚ وَلْيَكْتُبْ بَيْنَكُمْ كَاتِبٌ بِالْعَدْلِ ۚ وَلَا يَأْبَ كَاتِبٌ أَنْ يَكْتُبَ كَمَا عَلَّمَهُ اللَّهُ ۚ فَلْيَكْتُبْ وَلْيُمْلِلِ الَّذِي عَلَيْهِ الْحَقُّ وَلْيَتَّقِ اللَّهَ رَبَّهُ وَلَا يَبْخَسْ مِنْهُ شَيْئًا ۚ فَإِنْ كَانَ الَّذِي عَلَيْهِ الْحَقُّ سَفِيهًا أَوْ ضَعِيفًا أَوْ لَا يَسْتَطِيعُ أَنْ يُمِلَّ هُوَ فَلْيُمْلِلْ وَلِيُّهُ بِالْعَدْلِ ۚ ـــــــ شَهِيدَيْنِ مِنْ رِجَالِكُمْ ۖ فَإِنْ لَمْ يَكُونَا رَجُلَيْنِ فَرَجُلٌ وَامْرَأَتَانِ مِمَّنْ تَرْضَوْنَ مِنَ الشُّهَدَاءِ أَنْ تَضِلَّ إِحْدَاهُمَا فَتُذَكِّرَ إِحْدَاهُمَا الْأُخْرَىٰ ۚ وَلَا يَأْبَ الشُّهَدَاءُ إِذَا مَا دُعُوا ۚ وَلَا تَسْأَمُوا أَنْ تَكْتُبُوهُ صَغِيرًا أَوْ كَبِيرًا إِلَىٰ أَجَلِهِ ۚ ذَٰلِكُمْ أَقْسَطُ عِنْدَ اللَّهِ وَأَقْوَمُ لِلشَّهَادَةِ وَأَدْنَىٰ أَلَّا تَرْتَابُوا ۖ إِلَّا أَنْ تَكُونَ تِجَارَةً حَاضِرَةً تُدِيرُونَهَا بَيْنَكُمْ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَلَّا تَكْتُبُوهَا ۗ وَأَشْهِدُوا إِذَا تَبَايَعْتُمْ ۚ وَلَا يُضَارَّ كَاتِبٌ وَلَا شَهِيدٌ ۚ وَإِنْ تَفْعَلُوا فَإِنَّهُ فُسُوقٌ بِكُمْ ۗ وَاتَّقُوا اللَّهَ ۖ وَيُعَلِّمُكُمُ اللَّهُ ۗ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-20"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "مَوْلَاكُمْ",
    "تَفْعَلُوا",
    "الشَّهَادَةَ",
    "وَأُبَلِّغُكُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: ۞ وَإِنْ كُنْتُمْ عَلَىٰ سَفَرٍ وَلَمْ تَجِدُوا كَاتِبًا فَرِهَانٌ مَقْبُوضَةٌ ۖ فَإِنْ أَمِنَ بَعْضُكُمْ بَعْضًا فَلْيُؤَدِّ الَّذِي اؤْتُمِنَ أَمَانَتَهُ وَلْيَتَّقِ اللَّهَ رَبَّهُ ۗ وَلَا تَكْتُمُوا الشَّهَادَةَ ۚ وَمَنْ يَكْتُمْهَا فَإِنَّهُ آثِمٌ قَلْبُهُ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ عَلِيمٌ",
   "src": "Quran 2:283",
   "itemId": "quran-2-283-complete",
   "section": "surah-2",
   "ar": "۞ وَإِنْ كُنْتُمْ عَلَىٰ سَفَرٍ وَلَمْ تَجِدُوا كَاتِبًا فَرِهَانٌ مَقْبُوضَةٌ ۖ فَإِنْ أَمِنَ بَعْضُكُمْ بَعْضًا فَلْيُؤَدِّ الَّذِي اؤْتُمِنَ أَمَانَتَهُ وَلْيَتَّقِ اللَّهَ رَبَّهُ ۗ وَلَا تَكْتُمُوا ـــــــ ۚ وَمَنْ يَكْتُمْهَا فَإِنَّهُ آثِمٌ قَلْبُهُ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-20"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَصْلَابِكُمْ",
    "السَّمَاوَاتِ",
    "يَسْأَلْكُمُوهَا",
    "وَأَكْثَرُهُمُ"
   ],
   "a": 1,
   "why": "The ayah reads: لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ وَإِنْ تُبْدُوا مَا فِي أَنْفُسِكُمْ أَوْ تُخْفُوهُ يُحَاسِبْكُمْ بِهِ اللَّهُ ۖ فَيَغْفِرُ لِمَنْ يَشَاءُ وَيُعَذِّبُ مَنْ يَشَاءُ ۗ وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "src": "Quran 2:284",
   "itemId": "quran-2-284-complete",
   "section": "surah-2",
   "ar": "لِلَّهِ مَا فِي ـــــــ وَمَا فِي الْأَرْضِ ۗ وَإِنْ تُبْدُوا مَا فِي أَنْفُسِكُمْ أَوْ تُخْفُوهُ يُحَاسِبْكُمْ بِهِ اللَّهُ ۖ فَيَغْفِرُ لِمَنْ يَشَاءُ وَيُعَذِّبُ مَنْ يَشَاءُ ۗ وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-20"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْمُؤْمِنُونَ",
    "وَالْبَغْضَاءُ",
    "يَسْتَجِيبُونَ",
    "أَحْيَيْنَاهَا"
   ],
   "a": 0,
   "why": "The ayah reads: آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ",
   "src": "Quran 2:285",
   "itemId": "quran-2-285-complete",
   "section": "surah-2",
   "ar": "آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ ـــــــ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-20"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَسْتَخِفَّنَّكَ",
    "أَبْوَابِهَا",
    "الْكَافِرِينَ",
    "لَبِالْمِرْصَادِ"
   ],
   "a": 2,
   "why": "The ayah reads: لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
   "src": "Quran 2:286",
   "itemId": "quran-2-286-complete",
   "section": "surah-2",
   "ar": "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-20"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "السَّمَاءِ",
    "الدِّينِ",
    "فَيُؤْخَذُ",
    "مُغْتَسَلٌ"
   ],
   "a": 0,
   "why": "The ayah reads: هُوَ الَّذِي خَلَقَ لَكُمْ مَا فِي الْأَرْضِ جَمِيعًا ثُمَّ اسْتَوَىٰ إِلَى السَّمَاءِ فَسَوَّاهُنَّ سَبْعَ سَمَاوَاتٍ ۚ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ",
   "src": "Quran 2:29",
   "itemId": "quran-2-29-complete",
   "section": "surah-2",
   "ar": "هُوَ الَّذِي خَلَقَ لَكُمْ مَا فِي الْأَرْضِ جَمِيعًا ثُمَّ اسْتَوَىٰ إِلَى ـــــــ فَسَوَّاهُنَّ سَبْعَ سَمَاوَاتٍ ۚ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-20"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "وَلَا تَجْعَلُوا اللَّهَ عُرْضَةً لِأَيْمَانِكُمْ أَنْ تَبَرُّوا وَتَتَّقُوا وَتُصْلِحُوا بَيْنَ النَّاسِ ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ",
    "۞ وَإِذِ ابْتَلَىٰ إِبْرَاهِيمَ رَبُّهُ بِكَلِمَاتٍ فَأَتَمَّهُنَّ ۖ قَالَ إِنِّي جَاعِلُكَ لِلنَّاسِ إِمَامًا ۖ قَالَ وَمِنْ ذُرِّيَّتِي ۖ قَالَ لَا يَنَالُ عَهْدِي الظَّالِمِينَ",
    "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنْزِلَ إِلَيْكَ وَمَا أُنْزِلَ مِنْ قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ",
    "۞ أَلَمْ تَرَ إِلَى الَّذِينَ خَرَجُوا مِنْ دِيَارِهِمْ وَهُمْ أُلُوفٌ حَذَرَ الْمَوْتِ فَقَالَ لَهُمُ اللَّهُ مُوتُوا ثُمَّ أَحْيَاهُمْ ۚ إِنَّ اللَّهَ لَذُو فَضْلٍ عَلَى النَّاسِ وَلَٰكِنَّ أَكْثَرَ النَّاسِ لَا يَشْكُرُونَ"
   ],
   "a": 2,
   "why": "It is ayah 4 of the surah.",
   "src": "Quran 2:4",
   "itemId": "quran-2-3-next",
   "section": "surah-2",
   "ar": "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-20"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لِلْمَلَائِكَةِ",
    "الْمُهْتَدُونَ",
    "جَادَلْتَنَا",
    "لِيَشْتَرُوا"
   ],
   "a": 0,
   "why": "The ayah reads: وَإِذْ قَالَ رَبُّكَ لِلْمَلَائِكَةِ إِنِّي جَاعِلٌ فِي الْأَرْضِ خَلِيفَةً ۖ قَالُوا أَتَجْعَلُ فِيهَا مَنْ يُفْسِدُ فِيهَا وَيَسْفِكُ الدِّمَاءَ وَنَحْنُ نُسَبِّحُ بِحَمْدِكَ وَنُقَدِّسُ لَكَ ۖ قَالَ إِنِّي أَعْلَمُ مَا لَا تَعْلَمُونَ",
   "src": "Quran 2:30",
   "itemId": "quran-2-30-complete",
   "section": "surah-2",
   "ar": "وَإِذْ قَالَ رَبُّكَ ـــــــ إِنِّي جَاعِلٌ فِي الْأَرْضِ خَلِيفَةً ۖ قَالُوا أَتَجْعَلُ فِيهَا مَنْ يُفْسِدُ فِيهَا وَيَسْفِكُ الدِّمَاءَ وَنَحْنُ نُسَبِّحُ بِحَمْدِكَ وَنُقَدِّسُ لَكَ ۖ قَالَ إِنِّي أَعْلَمُ مَا لَا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-20"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَتَّخِذُونَكَ",
    "أَتُحَاجُّونَنَا",
    "وَأَخَوَاتُكُمْ",
    "الْمَلَائِكَةِ"
   ],
   "a": 3,
   "why": "The ayah reads: وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى الْمَلَائِكَةِ فَقَالَ أَنْبِئُونِي بِأَسْمَاءِ هَٰؤُلَاءِ إِنْ كُنْتُمْ صَادِقِينَ",
   "src": "Quran 2:31",
   "itemId": "quran-2-31-complete",
   "section": "surah-2",
   "ar": "وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى ـــــــ فَقَالَ أَنْبِئُونِي بِأَسْمَاءِ هَٰؤُلَاءِ إِنْ كُنْتُمْ صَادِقِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-20"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَكُنْتُمْ",
    "أَرْبَعَةَ",
    "سُبْحَانَكَ",
    "وَيَصُدَّكُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: قَالُوا سُبْحَانَكَ لَا عِلْمَ لَنَا إِلَّا مَا عَلَّمْتَنَا ۖ إِنَّكَ أَنْتَ الْعَلِيمُ الْحَكِيمُ",
   "src": "Quran 2:32",
   "itemId": "quran-2-32-complete",
   "section": "surah-2",
   "ar": "قَالُوا ـــــــ لَا عِلْمَ لَنَا إِلَّا مَا عَلَّمْتَنَا ۖ إِنَّكَ أَنْتَ الْعَلِيمُ الْحَكِيمُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-20"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَوْلَادِهِمْ",
    "لَأَسْقَيْنَاهُمْ",
    "السَّمَاوَاتِ",
    "وَلَلْآخِرَةُ"
   ],
   "a": 2,
   "why": "The ayah reads: قَالَ يَا آدَمُ أَنْبِئْهُمْ بِأَسْمَائِهِمْ ۖ فَلَمَّا أَنْبَأَهُمْ بِأَسْمَائِهِمْ قَالَ أَلَمْ أَقُلْ لَكُمْ إِنِّي أَعْلَمُ غَيْبَ السَّمَاوَاتِ وَالْأَرْضِ وَأَعْلَمُ مَا تُبْدُونَ وَمَا كُنْتُمْ تَكْتُمُونَ",
   "src": "Quran 2:33",
   "itemId": "quran-2-33-complete",
   "section": "surah-2",
   "ar": "قَالَ يَا آدَمُ أَنْبِئْهُمْ بِأَسْمَائِهِمْ ۖ فَلَمَّا أَنْبَأَهُمْ بِأَسْمَائِهِمْ قَالَ أَلَمْ أَقُلْ لَكُمْ إِنِّي أَعْلَمُ غَيْبَ ـــــــ وَالْأَرْضِ وَأَعْلَمُ مَا تُبْدُونَ وَمَا كُنْتُمْ تَكْتُمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-21"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَلِلرِّجَالِ",
    "لِلْمَلَائِكَةِ",
    "وَيُقِيمُوا",
    "فَارِقُوهُنَّ"
   ],
   "a": 1,
   "why": "The ayah reads: وَإِذْ قُلْنَا لِلْمَلَائِكَةِ اسْجُدُوا لِآدَمَ فَسَجَدُوا إِلَّا إِبْلِيسَ أَبَىٰ وَاسْتَكْبَرَ وَكَانَ مِنَ الْكَافِرِينَ",
   "src": "Quran 2:34",
   "itemId": "quran-2-34-complete",
   "section": "surah-2",
   "ar": "وَإِذْ قُلْنَا ـــــــ اسْجُدُوا لِآدَمَ فَسَجَدُوا إِلَّا إِبْلِيسَ أَبَىٰ وَاسْتَكْبَرَ وَكَانَ مِنَ الْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-21"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِخَازِنِينَ",
    "الظَّالِمِينَ",
    "وَلَيُبَيِّنَنَّ",
    "وَلِيُوَفِّيَهُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: وَقُلْنَا يَا آدَمُ اسْكُنْ أَنْتَ وَزَوْجُكَ الْجَنَّةَ وَكُلَا مِنْهَا رَغَدًا حَيْثُ شِئْتُمَا وَلَا تَقْرَبَا هَٰذِهِ الشَّجَرَةَ فَتَكُونَا مِنَ الظَّالِمِينَ",
   "src": "Quran 2:35",
   "itemId": "quran-2-35-complete",
   "section": "surah-2",
   "ar": "وَقُلْنَا يَا آدَمُ اسْكُنْ أَنْتَ وَزَوْجُكَ الْجَنَّةَ وَكُلَا مِنْهَا رَغَدًا حَيْثُ شِئْتُمَا وَلَا تَقْرَبَا هَٰذِهِ الشَّجَرَةَ فَتَكُونَا مِنَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-21"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لِلْخَبِيثِينَ",
    "بِالْبَيِّنَاتِ",
    "فَأَخْرَجَهُمَا",
    "مُعَذِّبُوهَا"
   ],
   "a": 2,
   "why": "The ayah reads: فَأَزَلَّهُمَا الشَّيْطَانُ عَنْهَا فَأَخْرَجَهُمَا مِمَّا كَانَا فِيهِ ۖ وَقُلْنَا اهْبِطُوا بَعْضُكُمْ لِبَعْضٍ عَدُوٌّ ۖ وَلَكُمْ فِي الْأَرْضِ مُسْتَقَرٌّ وَمَتَاعٌ إِلَىٰ حِينٍ",
   "src": "Quran 2:36",
   "itemId": "quran-2-36-complete",
   "section": "surah-2",
   "ar": "فَأَزَلَّهُمَا الشَّيْطَانُ عَنْهَا ـــــــ مِمَّا كَانَا فِيهِ ۖ وَقُلْنَا اهْبِطُوا بَعْضُكُمْ لِبَعْضٍ عَدُوٌّ ۖ وَلَكُمْ فِي الْأَرْضِ مُسْتَقَرٌّ وَمَتَاعٌ إِلَىٰ حِينٍ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-21"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَسْلَفَتْ",
    "التَّوَّابُ",
    "تُرِيَنِّي",
    "فَجَاءَهَا"
   ],
   "a": 1,
   "why": "The ayah reads: فَتَلَقَّىٰ آدَمُ مِنْ رَبِّهِ كَلِمَاتٍ فَتَابَ عَلَيْهِ ۚ إِنَّهُ هُوَ التَّوَّابُ الرَّحِيمُ",
   "src": "Quran 2:37",
   "itemId": "quran-2-37-complete",
   "section": "surah-2",
   "ar": "فَتَلَقَّىٰ آدَمُ مِنْ رَبِّهِ كَلِمَاتٍ فَتَابَ عَلَيْهِ ۚ إِنَّهُ هُوَ ـــــــ الرَّحِيمُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-21"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَأْتِيَنَّكُمْ",
    "مَغْلُولَةً",
    "كَسَادَهَا",
    "الْمَدِينَةَ"
   ],
   "a": 0,
   "why": "The ayah reads: قُلْنَا اهْبِطُوا مِنْهَا جَمِيعًا ۖ فَإِمَّا يَأْتِيَنَّكُمْ مِنِّي هُدًى فَمَنْ تَبِعَ هُدَايَ فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "src": "Quran 2:38",
   "itemId": "quran-2-38-complete",
   "section": "surah-2",
   "ar": "قُلْنَا اهْبِطُوا مِنْهَا جَمِيعًا ۖ فَإِمَّا ـــــــ مِنِّي هُدًى فَمَنْ تَبِعَ هُدَايَ فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-21"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَانْقَلَبُوا",
    "مُخْتَلِفًا",
    "وَأَتَيْنَاكَ",
    "بِآيَاتِنَا"
   ],
   "a": 3,
   "why": "The ayah reads: وَالَّذِينَ كَفَرُوا وَكَذَّبُوا بِآيَاتِنَا أُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "src": "Quran 2:39",
   "itemId": "quran-2-39-complete",
   "section": "surah-2",
   "ar": "وَالَّذِينَ كَفَرُوا وَكَذَّبُوا ـــــــ أُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-21"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَبِالْآخِرَةِ",
    "أَرْضَعْنَكُمْ",
    "بِالْوَعِيدِ",
    "وَتَأْكُلُونَ"
   ],
   "a": 0,
   "why": "The ayah reads: وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنْزِلَ إِلَيْكَ وَمَا أُنْزِلَ مِنْ قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ",
   "src": "Quran 2:4",
   "itemId": "quran-2-4-complete",
   "section": "surah-2",
   "ar": "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنْزِلَ إِلَيْكَ وَمَا أُنْزِلَ مِنْ قَبْلِكَ ـــــــ هُمْ يُوقِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-21"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "وَلِلْمُطَلَّقَاتِ مَتَاعٌ بِالْمَعْرُوفِ ۖ حَقًّا عَلَى الْمُتَّقِينَ",
    "أَيَوَدُّ أَحَدُكُمْ أَنْ تَكُونَ لَهُ جَنَّةٌ مِنْ نَخِيلٍ وَأَعْنَابٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ لَهُ فِيهَا مِنْ كُلِّ الثَّمَرَاتِ وَأَصَابَهُ الْكِبَرُ وَلَهُ ذُرِّيَّةٌ ضُعَفَاءُ فَأَصَابَهَا إِعْصَارٌ فِيهِ نَارٌ فَاحْتَرَقَتْ ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمُ الْآيَاتِ لَعَلَّكُمْ تَتَفَكَّرُونَ",
    "يَا أَيُّهَا النَّاسُ اعْبُدُوا رَبَّكُمُ الَّذِي خَلَقَكُمْ وَالَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
    "أُولَٰئِكَ عَلَىٰ هُدًى مِنْ رَبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ"
   ],
   "a": 3,
   "why": "It is ayah 5 of the surah.",
   "src": "Quran 2:5",
   "itemId": "quran-2-4-next",
   "section": "surah-2",
   "ar": "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنْزِلَ إِلَيْكَ وَمَا أُنْزِلَ مِنْ قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-21"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَأْخُذُونَهَا",
    "إِسْرَائِيلَ",
    "لِلْإِيمَانِ",
    "فَأَنْسَاهُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: يَا بَنِي إِسْرَائِيلَ اذْكُرُوا نِعْمَتِيَ الَّتِي أَنْعَمْتُ عَلَيْكُمْ وَأَوْفُوا بِعَهْدِي أُوفِ بِعَهْدِكُمْ وَإِيَّايَ فَارْهَبُونِ",
   "src": "Quran 2:40",
   "itemId": "quran-2-40-complete",
   "section": "surah-2",
   "ar": "يَا بَنِي ـــــــ اذْكُرُوا نِعْمَتِيَ الَّتِي أَنْعَمْتُ عَلَيْكُمْ وَأَوْفُوا بِعَهْدِي أُوفِ بِعَهْدِكُمْ وَإِيَّايَ فَارْهَبُونِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-21"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَجُنُودِهِ",
    "وَيُدْخِلَكُمْ",
    "الْعَظِيمَ",
    "وَآمِنُوا"
   ],
   "a": 3,
   "why": "The ayah reads: وَآمِنُوا بِمَا أَنْزَلْتُ مُصَدِّقًا لِمَا مَعَكُمْ وَلَا تَكُونُوا أَوَّلَ كَافِرٍ بِهِ ۖ وَلَا تَشْتَرُوا بِآيَاتِي ثَمَنًا قَلِيلًا وَإِيَّايَ فَاتَّقُونِ",
   "src": "Quran 2:41",
   "itemId": "quran-2-41-complete",
   "section": "surah-2",
   "ar": "ـــــــ بِمَا أَنْزَلْتُ مُصَدِّقًا لِمَا مَعَكُمْ وَلَا تَكُونُوا أَوَّلَ كَافِرٍ بِهِ ۖ وَلَا تَشْتَرُوا بِآيَاتِي ثَمَنًا قَلِيلًا وَإِيَّايَ فَاتَّقُونِ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-22"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "كُتِبَ عَلَيْكُمْ إِذَا حَضَرَ أَحَدَكُمُ الْمَوْتُ إِنْ تَرَكَ خَيْرًا الْوَصِيَّةُ لِلْوَالِدَيْنِ وَالْأَقْرَبِينَ بِالْمَعْرُوفِ ۖ حَقًّا عَلَى الْمُتَّقِينَ",
    "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ",
    "فَإِذَا قَضَيْتُمْ مَنَاسِكَكُمْ فَاذْكُرُوا اللَّهَ كَذِكْرِكُمْ آبَاءَكُمْ أَوْ أَشَدَّ ذِكْرًا ۗ فَمِنَ النَّاسِ مَنْ يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا وَمَا لَهُ فِي الْآخِرَةِ مِنْ خَلَاقٍ",
    "وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنْتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ لِئَلَّا يَكُونَ لِلنَّاسِ عَلَيْكُمْ حُجَّةٌ إِلَّا الَّذِينَ ظَلَمُوا مِنْهُمْ فَلَا تَخْشَوْهُمْ وَاخْشَوْنِي وَلِأُتِمَّ نِعْمَتِي عَلَيْكُمْ وَلَعَلَّكُمْ تَهْتَدُونَ"
   ],
   "a": 1,
   "why": "It is ayah 43 of the surah.",
   "src": "Quran 2:43",
   "itemId": "quran-2-42-next",
   "section": "surah-2",
   "ar": "وَلَا تَلْبِسُوا الْحَقَّ بِالْبَاطِلِ وَتَكْتُمُوا الْحَقَّ وَأَنْتُمْ تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-22"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "وَمِنْ حَيْثُ خَرَجْتَ فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۖ وَإِنَّهُ لَلْحَقُّ مِنْ رَبِّكَ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
    "وَإِنْ طَلَّقْتُمُوهُنَّ مِنْ قَبْلِ أَنْ تَمَسُّوهُنَّ وَقَدْ فَرَضْتُمْ لَهُنَّ فَرِيضَةً فَنِصْفُ مَا فَرَضْتُمْ إِلَّا أَنْ يَعْفُونَ أَوْ يَعْفُوَ الَّذِي بِيَدِهِ عُقْدَةُ النِّكَاحِ ۚ وَأَنْ تَعْفُوا أَقْرَبُ لِلتَّقْوَىٰ ۚ وَلَا تَنْسَوُا الْفَضْلَ بَيْنَكُمْ ۚ إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
    "۞ أَتَأْمُرُونَ النَّاسَ بِالْبِرِّ وَتَنْسَوْنَ أَنْفُسَكُمْ وَأَنْتُمْ تَتْلُونَ الْكِتَابَ ۚ أَفَلَا تَعْقِلُونَ",
    "وَلِكُلٍّ وِجْهَةٌ هُوَ مُوَلِّيهَا ۖ فَاسْتَبِقُوا الْخَيْرَاتِ ۚ أَيْنَ مَا تَكُونُوا يَأْتِ بِكُمُ اللَّهُ جَمِيعًا ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ"
   ],
   "a": 2,
   "why": "It is ayah 44 of the surah.",
   "src": "Quran 2:44",
   "itemId": "quran-2-43-next",
   "section": "surah-2",
   "ar": "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-22"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْأَعْنَاقِ",
    "وَوَهَبْنَا",
    "أَتَأْمُرُونَ",
    "وَعُمْيَانًا"
   ],
   "a": 2,
   "why": "The ayah reads: ۞ أَتَأْمُرُونَ النَّاسَ بِالْبِرِّ وَتَنْسَوْنَ أَنْفُسَكُمْ وَأَنْتُمْ تَتْلُونَ الْكِتَابَ ۚ أَفَلَا تَعْقِلُونَ",
   "src": "Quran 2:44",
   "itemId": "quran-2-44-complete",
   "section": "surah-2",
   "ar": "۞ ـــــــ النَّاسَ بِالْبِرِّ وَتَنْسَوْنَ أَنْفُسَكُمْ وَأَنْتُمْ تَتْلُونَ الْكِتَابَ ۚ أَفَلَا تَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-22"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ",
    "أُحِلَّ لَكُمْ لَيْلَةَ الصِّيَامِ الرَّفَثُ إِلَىٰ نِسَائِكُمْ ۚ هُنَّ لِبَاسٌ لَكُمْ وَأَنْتُمْ لِبَاسٌ لَهُنَّ ۗ عَلِمَ اللَّهُ أَنَّكُمْ كُنْتُمْ تَخْتَانُونَ أَنْفُسَكُمْ فَتَابَ عَلَيْكُمْ وَعَفَا عَنْكُمْ ۖ فَالْآنَ بَاشِرُوهُنَّ وَابْتَغُوا مَا كَتَبَ اللَّهُ لَكُمْ ۚ وَكُلُوا وَاشْرَبُوا حَتَّىٰ يَتَبَيَّنَ لَكُمُ الْخَيْطُ الْأَبْيَضُ مِنَ الْخَيْطِ الْأَسْوَدِ مِنَ الْفَجْرِ ۖ ثُمَّ أَتِمُّوا الصِّيَامَ إِلَى اللَّيْلِ ۚ وَلَا تُبَاشِرُوهُنَّ وَأَنْتُمْ عَاكِفُونَ فِي الْمَسَاجِدِ ۗ تِلْكَ حُدُودُ اللَّهِ فَلَا تَقْرَبُوهَا ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ آيَاتِهِ لِلنَّاسِ لَعَلَّهُمْ يَتَّقُونَ",
    "وَلَنْ تَرْضَىٰ عَنْكَ الْيَهُودُ وَلَا النَّصَارَىٰ حَتَّىٰ تَتَّبِعَ مِلَّتَهُمْ ۗ قُلْ إِنَّ هُدَى اللَّهِ هُوَ الْهُدَىٰ ۗ وَلَئِنِ اتَّبَعْتَ أَهْوَاءَهُمْ بَعْدَ الَّذِي جَاءَكَ مِنَ الْعِلْمِ ۙ مَا لَكَ مِنَ اللَّهِ مِنْ وَلِيٍّ وَلَا نَصِيرٍ",
    "أَلَمْ تَرَ إِلَى الَّذِي حَاجَّ إِبْرَاهِيمَ فِي رَبِّهِ أَنْ آتَاهُ اللَّهُ الْمُلْكَ إِذْ قَالَ إِبْرَاهِيمُ رَبِّيَ الَّذِي يُحْيِي وَيُمِيتُ قَالَ أَنَا أُحْيِي وَأُمِيتُ ۖ قَالَ إِبْرَاهِيمُ فَإِنَّ اللَّهَ يَأْتِي بِالشَّمْسِ مِنَ الْمَشْرِقِ فَأْتِ بِهَا مِنَ الْمَغْرِبِ فَبُهِتَ الَّذِي كَفَرَ ۗ وَاللَّهُ لَا يَهْدِي الْقَوْمَ الظَّالِمِينَ"
   ],
   "a": 0,
   "why": "It is ayah 45 of the surah.",
   "src": "Quran 2:45",
   "itemId": "quran-2-44-next",
   "section": "surah-2",
   "ar": "۞ أَتَأْمُرُونَ النَّاسَ بِالْبِرِّ وَتَنْسَوْنَ أَنْفُسَكُمْ وَأَنْتُمْ تَتْلُونَ الْكِتَابَ ۚ أَفَلَا تَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-22"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "الَّذِينَ يَظُنُّونَ أَنَّهُمْ مُلَاقُو رَبِّهِمْ وَأَنَّهُمْ إِلَيْهِ رَاجِعُونَ",
    "فَبَدَّلَ الَّذِينَ ظَلَمُوا قَوْلًا غَيْرَ الَّذِي قِيلَ لَهُمْ فَأَنْزَلْنَا عَلَى الَّذِينَ ظَلَمُوا رِجْزًا مِنَ السَّمَاءِ بِمَا كَانُوا يَفْسُقُونَ",
    "وَقَالُوا كُونُوا هُودًا أَوْ نَصَارَىٰ تَهْتَدُوا ۗ قُلْ بَلْ مِلَّةَ إِبْرَاهِيمَ حَنِيفًا ۖ وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    "ثُمَّ عَفَوْنَا عَنْكُمْ مِنْ بَعْدِ ذَٰلِكَ لَعَلَّكُمْ تَشْكُرُونَ"
   ],
   "a": 0,
   "why": "It is ayah 46 of the surah.",
   "src": "Quran 2:46",
   "itemId": "quran-2-45-next",
   "section": "surah-2",
   "ar": "وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى الْخَاشِعِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-22"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "مَنْ ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً ۚ وَاللَّهُ يَقْبِضُ وَيَبْسُطُ وَإِلَيْهِ تُرْجَعُونَ",
    "يَا بَنِي إِسْرَائِيلَ اذْكُرُوا نِعْمَتِيَ الَّتِي أَنْعَمْتُ عَلَيْكُمْ وَأَنِّي فَضَّلْتُكُمْ عَلَى الْعَالَمِينَ",
    "وَآمِنُوا بِمَا أَنْزَلْتُ مُصَدِّقًا لِمَا مَعَكُمْ وَلَا تَكُونُوا أَوَّلَ كَافِرٍ بِهِ ۖ وَلَا تَشْتَرُوا بِآيَاتِي ثَمَنًا قَلِيلًا وَإِيَّايَ فَاتَّقُونِ",
    "وَأَنْفِقُوا فِي سَبِيلِ اللَّهِ وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ ۛ وَأَحْسِنُوا ۛ إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ"
   ],
   "a": 1,
   "why": "It is ayah 47 of the surah.",
   "src": "Quran 2:47",
   "itemId": "quran-2-46-next",
   "section": "surah-2",
   "ar": "الَّذِينَ يَظُنُّونَ أَنَّهُمْ مُلَاقُو رَبِّهِمْ وَأَنَّهُمْ إِلَيْهِ رَاجِعُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-22"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "تَرْجِعُونَهَا",
    "بِالسَّاهِرَةِ",
    "وَمَتَّعْنَاهُمْ",
    "الْعَالَمِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: يَا بَنِي إِسْرَائِيلَ اذْكُرُوا نِعْمَتِيَ الَّتِي أَنْعَمْتُ عَلَيْكُمْ وَأَنِّي فَضَّلْتُكُمْ عَلَى الْعَالَمِينَ",
   "src": "Quran 2:47",
   "itemId": "quran-2-47-complete",
   "section": "surah-2",
   "ar": "يَا بَنِي إِسْرَائِيلَ اذْكُرُوا نِعْمَتِيَ الَّتِي أَنْعَمْتُ عَلَيْكُمْ وَأَنِّي فَضَّلْتُكُمْ عَلَى ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-22"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِالْقَلَمِ",
    "بِمُعَذَّبِينَ",
    "عِنْدَهُمْ",
    "وَاتَّقُوا"
   ],
   "a": 3,
   "why": "The ayah reads: وَاتَّقُوا يَوْمًا لَا تَجْزِي نَفْسٌ عَنْ نَفْسٍ شَيْئًا وَلَا يُقْبَلُ مِنْهَا شَفَاعَةٌ وَلَا يُؤْخَذُ مِنْهَا عَدْلٌ وَلَا هُمْ يُنْصَرُونَ",
   "src": "Quran 2:48",
   "itemId": "quran-2-48-complete",
   "section": "surah-2",
   "ar": "ـــــــ يَوْمًا لَا تَجْزِي نَفْسٌ عَنْ نَفْسٍ شَيْئًا وَلَا يُقْبَلُ مِنْهَا شَفَاعَةٌ وَلَا يُؤْخَذُ مِنْهَا عَدْلٌ وَلَا هُمْ يُنْصَرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-22"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَدْعُونَنِي",
    "وَأَنْبَتْنَا",
    "الطُّوفَانُ",
    "يَسُومُونَكُمْ"
   ],
   "a": 3,
   "why": "The ayah reads: وَإِذْ نَجَّيْنَاكُمْ مِنْ آلِ فِرْعَوْنَ يَسُومُونَكُمْ سُوءَ الْعَذَابِ يُذَبِّحُونَ أَبْنَاءَكُمْ وَيَسْتَحْيُونَ نِسَاءَكُمْ ۚ وَفِي ذَٰلِكُمْ بَلَاءٌ مِنْ رَبِّكُمْ عَظِيمٌ",
   "src": "Quran 2:49",
   "itemId": "quran-2-49-complete",
   "section": "surah-2",
   "ar": "وَإِذْ نَجَّيْنَاكُمْ مِنْ آلِ فِرْعَوْنَ ـــــــ سُوءَ الْعَذَابِ يُذَبِّحُونَ أَبْنَاءَكُمْ وَيَسْتَحْيُونَ نِسَاءَكُمْ ۚ وَفِي ذَٰلِكُمْ بَلَاءٌ مِنْ رَبِّكُمْ عَظِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-22"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "وَمَثَلُ الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ وَتَثْبِيتًا مِنْ أَنْفُسِهِمْ كَمَثَلِ جَنَّةٍ بِرَبْوَةٍ أَصَابَهَا وَابِلٌ فَآتَتْ أُكُلَهَا ضِعْفَيْنِ فَإِنْ لَمْ يُصِبْهَا وَابِلٌ فَطَلٌّ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ",
    "قُلْ مَنْ كَانَ عَدُوًّا لِجِبْرِيلَ فَإِنَّهُ نَزَّلَهُ عَلَىٰ قَلْبِكَ بِإِذْنِ اللَّهِ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَهُدًى وَبُشْرَىٰ لِلْمُؤْمِنِينَ",
    "إِنَّ الَّذِينَ كَفَرُوا سَوَاءٌ عَلَيْهِمْ أَأَنْذَرْتَهُمْ أَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُونَ",
    "أَمْ تَقُولُونَ إِنَّ إِبْرَاهِيمَ وَإِسْمَاعِيلَ وَإِسْحَاقَ وَيَعْقُوبَ وَالْأَسْبَاطَ كَانُوا هُودًا أَوْ نَصَارَىٰ ۗ قُلْ أَأَنْتُمْ أَعْلَمُ أَمِ اللَّهُ ۗ وَمَنْ أَظْلَمُ مِمَّنْ كَتَمَ شَهَادَةً عِنْدَهُ مِنَ اللَّهِ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ"
   ],
   "a": 2,
   "why": "It is ayah 6 of the surah.",
   "src": "Quran 2:6",
   "itemId": "quran-2-5-next",
   "section": "surah-2",
   "ar": "أُولَٰئِكَ عَلَىٰ هُدًى مِنْ رَبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-23"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "وَإِذْ قَتَلْتُمْ نَفْسًا فَادَّارَأْتُمْ فِيهَا ۖ وَاللَّهُ مُخْرِجٌ مَا كُنْتُمْ تَكْتُمُونَ",
    "وَإِذْ وَاعَدْنَا مُوسَىٰ أَرْبَعِينَ لَيْلَةً ثُمَّ اتَّخَذْتُمُ الْعِجْلَ مِنْ بَعْدِهِ وَأَنْتُمْ ظَالِمُونَ",
    "وَإِنْ كُنْتُمْ فِي رَيْبٍ مِمَّا نَزَّلْنَا عَلَىٰ عَبْدِنَا فَأْتُوا بِسُورَةٍ مِنْ مِثْلِهِ وَادْعُوا شُهَدَاءَكُمْ مِنْ دُونِ اللَّهِ إِنْ كُنْتُمْ صَادِقِينَ",
    "يَمْحَقُ اللَّهُ الرِّبَا وَيُرْبِي الصَّدَقَاتِ ۗ وَاللَّهُ لَا يُحِبُّ كُلَّ كَفَّارٍ أَثِيمٍ"
   ],
   "a": 1,
   "why": "It is ayah 51 of the surah.",
   "src": "Quran 2:51",
   "itemId": "quran-2-50-next",
   "section": "surah-2",
   "ar": "وَإِذْ فَرَقْنَا بِكُمُ الْبَحْرَ فَأَنْجَيْنَاكُمْ وَأَغْرَقْنَا آلَ فِرْعَوْنَ وَأَنْتُمْ تَنْظُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-23"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْحَسَنَةِ",
    "وَيُعَذِّبَ",
    "جِمَالَتٌ",
    "وَاعَدْنَا"
   ],
   "a": 3,
   "why": "The ayah reads: وَإِذْ وَاعَدْنَا مُوسَىٰ أَرْبَعِينَ لَيْلَةً ثُمَّ اتَّخَذْتُمُ الْعِجْلَ مِنْ بَعْدِهِ وَأَنْتُمْ ظَالِمُونَ",
   "src": "Quran 2:51",
   "itemId": "quran-2-51-complete",
   "section": "surah-2",
   "ar": "وَإِذْ ـــــــ مُوسَىٰ أَرْبَعِينَ لَيْلَةً ثُمَّ اتَّخَذْتُمُ الْعِجْلَ مِنْ بَعْدِهِ وَأَنْتُمْ ظَالِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-23"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "يَا بَنِي إِسْرَائِيلَ اذْكُرُوا نِعْمَتِيَ الَّتِي أَنْعَمْتُ عَلَيْكُمْ وَأَنِّي فَضَّلْتُكُمْ عَلَى الْعَالَمِينَ",
    "إِذْ تَبَرَّأَ الَّذِينَ اتُّبِعُوا مِنَ الَّذِينَ اتَّبَعُوا وَرَأَوُا الْعَذَابَ وَتَقَطَّعَتْ بِهِمُ الْأَسْبَابُ",
    "أَيَوَدُّ أَحَدُكُمْ أَنْ تَكُونَ لَهُ جَنَّةٌ مِنْ نَخِيلٍ وَأَعْنَابٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ لَهُ فِيهَا مِنْ كُلِّ الثَّمَرَاتِ وَأَصَابَهُ الْكِبَرُ وَلَهُ ذُرِّيَّةٌ ضُعَفَاءُ فَأَصَابَهَا إِعْصَارٌ فِيهِ نَارٌ فَاحْتَرَقَتْ ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمُ الْآيَاتِ لَعَلَّكُمْ تَتَفَكَّرُونَ",
    "ثُمَّ عَفَوْنَا عَنْكُمْ مِنْ بَعْدِ ذَٰلِكَ لَعَلَّكُمْ تَشْكُرُونَ"
   ],
   "a": 3,
   "why": "It is ayah 52 of the surah.",
   "src": "Quran 2:52",
   "itemId": "quran-2-51-next",
   "section": "surah-2",
   "ar": "وَإِذْ وَاعَدْنَا مُوسَىٰ أَرْبَعِينَ لَيْلَةً ثُمَّ اتَّخَذْتُمُ الْعِجْلَ مِنْ بَعْدِهِ وَأَنْتُمْ ظَالِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-23"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الضَّلَالَةَ بِالْهُدَىٰ وَالْعَذَابَ بِالْمَغْفِرَةِ ۚ فَمَا أَصْبَرَهُمْ عَلَى النَّارِ",
    "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُبْطِلُوا صَدَقَاتِكُمْ بِالْمَنِّ وَالْأَذَىٰ كَالَّذِي يُنْفِقُ مَالَهُ رِئَاءَ النَّاسِ وَلَا يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ ۖ فَمَثَلُهُ كَمَثَلِ صَفْوَانٍ عَلَيْهِ تُرَابٌ فَأَصَابَهُ وَابِلٌ فَتَرَكَهُ صَلْدًا ۖ لَا يَقْدِرُونَ عَلَىٰ شَيْءٍ مِمَّا كَسَبُوا ۗ وَاللَّهُ لَا يَهْدِي الْقَوْمَ الْكَافِرِينَ",
    "وَإِذْ آتَيْنَا مُوسَى الْكِتَابَ وَالْفُرْقَانَ لَعَلَّكُمْ تَهْتَدُونَ",
    "وَمِنْهُمْ مَنْ يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ"
   ],
   "a": 2,
   "why": "It is ayah 53 of the surah.",
   "src": "Quran 2:53",
   "itemId": "quran-2-52-next",
   "section": "surah-2",
   "ar": "ثُمَّ عَفَوْنَا عَنْكُمْ مِنْ بَعْدِ ذَٰلِكَ لَعَلَّكُمْ تَشْكُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-23"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْأَسْبَاطَ",
    "إِسْمَاعِيلَ",
    "بِاتِّخَاذِكُمُ",
    "لِيُدْحِضُوا"
   ],
   "a": 2,
   "why": "The ayah reads: وَإِذْ قَالَ مُوسَىٰ لِقَوْمِهِ يَا قَوْمِ إِنَّكُمْ ظَلَمْتُمْ أَنْفُسَكُمْ بِاتِّخَاذِكُمُ الْعِجْلَ فَتُوبُوا إِلَىٰ بَارِئِكُمْ فَاقْتُلُوا أَنْفُسَكُمْ ذَٰلِكُمْ خَيْرٌ لَكُمْ عِنْدَ بَارِئِكُمْ فَتَابَ عَلَيْكُمْ ۚ إِنَّهُ هُوَ التَّوَّابُ الرَّحِيمُ",
   "src": "Quran 2:54",
   "itemId": "quran-2-54-complete",
   "section": "surah-2",
   "ar": "وَإِذْ قَالَ مُوسَىٰ لِقَوْمِهِ يَا قَوْمِ إِنَّكُمْ ظَلَمْتُمْ أَنْفُسَكُمْ ـــــــ الْعِجْلَ فَتُوبُوا إِلَىٰ بَارِئِكُمْ فَاقْتُلُوا أَنْفُسَكُمْ ذَٰلِكُمْ خَيْرٌ لَكُمْ عِنْدَ بَارِئِكُمْ فَتَابَ عَلَيْكُمْ ۚ إِنَّهُ هُوَ التَّوَّابُ الرَّحِيمُ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-23"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لِيَتَفَقَّهُوا",
    "فَأَخَذَتْكُمُ",
    "فَارْتَدَّا",
    "فَانْهَارَ"
   ],
   "a": 1,
   "why": "The ayah reads: وَإِذْ قُلْتُمْ يَا مُوسَىٰ لَنْ نُؤْمِنَ لَكَ حَتَّىٰ نَرَى اللَّهَ جَهْرَةً فَأَخَذَتْكُمُ الصَّاعِقَةُ وَأَنْتُمْ تَنْظُرُونَ",
   "src": "Quran 2:55",
   "itemId": "quran-2-55-complete",
   "section": "surah-2",
   "ar": "وَإِذْ قُلْتُمْ يَا مُوسَىٰ لَنْ نُؤْمِنَ لَكَ حَتَّىٰ نَرَى اللَّهَ جَهْرَةً ـــــــ الصَّاعِقَةُ وَأَنْتُمْ تَنْظُرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-23"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْأُمُورِ",
    "وَأَنْزَلْنَا",
    "يَرْقُبُوا",
    "مُسْتَنْفِرَةٌ"
   ],
   "a": 1,
   "why": "The ayah reads: وَظَلَّلْنَا عَلَيْكُمُ الْغَمَامَ وَأَنْزَلْنَا عَلَيْكُمُ الْمَنَّ وَالسَّلْوَىٰ ۖ كُلُوا مِنْ طَيِّبَاتِ مَا رَزَقْنَاكُمْ ۖ وَمَا ظَلَمُونَا وَلَٰكِنْ كَانُوا أَنْفُسَهُمْ يَظْلِمُونَ",
   "src": "Quran 2:57",
   "itemId": "quran-2-57-complete",
   "section": "surah-2",
   "ar": "وَظَلَّلْنَا عَلَيْكُمُ الْغَمَامَ ـــــــ عَلَيْكُمُ الْمَنَّ وَالسَّلْوَىٰ ۖ كُلُوا مِنْ طَيِّبَاتِ مَا رَزَقْنَاكُمْ ۖ وَمَا ظَلَمُونَا وَلَٰكِنْ كَانُوا أَنْفُسَهُمْ يَظْلِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-23"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يُخْرِجَاكُمْ",
    "وَاصْبِرُوا",
    "الْمُحْسِنِينَ",
    "وَلَأُضِلَّنَّهُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: وَإِذْ قُلْنَا ادْخُلُوا هَٰذِهِ الْقَرْيَةَ فَكُلُوا مِنْهَا حَيْثُ شِئْتُمْ رَغَدًا وَادْخُلُوا الْبَابَ سُجَّدًا وَقُولُوا حِطَّةٌ نَغْفِرْ لَكُمْ خَطَايَاكُمْ ۚ وَسَنَزِيدُ الْمُحْسِنِينَ",
   "src": "Quran 2:58",
   "itemId": "quran-2-58-complete",
   "section": "surah-2",
   "ar": "وَإِذْ قُلْنَا ادْخُلُوا هَٰذِهِ الْقَرْيَةَ فَكُلُوا مِنْهَا حَيْثُ شِئْتُمْ رَغَدًا وَادْخُلُوا الْبَابَ سُجَّدًا وَقُولُوا حِطَّةٌ نَغْفِرْ لَكُمْ خَطَايَاكُمْ ۚ وَسَنَزِيدُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-23"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَأَنْزَلْنَا",
    "مُنْقَلِبُونَ",
    "يَتَوَارَىٰ",
    "بِالْمَرْحَمَةِ"
   ],
   "a": 0,
   "why": "The ayah reads: فَبَدَّلَ الَّذِينَ ظَلَمُوا قَوْلًا غَيْرَ الَّذِي قِيلَ لَهُمْ فَأَنْزَلْنَا عَلَى الَّذِينَ ظَلَمُوا رِجْزًا مِنَ السَّمَاءِ بِمَا كَانُوا يَفْسُقُونَ",
   "src": "Quran 2:59",
   "itemId": "quran-2-59-complete",
   "section": "surah-2",
   "ar": "فَبَدَّلَ الَّذِينَ ظَلَمُوا قَوْلًا غَيْرَ الَّذِي قِيلَ لَهُمْ ـــــــ عَلَى الَّذِينَ ظَلَمُوا رِجْزًا مِنَ السَّمَاءِ بِمَا كَانُوا يَفْسُقُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-23"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَقْدَامَنَا",
    "لِلْمُشْرِكِينَ",
    "وَآبَاؤُكُمْ",
    "أَأَنْذَرْتَهُمْ"
   ],
   "a": 3,
   "why": "The ayah reads: إِنَّ الَّذِينَ كَفَرُوا سَوَاءٌ عَلَيْهِمْ أَأَنْذَرْتَهُمْ أَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُونَ",
   "src": "Quran 2:6",
   "itemId": "quran-2-6-complete",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ كَفَرُوا سَوَاءٌ عَلَيْهِمْ ـــــــ أَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-24"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَانْفَجَرَتْ",
    "يَخِصِّمُونَ",
    "أَوْرَثْنَا",
    "لَيَكُونُنَّ"
   ],
   "a": 0,
   "why": "The ayah reads: ۞ وَإِذِ اسْتَسْقَىٰ مُوسَىٰ لِقَوْمِهِ فَقُلْنَا اضْرِبْ بِعَصَاكَ الْحَجَرَ ۖ فَانْفَجَرَتْ مِنْهُ اثْنَتَا عَشْرَةَ عَيْنًا ۖ قَدْ عَلِمَ كُلُّ أُنَاسٍ مَشْرَبَهُمْ ۖ كُلُوا وَاشْرَبُوا مِنْ رِزْقِ اللَّهِ وَلَا تَعْثَوْا فِي الْأَرْضِ مُفْسِدِينَ",
   "src": "Quran 2:60",
   "itemId": "quran-2-60-complete",
   "section": "surah-2",
   "ar": "۞ وَإِذِ اسْتَسْقَىٰ مُوسَىٰ لِقَوْمِهِ فَقُلْنَا اضْرِبْ بِعَصَاكَ الْحَجَرَ ۖ ـــــــ مِنْهُ اثْنَتَا عَشْرَةَ عَيْنًا ۖ قَدْ عَلِمَ كُلُّ أُنَاسٍ مَشْرَبَهُمْ ۖ كُلُوا وَاشْرَبُوا مِنْ رِزْقِ اللَّهِ وَلَا تَعْثَوْا فِي الْأَرْضِ مُفْسِدِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-24"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَاسْتَمْتَعْتُمْ",
    "أَتُحَاجُّونَنَا",
    "أَتَسْتَبْدِلُونَ",
    "الْمُسْتَهْزِئِينَ"
   ],
   "a": 2,
   "why": "The ayah reads: وَإِذْ قُلْتُمْ يَا مُوسَىٰ لَنْ نَصْبِرَ عَلَىٰ طَعَامٍ وَاحِدٍ فَادْعُ لَنَا رَبَّكَ يُخْرِجْ لَنَا مِمَّا تُنْبِتُ الْأَرْضُ مِنْ بَقْلِهَا وَقِثَّائِهَا وَفُومِهَا وَعَدَسِهَا وَبَصَلِهَا ۖ قَالَ أَتَسْتَبْدِلُونَ الَّذِي هُوَ أَدْنَىٰ بِالَّذِي هُوَ خَيْرٌ ۚ اهْبِطُوا مِصْرًا فَإِنَّ لَكُمْ مَا سَأَلْتُمْ ۗ وَضُرِبَتْ عَلَيْهِمُ الذِّلَّةُ وَالْمَسْكَنَةُ وَبَاءُوا بِغَضَبٍ مِنَ اللَّهِ ۗ ذَٰلِكَ بِأَنَّهُمْ كَانُوا يَكْفُرُونَ بِآيَاتِ اللَّهِ وَيَقْتُلُونَ النَّبِيِّينَ بِغَيْرِ الْحَقِّ ۗ ذَٰلِكَ بِمَا عَصَوْا وَكَانُوا يَعْتَدُونَ",
   "src": "Quran 2:61",
   "itemId": "quran-2-61-complete",
   "section": "surah-2",
   "ar": "وَإِذْ قُلْتُمْ يَا مُوسَىٰ لَنْ نَصْبِرَ عَلَىٰ طَعَامٍ وَاحِدٍ فَادْعُ لَنَا رَبَّكَ يُخْرِجْ لَنَا مِمَّا تُنْبِتُ الْأَرْضُ مِنْ بَقْلِهَا وَقِثَّائِهَا وَفُومِهَا وَعَدَسِهَا وَبَصَلِهَا ۖ قَالَ ـــــــ الَّذِي هُوَ أَدْنَىٰ بِالَّذِي هُوَ خَيْرٌ ۚ اهْبِطُوا مِصْرًا فَإِنَّ لَكُمْ مَا سَأَلْتُمْ ۗ وَضُرِبَتْ عَلَيْهِمُ الذِّلَّةُ وَالْمَسْكَنَةُ وَبَاءُوا بِغَضَبٍ مِنَ اللَّهِ ۗ ذَٰلِكَ بِأَنَّهُمْ كَانُوا يَكْفُرُونَ بِآيَاتِ اللَّهِ وَيَقْتُلُونَ النَّبِيِّينَ بِغَيْرِ الْحَقِّ ۗ ذَٰلِكَ بِمَا عَصَوْا وَكَانُوا يَعْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-24"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَذُرِّيَّاتِهِمْ",
    "وَالصَّابِئِينَ",
    "وَلِلْمُطَلَّقَاتِ",
    "وَأَتْرَفْنَاهُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: إِنَّ الَّذِينَ آمَنُوا وَالَّذِينَ هَادُوا وَالنَّصَارَىٰ وَالصَّابِئِينَ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَعَمِلَ صَالِحًا فَلَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "src": "Quran 2:62",
   "itemId": "quran-2-62-complete",
   "section": "surah-2",
   "ar": "إِنَّ الَّذِينَ آمَنُوا وَالَّذِينَ هَادُوا وَالنَّصَارَىٰ ـــــــ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَعَمِلَ صَالِحًا فَلَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-24"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "السَّفِينَةِ",
    "لَمَرْدُودُونَ",
    "مِيثَاقَكُمْ",
    "وَمَنَافِعُ"
   ],
   "a": 2,
   "why": "The ayah reads: وَإِذْ أَخَذْنَا مِيثَاقَكُمْ وَرَفَعْنَا فَوْقَكُمُ الطُّورَ خُذُوا مَا آتَيْنَاكُمْ بِقُوَّةٍ وَاذْكُرُوا مَا فِيهِ لَعَلَّكُمْ تَتَّقُونَ",
   "src": "Quran 2:63",
   "itemId": "quran-2-63-complete",
   "section": "surah-2",
   "ar": "وَإِذْ أَخَذْنَا ـــــــ وَرَفَعْنَا فَوْقَكُمُ الطُّورَ خُذُوا مَا آتَيْنَاكُمْ بِقُوَّةٍ وَاذْكُرُوا مَا فِيهِ لَعَلَّكُمْ تَتَّقُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-24"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "تَسْتَعْجِلُونَ",
    "الْخَاسِرِينَ",
    "الْأَمْثَالُ",
    "الطَّاغُوتُ"
   ],
   "a": 1,
   "why": "The ayah reads: ثُمَّ تَوَلَّيْتُمْ مِنْ بَعْدِ ذَٰلِكَ ۖ فَلَوْلَا فَضْلُ اللَّهِ عَلَيْكُمْ وَرَحْمَتُهُ لَكُنْتُمْ مِنَ الْخَاسِرِينَ",
   "src": "Quran 2:64",
   "itemId": "quran-2-64-complete",
   "section": "surah-2",
   "ar": "ثُمَّ تَوَلَّيْتُمْ مِنْ بَعْدِ ذَٰلِكَ ۖ فَلَوْلَا فَضْلُ اللَّهِ عَلَيْكُمْ وَرَحْمَتُهُ لَكُنْتُمْ مِنَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-24"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "اعْتَدَوْا",
    "اتَّبَعُوكَ",
    "الْمَشْأَمَةِ",
    "أُخْرِجْتُمْ"
   ],
   "a": 0,
   "why": "The ayah reads: وَلَقَدْ عَلِمْتُمُ الَّذِينَ اعْتَدَوْا مِنْكُمْ فِي السَّبْتِ فَقُلْنَا لَهُمْ كُونُوا قِرَدَةً خَاسِئِينَ",
   "src": "Quran 2:65",
   "itemId": "quran-2-65-complete",
   "section": "surah-2",
   "ar": "وَلَقَدْ عَلِمْتُمُ الَّذِينَ ـــــــ مِنْكُمْ فِي السَّبْتِ فَقُلْنَا لَهُمْ كُونُوا قِرَدَةً خَاسِئِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-24"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "فَجَعَلْنَاهَا نَكَالًا لِمَا بَيْنَ يَدَيْهَا وَمَا خَلْفَهَا وَمَوْعِظَةً لِلْمُتَّقِينَ",
    "فَإِذَا قَضَيْتُمْ مَنَاسِكَكُمْ فَاذْكُرُوا اللَّهَ كَذِكْرِكُمْ آبَاءَكُمْ أَوْ أَشَدَّ ذِكْرًا ۗ فَمِنَ النَّاسِ مَنْ يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا وَمَا لَهُ فِي الْآخِرَةِ مِنْ خَلَاقٍ",
    "بَلَىٰ مَنْ أَسْلَمَ وَجْهَهُ لِلَّهِ وَهُوَ مُحْسِنٌ فَلَهُ أَجْرُهُ عِنْدَ رَبِّهِ وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
    "يَا أَيُّهَا الَّذِينَ آمَنُوا أَنْفِقُوا مِمَّا رَزَقْنَاكُمْ مِنْ قَبْلِ أَنْ يَأْتِيَ يَوْمٌ لَا بَيْعٌ فِيهِ وَلَا خُلَّةٌ وَلَا شَفَاعَةٌ ۗ وَالْكَافِرُونَ هُمُ الظَّالِمُونَ"
   ],
   "a": 0,
   "why": "It is ayah 66 of the surah.",
   "src": "Quran 2:66",
   "itemId": "quran-2-65-next",
   "section": "surah-2",
   "ar": "وَلَقَدْ عَلِمْتُمُ الَّذِينَ اعْتَدَوْا مِنْكُمْ فِي السَّبْتِ فَقُلْنَا لَهُمْ كُونُوا قِرَدَةً خَاسِئِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-24"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَبْصَارُنَا",
    "الْجَاهِلِينَ",
    "فَاجْلِدُوا",
    "طُغْيَانِهِمْ"
   ],
   "a": 1,
   "why": "The ayah reads: وَإِذْ قَالَ مُوسَىٰ لِقَوْمِهِ إِنَّ اللَّهَ يَأْمُرُكُمْ أَنْ تَذْبَحُوا بَقَرَةً ۖ قَالُوا أَتَتَّخِذُنَا هُزُوًا ۖ قَالَ أَعُوذُ بِاللَّهِ أَنْ أَكُونَ مِنَ الْجَاهِلِينَ",
   "src": "Quran 2:67",
   "itemId": "quran-2-67-complete",
   "section": "surah-2",
   "ar": "وَإِذْ قَالَ مُوسَىٰ لِقَوْمِهِ إِنَّ اللَّهَ يَأْمُرُكُمْ أَنْ تَذْبَحُوا بَقَرَةً ۖ قَالُوا أَتَتَّخِذُنَا هُزُوًا ۖ قَالَ أَعُوذُ بِاللَّهِ أَنْ أَكُونَ مِنَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-24"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْأَعْمَىٰ",
    "الْفَجَرَةُ",
    "فَافْعَلُوا",
    "وَقِيَامًا"
   ],
   "a": 2,
   "why": "The ayah reads: قَالُوا ادْعُ لَنَا رَبَّكَ يُبَيِّنْ لَنَا مَا هِيَ ۚ قَالَ إِنَّهُ يَقُولُ إِنَّهَا بَقَرَةٌ لَا فَارِضٌ وَلَا بِكْرٌ عَوَانٌ بَيْنَ ذَٰلِكَ ۖ فَافْعَلُوا مَا تُؤْمَرُونَ",
   "src": "Quran 2:68",
   "itemId": "quran-2-68-complete",
   "section": "surah-2",
   "ar": "قَالُوا ادْعُ لَنَا رَبَّكَ يُبَيِّنْ لَنَا مَا هِيَ ۚ قَالَ إِنَّهُ يَقُولُ إِنَّهَا بَقَرَةٌ لَا فَارِضٌ وَلَا بِكْرٌ عَوَانٌ بَيْنَ ذَٰلِكَ ۖ ـــــــ مَا تُؤْمَرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-24"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "النَّاظِرِينَ",
    "اسْتَطَاعُوا",
    "وَنَصَرْنَاهُمْ",
    "وَأَصْلَحُوا"
   ],
   "a": 0,
   "why": "The ayah reads: قَالُوا ادْعُ لَنَا رَبَّكَ يُبَيِّنْ لَنَا مَا لَوْنُهَا ۚ قَالَ إِنَّهُ يَقُولُ إِنَّهَا بَقَرَةٌ صَفْرَاءُ فَاقِعٌ لَوْنُهَا تَسُرُّ النَّاظِرِينَ",
   "src": "Quran 2:69",
   "itemId": "quran-2-69-complete",
   "section": "surah-2",
   "ar": "قَالُوا ادْعُ لَنَا رَبَّكَ يُبَيِّنْ لَنَا مَا لَوْنُهَا ۚ قَالَ إِنَّهُ يَقُولُ إِنَّهَا بَقَرَةٌ صَفْرَاءُ فَاقِعٌ لَوْنُهَا تَسُرُّ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-25"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَبْصَارِهِمْ",
    "يَتَّخِذُوا",
    "وَشُرَكَاءَكُمْ",
    "الْأَبْرَارَ"
   ],
   "a": 0,
   "why": "The ayah reads: خَتَمَ اللَّهُ عَلَىٰ قُلُوبِهِمْ وَعَلَىٰ سَمْعِهِمْ ۖ وَعَلَىٰ أَبْصَارِهِمْ غِشَاوَةٌ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ",
   "src": "Quran 2:7",
   "itemId": "quran-2-7-complete",
   "section": "surah-2",
   "ar": "خَتَمَ اللَّهُ عَلَىٰ قُلُوبِهِمْ وَعَلَىٰ سَمْعِهِمْ ۖ وَعَلَىٰ ـــــــ غِشَاوَةٌ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-25"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَثِقَالًا",
    "يَسْتَصْرِخُهُ",
    "تُوعَظُونَ",
    "لَمُهْتَدُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: قَالُوا ادْعُ لَنَا رَبَّكَ يُبَيِّنْ لَنَا مَا هِيَ إِنَّ الْبَقَرَ تَشَابَهَ عَلَيْنَا وَإِنَّا إِنْ شَاءَ اللَّهُ لَمُهْتَدُونَ",
   "src": "Quran 2:70",
   "itemId": "quran-2-70-complete",
   "section": "surah-2",
   "ar": "قَالُوا ادْعُ لَنَا رَبَّكَ يُبَيِّنْ لَنَا مَا هِيَ إِنَّ الْبَقَرَ تَشَابَهَ عَلَيْنَا وَإِنَّا إِنْ شَاءَ اللَّهُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-25"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يُرِيكُمُوهُمْ",
    "يَلْتَقِيَانِ",
    "فَذَبَحُوهَا",
    "السَّبِيلَا"
   ],
   "a": 2,
   "why": "The ayah reads: قَالَ إِنَّهُ يَقُولُ إِنَّهَا بَقَرَةٌ لَا ذَلُولٌ تُثِيرُ الْأَرْضَ وَلَا تَسْقِي الْحَرْثَ مُسَلَّمَةٌ لَا شِيَةَ فِيهَا ۚ قَالُوا الْآنَ جِئْتَ بِالْحَقِّ ۚ فَذَبَحُوهَا وَمَا كَادُوا يَفْعَلُونَ",
   "src": "Quran 2:71",
   "itemId": "quran-2-71-complete",
   "section": "surah-2",
   "ar": "قَالَ إِنَّهُ يَقُولُ إِنَّهَا بَقَرَةٌ لَا ذَلُولٌ تُثِيرُ الْأَرْضَ وَلَا تَسْقِي الْحَرْثَ مُسَلَّمَةٌ لَا شِيَةَ فِيهَا ۚ قَالُوا الْآنَ جِئْتَ بِالْحَقِّ ۚ ـــــــ وَمَا كَادُوا يَفْعَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-25"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَاتَّبِعُونِ",
    "وَلِيَرْضَوْهُ",
    "فَادَّارَأْتُمْ",
    "لِيُؤْمِنُوا"
   ],
   "a": 2,
   "why": "The ayah reads: وَإِذْ قَتَلْتُمْ نَفْسًا فَادَّارَأْتُمْ فِيهَا ۖ وَاللَّهُ مُخْرِجٌ مَا كُنْتُمْ تَكْتُمُونَ",
   "src": "Quran 2:72",
   "itemId": "quran-2-72-complete",
   "section": "surah-2",
   "ar": "وَإِذْ قَتَلْتُمْ نَفْسًا ـــــــ فِيهَا ۖ وَاللَّهُ مُخْرِجٌ مَا كُنْتُمْ تَكْتُمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-25"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "فَقُلْنَا اضْرِبُوهُ بِبَعْضِهَا ۚ كَذَٰلِكَ يُحْيِي اللَّهُ الْمَوْتَىٰ وَيُرِيكُمْ آيَاتِهِ لَعَلَّكُمْ تَعْقِلُونَ",
    "إِذْ تَبَرَّأَ الَّذِينَ اتُّبِعُوا مِنَ الَّذِينَ اتَّبَعُوا وَرَأَوُا الْعَذَابَ وَتَقَطَّعَتْ بِهِمُ الْأَسْبَابُ",
    "وَالَّذِينَ يُتَوَفَّوْنَ مِنْكُمْ وَيَذَرُونَ أَزْوَاجًا يَتَرَبَّصْنَ بِأَنْفُسِهِنَّ أَرْبَعَةَ أَشْهُرٍ وَعَشْرًا ۖ فَإِذَا بَلَغْنَ أَجَلَهُنَّ فَلَا جُنَاحَ عَلَيْكُمْ فِيمَا فَعَلْنَ فِي أَنْفُسِهِنَّ بِالْمَعْرُوفِ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ",
    "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِلْمُتَّقِينَ"
   ],
   "a": 0,
   "why": "It is ayah 73 of the surah.",
   "src": "Quran 2:73",
   "itemId": "quran-2-72-next",
   "section": "surah-2",
   "ar": "وَإِذْ قَتَلْتُمْ نَفْسًا فَادَّارَأْتُمْ فِيهَا ۖ وَاللَّهُ مُخْرِجٌ مَا كُنْتُمْ تَكْتُمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-25"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الذُّكْرَانَ",
    "يَضُرُّوكُمْ",
    "اضْرِبُوهُ",
    "أَخْوَالِكُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: فَقُلْنَا اضْرِبُوهُ بِبَعْضِهَا ۚ كَذَٰلِكَ يُحْيِي اللَّهُ الْمَوْتَىٰ وَيُرِيكُمْ آيَاتِهِ لَعَلَّكُمْ تَعْقِلُونَ",
   "src": "Quran 2:73",
   "itemId": "quran-2-73-complete",
   "section": "surah-2",
   "ar": "فَقُلْنَا ـــــــ بِبَعْضِهَا ۚ كَذَٰلِكَ يُحْيِي اللَّهُ الْمَوْتَىٰ وَيُرِيكُمْ آيَاتِهِ لَعَلَّكُمْ تَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-25"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَسَتَذْكُرُونَ",
    "فَيُنَبِّئُكُمْ",
    "كَالْحِجَارَةِ",
    "إِيمَانُهُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: ثُمَّ قَسَتْ قُلُوبُكُمْ مِنْ بَعْدِ ذَٰلِكَ فَهِيَ كَالْحِجَارَةِ أَوْ أَشَدُّ قَسْوَةً ۚ وَإِنَّ مِنَ الْحِجَارَةِ لَمَا يَتَفَجَّرُ مِنْهُ الْأَنْهَارُ ۚ وَإِنَّ مِنْهَا لَمَا يَشَّقَّقُ فَيَخْرُجُ مِنْهُ الْمَاءُ ۚ وَإِنَّ مِنْهَا لَمَا يَهْبِطُ مِنْ خَشْيَةِ اللَّهِ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
   "src": "Quran 2:74",
   "itemId": "quran-2-74-complete",
   "section": "surah-2",
   "ar": "ثُمَّ قَسَتْ قُلُوبُكُمْ مِنْ بَعْدِ ذَٰلِكَ فَهِيَ ـــــــ أَوْ أَشَدُّ قَسْوَةً ۚ وَإِنَّ مِنَ الْحِجَارَةِ لَمَا يَتَفَجَّرُ مِنْهُ الْأَنْهَارُ ۚ وَإِنَّ مِنْهَا لَمَا يَشَّقَّقُ فَيَخْرُجُ مِنْهُ الْمَاءُ ۚ وَإِنَّ مِنْهَا لَمَا يَهْبِطُ مِنْ خَشْيَةِ اللَّهِ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-25"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لَأَذَقْنَاكَ",
    "أَفَتَطْمَعُونَ",
    "وَهَدَيْنَاهُمْ",
    "يَتَنَاهَوْنَ"
   ],
   "a": 1,
   "why": "The ayah reads: ۞ أَفَتَطْمَعُونَ أَنْ يُؤْمِنُوا لَكُمْ وَقَدْ كَانَ فَرِيقٌ مِنْهُمْ يَسْمَعُونَ كَلَامَ اللَّهِ ثُمَّ يُحَرِّفُونَهُ مِنْ بَعْدِ مَا عَقَلُوهُ وَهُمْ يَعْلَمُونَ",
   "src": "Quran 2:75",
   "itemId": "quran-2-75-complete",
   "section": "surah-2",
   "ar": "۞ ـــــــ أَنْ يُؤْمِنُوا لَكُمْ وَقَدْ كَانَ فَرِيقٌ مِنْهُمْ يَسْمَعُونَ كَلَامَ اللَّهِ ثُمَّ يُحَرِّفُونَهُ مِنْ بَعْدِ مَا عَقَلُوهُ وَهُمْ يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-25"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "أَغْوَيْنَاهُمْ",
    "فَلْيَرْتَقُوا",
    "أَتُحَدِّثُونَهُمْ",
    "لَبِالْمِرْصَادِ"
   ],
   "a": 2,
   "why": "The ayah reads: وَإِذَا لَقُوا الَّذِينَ آمَنُوا قَالُوا آمَنَّا وَإِذَا خَلَا بَعْضُهُمْ إِلَىٰ بَعْضٍ قَالُوا أَتُحَدِّثُونَهُمْ بِمَا فَتَحَ اللَّهُ عَلَيْكُمْ لِيُحَاجُّوكُمْ بِهِ عِنْدَ رَبِّكُمْ ۚ أَفَلَا تَعْقِلُونَ",
   "src": "Quran 2:76",
   "itemId": "quran-2-76-complete",
   "section": "surah-2",
   "ar": "وَإِذَا لَقُوا الَّذِينَ آمَنُوا قَالُوا آمَنَّا وَإِذَا خَلَا بَعْضُهُمْ إِلَىٰ بَعْضٍ قَالُوا ـــــــ بِمَا فَتَحَ اللَّهُ عَلَيْكُمْ لِيُحَاجُّوكُمْ بِهِ عِنْدَ رَبِّكُمْ ۚ أَفَلَا تَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-26"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "بَلَىٰ مَنْ كَسَبَ سَيِّئَةً وَأَحَاطَتْ بِهِ خَطِيئَتُهُ فَأُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
    "وَمِنْهُمْ أُمِّيُّونَ لَا يَعْلَمُونَ الْكِتَابَ إِلَّا أَمَانِيَّ وَإِنْ هُمْ إِلَّا يَظُنُّونَ",
    "أَلَمْ تَرَ إِلَى الْمَلَإِ مِنْ بَنِي إِسْرَائِيلَ مِنْ بَعْدِ مُوسَىٰ إِذْ قَالُوا لِنَبِيٍّ لَهُمُ ابْعَثْ لَنَا مَلِكًا نُقَاتِلْ فِي سَبِيلِ اللَّهِ ۖ قَالَ هَلْ عَسَيْتُمْ إِنْ كُتِبَ عَلَيْكُمُ الْقِتَالُ أَلَّا تُقَاتِلُوا ۖ قَالُوا وَمَا لَنَا أَلَّا نُقَاتِلَ فِي سَبِيلِ اللَّهِ وَقَدْ أُخْرِجْنَا مِنْ دِيَارِنَا وَأَبْنَائِنَا ۖ فَلَمَّا كُتِبَ عَلَيْهِمُ الْقِتَالُ تَوَلَّوْا إِلَّا قَلِيلًا مِنْهُمْ ۗ وَاللَّهُ عَلِيمٌ بِالظَّالِمِينَ",
    "زُيِّنَ لِلَّذِينَ كَفَرُوا الْحَيَاةُ الدُّنْيَا وَيَسْخَرُونَ مِنَ الَّذِينَ آمَنُوا ۘ وَالَّذِينَ اتَّقَوْا فَوْقَهُمْ يَوْمَ الْقِيَامَةِ ۗ وَاللَّهُ يَرْزُقُ مَنْ يَشَاءُ بِغَيْرِ حِسَابٍ"
   ],
   "a": 1,
   "why": "It is ayah 78 of the surah.",
   "src": "Quran 2:78",
   "itemId": "quran-2-77-next",
   "section": "surah-2",
   "ar": "أَوَلَا يَعْلَمُونَ أَنَّ اللَّهَ يَعْلَمُ مَا يُسِرُّونَ وَمَا يُعْلِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-26"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَإِخْوَانُ",
    "الْأَهِلَّةِ",
    "يَعْلَمُونَ",
    "كَاتِبًا"
   ],
   "a": 2,
   "why": "The ayah reads: وَمِنْهُمْ أُمِّيُّونَ لَا يَعْلَمُونَ الْكِتَابَ إِلَّا أَمَانِيَّ وَإِنْ هُمْ إِلَّا يَظُنُّونَ",
   "src": "Quran 2:78",
   "itemId": "quran-2-78-complete",
   "section": "surah-2",
   "ar": "وَمِنْهُمْ أُمِّيُّونَ لَا ـــــــ الْكِتَابَ إِلَّا أَمَانِيَّ وَإِنْ هُمْ إِلَّا يَظُنُّونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-26"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "شَاكِرُونَ",
    "بِأَيْدِيهِمْ",
    "تَفَسَّحُوا",
    "وَيُخْرِجُكُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: فَوَيْلٌ لِلَّذِينَ يَكْتُبُونَ الْكِتَابَ بِأَيْدِيهِمْ ثُمَّ يَقُولُونَ هَٰذَا مِنْ عِنْدِ اللَّهِ لِيَشْتَرُوا بِهِ ثَمَنًا قَلِيلًا ۖ فَوَيْلٌ لَهُمْ مِمَّا كَتَبَتْ أَيْدِيهِمْ وَوَيْلٌ لَهُمْ مِمَّا يَكْسِبُونَ",
   "src": "Quran 2:79",
   "itemId": "quran-2-79-complete",
   "section": "surah-2",
   "ar": "فَوَيْلٌ لِلَّذِينَ يَكْتُبُونَ الْكِتَابَ ـــــــ ثُمَّ يَقُولُونَ هَٰذَا مِنْ عِنْدِ اللَّهِ لِيَشْتَرُوا بِهِ ثَمَنًا قَلِيلًا ۖ فَوَيْلٌ لَهُمْ مِمَّا كَتَبَتْ أَيْدِيهِمْ وَوَيْلٌ لَهُمْ مِمَّا يَكْسِبُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-26"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "فَلَنُحْيِيَنَّهُ",
    "يَعُوذُونَ",
    "تُنْصَرُونَ",
    "وَبِالْيَوْمِ"
   ],
   "a": 3,
   "why": "The ayah reads: وَمِنَ النَّاسِ مَنْ يَقُولُ آمَنَّا بِاللَّهِ وَبِالْيَوْمِ الْآخِرِ وَمَا هُمْ بِمُؤْمِنِينَ",
   "src": "Quran 2:8",
   "itemId": "quran-2-8-complete",
   "section": "surah-2",
   "ar": "وَمِنَ النَّاسِ مَنْ يَقُولُ آمَنَّا بِاللَّهِ ـــــــ الْآخِرِ وَمَا هُمْ بِمُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-26"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "وَقَالُوا لَنْ تَمَسَّنَا النَّارُ إِلَّا أَيَّامًا مَعْدُودَةً ۚ قُلْ أَتَّخَذْتُمْ عِنْدَ اللَّهِ عَهْدًا فَلَنْ يُخْلِفَ اللَّهُ عَهْدَهُ ۖ أَمْ تَقُولُونَ عَلَى اللَّهِ مَا لَا تَعْلَمُونَ",
    "۞ وَلَقَدْ جَاءَكُمْ مُوسَىٰ بِالْبَيِّنَاتِ ثُمَّ اتَّخَذْتُمُ الْعِجْلَ مِنْ بَعْدِهِ وَأَنْتُمْ ظَالِمُونَ",
    "يُخَادِعُونَ اللَّهَ وَالَّذِينَ آمَنُوا وَمَا يَخْدَعُونَ إِلَّا أَنْفُسَهُمْ وَمَا يَشْعُرُونَ",
    "أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الْحَيَاةَ الدُّنْيَا بِالْآخِرَةِ ۖ فَلَا يُخَفَّفُ عَنْهُمُ الْعَذَابُ وَلَا هُمْ يُنْصَرُونَ"
   ],
   "a": 2,
   "why": "It is ayah 9 of the surah.",
   "src": "Quran 2:9",
   "itemId": "quran-2-8-next",
   "section": "surah-2",
   "ar": "وَمِنَ النَّاسِ مَنْ يَقُولُ آمَنَّا بِاللَّهِ وَبِالْيَوْمِ الْآخِرِ وَمَا هُمْ بِمُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-26"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَسَارِعُوا",
    "ثَمَانِيَةٌ",
    "فَلْيَأْتِنَا",
    "وَقَالُوا"
   ],
   "a": 3,
   "why": "The ayah reads: وَقَالُوا لَنْ تَمَسَّنَا النَّارُ إِلَّا أَيَّامًا مَعْدُودَةً ۚ قُلْ أَتَّخَذْتُمْ عِنْدَ اللَّهِ عَهْدًا فَلَنْ يُخْلِفَ اللَّهُ عَهْدَهُ ۖ أَمْ تَقُولُونَ عَلَى اللَّهِ مَا لَا تَعْلَمُونَ",
   "src": "Quran 2:80",
   "itemId": "quran-2-80-complete",
   "section": "surah-2",
   "ar": "ـــــــ لَنْ تَمَسَّنَا النَّارُ إِلَّا أَيَّامًا مَعْدُودَةً ۚ قُلْ أَتَّخَذْتُمْ عِنْدَ اللَّهِ عَهْدًا فَلَنْ يُخْلِفَ اللَّهُ عَهْدَهُ ۖ أَمْ تَقُولُونَ عَلَى اللَّهِ مَا لَا تَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-26"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَأَحَاطَتْ",
    "بِرَسُولٍ",
    "يَتَفَرَّقَا",
    "كَنَزْتُمْ"
   ],
   "a": 0,
   "why": "The ayah reads: بَلَىٰ مَنْ كَسَبَ سَيِّئَةً وَأَحَاطَتْ بِهِ خَطِيئَتُهُ فَأُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "src": "Quran 2:81",
   "itemId": "quran-2-81-complete",
   "section": "surah-2",
   "ar": "بَلَىٰ مَنْ كَسَبَ سَيِّئَةً ـــــــ بِهِ خَطِيئَتُهُ فَأُولَٰئِكَ أَصْحَابُ النَّارِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-26"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الصَّالِحَاتِ",
    "الذُّكْرَانَ",
    "بِسِحْرِهِمَا",
    "وَزَيَّنَّاهَا"
   ],
   "a": 0,
   "why": "The ayah reads: وَالَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أُولَٰئِكَ أَصْحَابُ الْجَنَّةِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "src": "Quran 2:82",
   "itemId": "quran-2-82-complete",
   "section": "surah-2",
   "ar": "وَالَّذِينَ آمَنُوا وَعَمِلُوا ـــــــ أُولَٰئِكَ أَصْحَابُ الْجَنَّةِ ۖ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-26"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْوَالِدَاتُ",
    "وَبِالْوَالِدَيْنِ",
    "فَحَاسَبْنَاهَا",
    "الْمَقْبُوحِينَ"
   ],
   "a": 1,
   "why": "The ayah reads: وَإِذْ أَخَذْنَا مِيثَاقَ بَنِي إِسْرَائِيلَ لَا تَعْبُدُونَ إِلَّا اللَّهَ وَبِالْوَالِدَيْنِ إِحْسَانًا وَذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَقُولُوا لِلنَّاسِ حُسْنًا وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ ثُمَّ تَوَلَّيْتُمْ إِلَّا قَلِيلًا مِنْكُمْ وَأَنْتُمْ مُعْرِضُونَ",
   "src": "Quran 2:83",
   "itemId": "quran-2-83-complete",
   "section": "surah-2",
   "ar": "وَإِذْ أَخَذْنَا مِيثَاقَ بَنِي إِسْرَائِيلَ لَا تَعْبُدُونَ إِلَّا اللَّهَ ـــــــ إِحْسَانًا وَذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَقُولُوا لِلنَّاسِ حُسْنًا وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ ثُمَّ تَوَلَّيْتُمْ إِلَّا قَلِيلًا مِنْكُمْ وَأَنْتُمْ مُعْرِضُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-27"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "مِيثَاقَكُمْ",
    "الْحَرِيقِ",
    "أَمْوَالًا",
    "الْفَقِيرَ"
   ],
   "a": 0,
   "why": "The ayah reads: وَإِذْ أَخَذْنَا مِيثَاقَكُمْ لَا تَسْفِكُونَ دِمَاءَكُمْ وَلَا تُخْرِجُونَ أَنْفُسَكُمْ مِنْ دِيَارِكُمْ ثُمَّ أَقْرَرْتُمْ وَأَنْتُمْ تَشْهَدُونَ",
   "src": "Quran 2:84",
   "itemId": "quran-2-84-complete",
   "section": "surah-2",
   "ar": "وَإِذْ أَخَذْنَا ـــــــ لَا تَسْفِكُونَ دِمَاءَكُمْ وَلَا تُخْرِجُونَ أَنْفُسَكُمْ مِنْ دِيَارِكُمْ ثُمَّ أَقْرَرْتُمْ وَأَنْتُمْ تَشْهَدُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-27"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الْمَلَائِكَةُ",
    "يُضِلُّونَهُمْ",
    "وَالْعُدْوَانِ",
    "وَيَسْخَرُونَ"
   ],
   "a": 2,
   "why": "The ayah reads: ثُمَّ أَنْتُمْ هَٰؤُلَاءِ تَقْتُلُونَ أَنْفُسَكُمْ وَتُخْرِجُونَ فَرِيقًا مِنْكُمْ مِنْ دِيَارِهِمْ تَظَاهَرُونَ عَلَيْهِمْ بِالْإِثْمِ وَالْعُدْوَانِ وَإِنْ يَأْتُوكُمْ أُسَارَىٰ تُفَادُوهُمْ وَهُوَ مُحَرَّمٌ عَلَيْكُمْ إِخْرَاجُهُمْ ۚ أَفَتُؤْمِنُونَ بِبَعْضِ الْكِتَابِ وَتَكْفُرُونَ بِبَعْضٍ ۚ فَمَا جَزَاءُ مَنْ يَفْعَلُ ذَٰلِكَ مِنْكُمْ إِلَّا خِزْيٌ فِي الْحَيَاةِ الدُّنْيَا ۖ وَيَوْمَ الْقِيَامَةِ يُرَدُّونَ إِلَىٰ أَشَدِّ الْعَذَابِ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
   "src": "Quran 2:85",
   "itemId": "quran-2-85-complete",
   "section": "surah-2",
   "ar": "ثُمَّ أَنْتُمْ هَٰؤُلَاءِ تَقْتُلُونَ أَنْفُسَكُمْ وَتُخْرِجُونَ فَرِيقًا مِنْكُمْ مِنْ دِيَارِهِمْ تَظَاهَرُونَ عَلَيْهِمْ بِالْإِثْمِ ـــــــ وَإِنْ يَأْتُوكُمْ أُسَارَىٰ تُفَادُوهُمْ وَهُوَ مُحَرَّمٌ عَلَيْكُمْ إِخْرَاجُهُمْ ۚ أَفَتُؤْمِنُونَ بِبَعْضِ الْكِتَابِ وَتَكْفُرُونَ بِبَعْضٍ ۚ فَمَا جَزَاءُ مَنْ يَفْعَلُ ذَٰلِكَ مِنْكُمْ إِلَّا خِزْيٌ فِي الْحَيَاةِ الدُّنْيَا ۖ وَيَوْمَ الْقِيَامَةِ يُرَدُّونَ إِلَىٰ أَشَدِّ الْعَذَابِ ۗ وَمَا اللَّهُ بِغَافِلٍ عَمَّا تَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-27"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يَنَالُوا",
    "الْبَنِينَ",
    "بِالْآخِرَةِ",
    "وَيُرِيكُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الْحَيَاةَ الدُّنْيَا بِالْآخِرَةِ ۖ فَلَا يُخَفَّفُ عَنْهُمُ الْعَذَابُ وَلَا هُمْ يُنْصَرُونَ",
   "src": "Quran 2:86",
   "itemId": "quran-2-86-complete",
   "section": "surah-2",
   "ar": "أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الْحَيَاةَ الدُّنْيَا ـــــــ ۖ فَلَا يُخَفَّفُ عَنْهُمُ الْعَذَابُ وَلَا هُمْ يُنْصَرُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-27"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لِلْمُوقِنِينَ",
    "السَّرَائِرُ",
    "اسْتَكْبَرْتُمْ",
    "الْأَسْمَاءَ"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَقَدْ آتَيْنَا مُوسَى الْكِتَابَ وَقَفَّيْنَا مِنْ بَعْدِهِ بِالرُّسُلِ ۖ وَآتَيْنَا عِيسَى ابْنَ مَرْيَمَ الْبَيِّنَاتِ وَأَيَّدْنَاهُ بِرُوحِ الْقُدُسِ ۗ أَفَكُلَّمَا جَاءَكُمْ رَسُولٌ بِمَا لَا تَهْوَىٰ أَنْفُسُكُمُ اسْتَكْبَرْتُمْ فَفَرِيقًا كَذَّبْتُمْ وَفَرِيقًا تَقْتُلُونَ",
   "src": "Quran 2:87",
   "itemId": "quran-2-87-complete",
   "section": "surah-2",
   "ar": "وَلَقَدْ آتَيْنَا مُوسَى الْكِتَابَ وَقَفَّيْنَا مِنْ بَعْدِهِ بِالرُّسُلِ ۖ وَآتَيْنَا عِيسَى ابْنَ مَرْيَمَ الْبَيِّنَاتِ وَأَيَّدْنَاهُ بِرُوحِ الْقُدُسِ ۗ أَفَكُلَّمَا جَاءَكُمْ رَسُولٌ بِمَا لَا تَهْوَىٰ أَنْفُسُكُمُ ـــــــ فَفَرِيقًا كَذَّبْتُمْ وَفَرِيقًا تَقْتُلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-27"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "تَأْتِيهِمْ",
    "وَطَعَنُوا",
    "وَقَالُوا",
    "لَغَافِلُونَ"
   ],
   "a": 2,
   "why": "The ayah reads: وَقَالُوا قُلُوبُنَا غُلْفٌ ۚ بَلْ لَعَنَهُمُ اللَّهُ بِكُفْرِهِمْ فَقَلِيلًا مَا يُؤْمِنُونَ",
   "src": "Quran 2:88",
   "itemId": "quran-2-88-complete",
   "section": "surah-2",
   "ar": "ـــــــ قُلُوبُنَا غُلْفٌ ۚ بَلْ لَعَنَهُمُ اللَّهُ بِكُفْرِهِمْ فَقَلِيلًا مَا يُؤْمِنُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-27"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَالْمُشْرِكَاتِ",
    "أُورِثْتُمُوهَا",
    "بِسِيمَاهُمْ",
    "يَسْتَفْتِحُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: وَلَمَّا جَاءَهُمْ كِتَابٌ مِنْ عِنْدِ اللَّهِ مُصَدِّقٌ لِمَا مَعَهُمْ وَكَانُوا مِنْ قَبْلُ يَسْتَفْتِحُونَ عَلَى الَّذِينَ كَفَرُوا فَلَمَّا جَاءَهُمْ مَا عَرَفُوا كَفَرُوا بِهِ ۚ فَلَعْنَةُ اللَّهِ عَلَى الْكَافِرِينَ",
   "src": "Quran 2:89",
   "itemId": "quran-2-89-complete",
   "section": "surah-2",
   "ar": "وَلَمَّا جَاءَهُمْ كِتَابٌ مِنْ عِنْدِ اللَّهِ مُصَدِّقٌ لِمَا مَعَهُمْ وَكَانُوا مِنْ قَبْلُ ـــــــ عَلَى الَّذِينَ كَفَرُوا فَلَمَّا جَاءَهُمْ مَا عَرَفُوا كَفَرُوا بِهِ ۚ فَلَعْنَةُ اللَّهِ عَلَى الْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-27"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "يُنْكِرُونَهَا",
    "وَلِلْكَافِرِينَ",
    "وَحَمَلْنَاهُمْ",
    "لَتُنَبِّئَنَّهُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: بِئْسَمَا اشْتَرَوْا بِهِ أَنْفُسَهُمْ أَنْ يَكْفُرُوا بِمَا أَنْزَلَ اللَّهُ بَغْيًا أَنْ يُنَزِّلَ اللَّهُ مِنْ فَضْلِهِ عَلَىٰ مَنْ يَشَاءُ مِنْ عِبَادِهِ ۖ فَبَاءُوا بِغَضَبٍ عَلَىٰ غَضَبٍ ۚ وَلِلْكَافِرِينَ عَذَابٌ مُهِينٌ",
   "src": "Quran 2:90",
   "itemId": "quran-2-90-complete",
   "section": "surah-2",
   "ar": "بِئْسَمَا اشْتَرَوْا بِهِ أَنْفُسَهُمْ أَنْ يَكْفُرُوا بِمَا أَنْزَلَ اللَّهُ بَغْيًا أَنْ يُنَزِّلَ اللَّهُ مِنْ فَضْلِهِ عَلَىٰ مَنْ يَشَاءُ مِنْ عِبَادِهِ ۖ فَبَاءُوا بِغَضَبٍ عَلَىٰ غَضَبٍ ۚ ـــــــ عَذَابٌ مُهِينٌ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-27"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "الصَّالِحُ",
    "وَكَلِمَتُهُ",
    "فَذَاقُوا",
    "وَيَكْفُرُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: وَإِذَا قِيلَ لَهُمْ آمِنُوا بِمَا أَنْزَلَ اللَّهُ قَالُوا نُؤْمِنُ بِمَا أُنْزِلَ عَلَيْنَا وَيَكْفُرُونَ بِمَا وَرَاءَهُ وَهُوَ الْحَقُّ مُصَدِّقًا لِمَا مَعَهُمْ ۗ قُلْ فَلِمَ تَقْتُلُونَ أَنْبِيَاءَ اللَّهِ مِنْ قَبْلُ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "src": "Quran 2:91",
   "itemId": "quran-2-91-complete",
   "section": "surah-2",
   "ar": "وَإِذَا قِيلَ لَهُمْ آمِنُوا بِمَا أَنْزَلَ اللَّهُ قَالُوا نُؤْمِنُ بِمَا أُنْزِلَ عَلَيْنَا ـــــــ بِمَا وَرَاءَهُ وَهُوَ الْحَقُّ مُصَدِّقًا لِمَا مَعَهُمْ ۗ قُلْ فَلِمَ تَقْتُلُونَ أَنْبِيَاءَ اللَّهِ مِنْ قَبْلُ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-27"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "بِالْبَيِّنَاتِ",
    "الْأَحْيَاءُ",
    "سَنُعَذِّبُهُمْ",
    "يَسْتَأْذِنُكَ"
   ],
   "a": 0,
   "why": "The ayah reads: ۞ وَلَقَدْ جَاءَكُمْ مُوسَىٰ بِالْبَيِّنَاتِ ثُمَّ اتَّخَذْتُمُ الْعِجْلَ مِنْ بَعْدِهِ وَأَنْتُمْ ظَالِمُونَ",
   "src": "Quran 2:92",
   "itemId": "quran-2-92-complete",
   "section": "surah-2",
   "ar": "۞ وَلَقَدْ جَاءَكُمْ مُوسَىٰ ـــــــ ثُمَّ اتَّخَذْتُمُ الْعِجْلَ مِنْ بَعْدِهِ وَأَنْتُمْ ظَالِمُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-28"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "نَجْعَلُهَا",
    "مِيثَاقَكُمْ",
    "تَتَّبِعُونَ",
    "لَرَفَعْنَاهُ"
   ],
   "a": 1,
   "why": "The ayah reads: وَإِذْ أَخَذْنَا مِيثَاقَكُمْ وَرَفَعْنَا فَوْقَكُمُ الطُّورَ خُذُوا مَا آتَيْنَاكُمْ بِقُوَّةٍ وَاسْمَعُوا ۖ قَالُوا سَمِعْنَا وَعَصَيْنَا وَأُشْرِبُوا فِي قُلُوبِهِمُ الْعِجْلَ بِكُفْرِهِمْ ۚ قُلْ بِئْسَمَا يَأْمُرُكُمْ بِهِ إِيمَانُكُمْ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "src": "Quran 2:93",
   "itemId": "quran-2-93-complete",
   "section": "surah-2",
   "ar": "وَإِذْ أَخَذْنَا ـــــــ وَرَفَعْنَا فَوْقَكُمُ الطُّورَ خُذُوا مَا آتَيْنَاكُمْ بِقُوَّةٍ وَاسْمَعُوا ۖ قَالُوا سَمِعْنَا وَعَصَيْنَا وَأُشْرِبُوا فِي قُلُوبِهِمُ الْعِجْلَ بِكُفْرِهِمْ ۚ قُلْ بِئْسَمَا يَأْمُرُكُمْ بِهِ إِيمَانُكُمْ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-28"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "آمَنْتُمْ",
    "الْأَصْفَادِ",
    "أَخْرِجْنَا",
    "الْآخِرَةُ"
   ],
   "a": 3,
   "why": "The ayah reads: قُلْ إِنْ كَانَتْ لَكُمُ الدَّارُ الْآخِرَةُ عِنْدَ اللَّهِ خَالِصَةً مِنْ دُونِ النَّاسِ فَتَمَنَّوُا الْمَوْتَ إِنْ كُنْتُمْ صَادِقِينَ",
   "src": "Quran 2:94",
   "itemId": "quran-2-94-complete",
   "section": "surah-2",
   "ar": "قُلْ إِنْ كَانَتْ لَكُمُ الدَّارُ ـــــــ عِنْدَ اللَّهِ خَالِصَةً مِنْ دُونِ النَّاسِ فَتَمَنَّوُا الْمَوْتَ إِنْ كُنْتُمْ صَادِقِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-28"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لِلذَّاكِرِينَ",
    "الْكَاذِبُونَ",
    "وَلَتَجِدَنَّهُمْ",
    "وَقَرَّبْنَاهُ"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَتَجِدَنَّهُمْ أَحْرَصَ النَّاسِ عَلَىٰ حَيَاةٍ وَمِنَ الَّذِينَ أَشْرَكُوا ۚ يَوَدُّ أَحَدُهُمْ لَوْ يُعَمَّرُ أَلْفَ سَنَةٍ وَمَا هُوَ بِمُزَحْزِحِهِ مِنَ الْعَذَابِ أَنْ يُعَمَّرَ ۗ وَاللَّهُ بَصِيرٌ بِمَا يَعْمَلُونَ",
   "src": "Quran 2:96",
   "itemId": "quran-2-96-complete",
   "section": "surah-2",
   "ar": "ـــــــ أَحْرَصَ النَّاسِ عَلَىٰ حَيَاةٍ وَمِنَ الَّذِينَ أَشْرَكُوا ۚ يَوَدُّ أَحَدُهُمْ لَوْ يُعَمَّرُ أَلْفَ سَنَةٍ وَمَا هُوَ بِمُزَحْزِحِهِ مِنَ الْعَذَابِ أَنْ يُعَمَّرَ ۗ وَاللَّهُ بَصِيرٌ بِمَا يَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-28"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَأَبَارِيقَ",
    "تَخْلُقُونَهُ",
    "لِلْمُؤْمِنِينَ",
    "بِالْأَخْسَرِينَ"
   ],
   "a": 2,
   "why": "The ayah reads: قُلْ مَنْ كَانَ عَدُوًّا لِجِبْرِيلَ فَإِنَّهُ نَزَّلَهُ عَلَىٰ قَلْبِكَ بِإِذْنِ اللَّهِ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَهُدًى وَبُشْرَىٰ لِلْمُؤْمِنِينَ",
   "src": "Quran 2:97",
   "itemId": "quran-2-97-complete",
   "section": "surah-2",
   "ar": "قُلْ مَنْ كَانَ عَدُوًّا لِجِبْرِيلَ فَإِنَّهُ نَزَّلَهُ عَلَىٰ قَلْبِكَ بِإِذْنِ اللَّهِ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَهُدًى وَبُشْرَىٰ ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-28"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "وَمَلَائِكَتِهِ",
    "وَيُؤْثِرُونَ",
    "بِالْخَيْرَاتِ",
    "فَاسْتَفْتِهِمْ"
   ],
   "a": 0,
   "why": "The ayah reads: مَنْ كَانَ عَدُوًّا لِلَّهِ وَمَلَائِكَتِهِ وَرُسُلِهِ وَجِبْرِيلَ وَمِيكَالَ فَإِنَّ اللَّهَ عَدُوٌّ لِلْكَافِرِينَ",
   "src": "Quran 2:98",
   "itemId": "quran-2-98-complete",
   "section": "surah-2",
   "ar": "مَنْ كَانَ عَدُوًّا لِلَّهِ ـــــــ وَرُسُلِهِ وَجِبْرِيلَ وَمِيكَالَ فَإِنَّ اللَّهَ عَدُوٌّ لِلْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-28"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "۞ وَالْوَالِدَاتُ يُرْضِعْنَ أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ ۖ لِمَنْ أَرَادَ أَنْ يُتِمَّ الرَّضَاعَةَ ۚ وَعَلَى الْمَوْلُودِ لَهُ رِزْقُهُنَّ وَكِسْوَتُهُنَّ بِالْمَعْرُوفِ ۚ لَا تُكَلَّفُ نَفْسٌ إِلَّا وُسْعَهَا ۚ لَا تُضَارَّ وَالِدَةٌ بِوَلَدِهَا وَلَا مَوْلُودٌ لَهُ بِوَلَدِهِ ۚ وَعَلَى الْوَارِثِ مِثْلُ ذَٰلِكَ ۗ فَإِنْ أَرَادَا فِصَالًا عَنْ تَرَاضٍ مِنْهُمَا وَتَشَاوُرٍ فَلَا جُنَاحَ عَلَيْهِمَا ۗ وَإِنْ أَرَدْتُمْ أَنْ تَسْتَرْضِعُوا أَوْلَادَكُمْ فَلَا جُنَاحَ عَلَيْكُمْ إِذَا سَلَّمْتُمْ مَا آتَيْتُمْ بِالْمَعْرُوفِ ۗ وَاتَّقُوا اللَّهَ وَاعْلَمُوا أَنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ",
    "وَإِذْ قُلْتُمْ يَا مُوسَىٰ لَنْ نُؤْمِنَ لَكَ حَتَّىٰ نَرَى اللَّهَ جَهْرَةً فَأَخَذَتْكُمُ الصَّاعِقَةُ وَأَنْتُمْ تَنْظُرُونَ",
    "وَلَقَدْ أَنْزَلْنَا إِلَيْكَ آيَاتٍ بَيِّنَاتٍ ۖ وَمَا يَكْفُرُ بِهَا إِلَّا الْفَاسِقُونَ",
    "۞ إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ ۖ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَنْ يَطَّوَّفَ بِهِمَا ۚ وَمَنْ تَطَوَّعَ خَيْرًا فَإِنَّ اللَّهَ شَاكِرٌ عَلِيمٌ"
   ],
   "a": 2,
   "why": "It is ayah 99 of the surah.",
   "src": "Quran 2:99",
   "itemId": "quran-2-98-next",
   "section": "surah-2",
   "ar": "مَنْ كَانَ عَدُوًّا لِلَّهِ وَمَلَائِكَتِهِ وَرُسُلِهِ وَجِبْرِيلَ وَمِيكَالَ فَإِنَّ اللَّهَ عَدُوٌّ لِلْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-28"
  },
  {
   "q": "Complete the ayah from Surah Al-Baqarah.",
   "opts": [
    "لِيُطَهِّرَكُمْ",
    "الْفَاسِقُونَ",
    "الْأَنْبِيَاءَ",
    "الصَّادِقُونَ"
   ],
   "a": 1,
   "why": "The ayah reads: وَلَقَدْ أَنْزَلْنَا إِلَيْكَ آيَاتٍ بَيِّنَاتٍ ۖ وَمَا يَكْفُرُ بِهَا إِلَّا الْفَاسِقُونَ",
   "src": "Quran 2:99",
   "itemId": "quran-2-99-complete",
   "section": "surah-2",
   "ar": "وَلَقَدْ أَنْزَلْنَا إِلَيْكَ آيَاتٍ بَيِّنَاتٍ ۖ وَمَا يَكْفُرُ بِهَا إِلَّا ـــــــ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-28"
  },
  {
   "q": "Which ayah comes right after this one in Surah Al-Baqarah?",
   "opts": [
    "وَيَسْأَلُونَكَ عَنِ الْمَحِيضِ ۖ قُلْ هُوَ أَذًى فَاعْتَزِلُوا النِّسَاءَ فِي الْمَحِيضِ ۖ وَلَا تَقْرَبُوهُنَّ حَتَّىٰ يَطْهُرْنَ ۖ فَإِذَا تَطَهَّرْنَ فَأْتُوهُنَّ مِنْ حَيْثُ أَمَرَكُمُ اللَّهُ ۚ إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ",
    "۞ وَإِنْ كُنْتُمْ عَلَىٰ سَفَرٍ وَلَمْ تَجِدُوا كَاتِبًا فَرِهَانٌ مَقْبُوضَةٌ ۖ فَإِنْ أَمِنَ بَعْضُكُمْ بَعْضًا فَلْيُؤَدِّ الَّذِي اؤْتُمِنَ أَمَانَتَهُ وَلْيَتَّقِ اللَّهَ رَبَّهُ ۗ وَلَا تَكْتُمُوا الشَّهَادَةَ ۚ وَمَنْ يَكْتُمْهَا فَإِنَّهُ آثِمٌ قَلْبُهُ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ عَلِيمٌ",
    "وَمِنْهُمْ أُمِّيُّونَ لَا يَعْلَمُونَ الْكِتَابَ إِلَّا أَمَانِيَّ وَإِنْ هُمْ إِلَّا يَظُنُّونَ",
    "أَوَكُلَّمَا عَاهَدُوا عَهْدًا نَبَذَهُ فَرِيقٌ مِنْهُمْ ۚ بَلْ أَكْثَرُهُمْ لَا يُؤْمِنُونَ"
   ],
   "a": 3,
   "why": "It is ayah 100 of the surah.",
   "src": "Quran 2:100",
   "itemId": "quran-2-99-next",
   "section": "surah-2",
   "ar": "وَلَقَدْ أَنْزَلْنَا إِلَيْكَ آيَاتٍ بَيِّنَاتٍ ۖ وَمَا يَكْفُرُ بِهَا إِلَّا الْفَاسِقُونَ",
   "science": "quran",
   "game": "quran-surah-2-intermediate-28"
  },
  {
   "q": "Which ayah comes right after this one in Surah Ali 'Imran?",
   "opts": [
    "الْحَقُّ مِنْ رَبِّكَ فَلَا تَكُنْ مِنَ الْمُمْتَرِينَ",
    "أَلَمْ تَرَ إِلَى الَّذِينَ أُوتُوا نَصِيبًا مِنَ الْكِتَابِ يُدْعَوْنَ إِلَىٰ كِتَابِ اللَّهِ لِيَحْكُمَ بَيْنَهُمْ ثُمَّ يَتَوَلَّىٰ فَرِيقٌ مِنْهُمْ وَهُمْ مُعْرِضُونَ",
    "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
    "لَنْ تَنَالُوا الْبِرَّ حَتَّىٰ تُنْفِقُوا مِمَّا تُحِبُّونَ ۚ وَمَا تُنْفِقُوا مِنْ شَيْءٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ"
   ],
   "a": 2,
   "why": "It is ayah 2 of the surah.",
   "src": "Quran 3:2",
   "itemId": "quran-3-1-next",
   "section": "surah-3",
   "ar": "الم",
   "science": "quran",
   "game": "quran-surah-3-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَمْوَالُهُمْ",
    "مُتَقَابِلِينَ",
    "فَجَعَلْنَاهُمْ",
    "يُشْعِرُكُمْ"
   ],
   "a": 0,
   "why": "The ayah reads: إِنَّ الَّذِينَ كَفَرُوا لَنْ تُغْنِيَ عَنْهُمْ أَمْوَالُهُمْ وَلَا أَوْلَادُهُمْ مِنَ اللَّهِ شَيْئًا ۖ وَأُولَٰئِكَ هُمْ وَقُودُ النَّارِ",
   "src": "Quran 3:10",
   "itemId": "quran-3-10-complete",
   "section": "surah-3",
   "ar": "إِنَّ الَّذِينَ كَفَرُوا لَنْ تُغْنِيَ عَنْهُمْ ـــــــ وَلَا أَوْلَادُهُمْ مِنَ اللَّهِ شَيْئًا ۖ وَأُولَٰئِكَ هُمْ وَقُودُ النَّارِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "إِيمَانِكُمْ",
    "اسْتَطَعْتُمْ",
    "مَحْمُودًا",
    "أَسْلَمُوا"
   ],
   "a": 0,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا إِنْ تُطِيعُوا فَرِيقًا مِنَ الَّذِينَ أُوتُوا الْكِتَابَ يَرُدُّوكُمْ بَعْدَ إِيمَانِكُمْ كَافِرِينَ",
   "src": "Quran 3:100",
   "itemId": "quran-3-100-complete",
   "section": "surah-3",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا إِنْ تُطِيعُوا فَرِيقًا مِنَ الَّذِينَ أُوتُوا الْكِتَابَ يَرُدُّوكُمْ بَعْدَ ـــــــ كَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "تَكْفُرُونَ",
    "وَالصَّاحِبِ",
    "فَأَصَابَهَا",
    "يَنْكِحُهَا"
   ],
   "a": 0,
   "why": "The ayah reads: وَكَيْفَ تَكْفُرُونَ وَأَنْتُمْ تُتْلَىٰ عَلَيْكُمْ آيَاتُ اللَّهِ وَفِيكُمْ رَسُولُهُ ۗ وَمَنْ يَعْتَصِمْ بِاللَّهِ فَقَدْ هُدِيَ إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ",
   "src": "Quran 3:101",
   "itemId": "quran-3-101-complete",
   "section": "surah-3",
   "ar": "وَكَيْفَ ـــــــ وَأَنْتُمْ تُتْلَىٰ عَلَيْكُمْ آيَاتُ اللَّهِ وَفِيكُمْ رَسُولُهُ ۗ وَمَنْ يَعْتَصِمْ بِاللَّهِ فَقَدْ هُدِيَ إِلَىٰ صِرَاطٍ مُسْتَقِيمٍ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "السِّحْرِ",
    "الْحُلْقُومَ",
    "السَّيِّئَةُ",
    "مُسْلِمُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ وَلَا تَمُوتُنَّ إِلَّا وَأَنْتُمْ مُسْلِمُونَ",
   "src": "Quran 3:102",
   "itemId": "quran-3-102-complete",
   "section": "surah-3",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ وَلَا تَمُوتُنَّ إِلَّا وَأَنْتُمْ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَاعْتَصِمُوا",
    "لَمُوسِعُونَ",
    "قَاتِلُوهُمْ",
    "وَاشْرَبُوا"
   ],
   "a": 0,
   "why": "The ayah reads: وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا ۚ وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ إِذْ كُنْتُمْ أَعْدَاءً فَأَلَّفَ بَيْنَ قُلُوبِكُمْ فَأَصْبَحْتُمْ بِنِعْمَتِهِ إِخْوَانًا وَكُنْتُمْ عَلَىٰ شَفَا حُفْرَةٍ مِنَ النَّارِ فَأَنْقَذَكُمْ مِنْهَا ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمْ آيَاتِهِ لَعَلَّكُمْ تَهْتَدُونَ",
   "src": "Quran 3:103",
   "itemId": "quran-3-103-complete",
   "section": "surah-3",
   "ar": "ـــــــ بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا ۚ وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ إِذْ كُنْتُمْ أَعْدَاءً فَأَلَّفَ بَيْنَ قُلُوبِكُمْ فَأَصْبَحْتُمْ بِنِعْمَتِهِ إِخْوَانًا وَكُنْتُمْ عَلَىٰ شَفَا حُفْرَةٍ مِنَ النَّارِ فَأَنْقَذَكُمْ مِنْهَا ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمْ آيَاتِهِ لَعَلَّكُمْ تَهْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "بِالْمَعْرُوفِ",
    "سَيَحْلِفُونَ",
    "لِأَمَانَاتِهِمْ",
    "أَخْرَجُوكُمْ"
   ],
   "a": 0,
   "why": "The ayah reads: وَلْتَكُنْ مِنْكُمْ أُمَّةٌ يَدْعُونَ إِلَى الْخَيْرِ وَيَأْمُرُونَ بِالْمَعْرُوفِ وَيَنْهَوْنَ عَنِ الْمُنْكَرِ ۚ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ",
   "src": "Quran 3:104",
   "itemId": "quran-3-104-complete",
   "section": "surah-3",
   "ar": "وَلْتَكُنْ مِنْكُمْ أُمَّةٌ يَدْعُونَ إِلَى الْخَيْرِ وَيَأْمُرُونَ ـــــــ وَيَنْهَوْنَ عَنِ الْمُنْكَرِ ۚ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْمُتَكَبِّرُ",
    "فَتَفْشَلُوا",
    "وَاخْتَلَفُوا",
    "الْعَامِلِينَ"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَا تَكُونُوا كَالَّذِينَ تَفَرَّقُوا وَاخْتَلَفُوا مِنْ بَعْدِ مَا جَاءَهُمُ الْبَيِّنَاتُ ۚ وَأُولَٰئِكَ لَهُمْ عَذَابٌ عَظِيمٌ",
   "src": "Quran 3:105",
   "itemId": "quran-3-105-complete",
   "section": "surah-3",
   "ar": "وَلَا تَكُونُوا كَالَّذِينَ تَفَرَّقُوا ـــــــ مِنْ بَعْدِ مَا جَاءَهُمُ الْبَيِّنَاتُ ۚ وَأُولَٰئِكَ لَهُمْ عَذَابٌ عَظِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "إِيمَانِكُمْ",
    "أَحْمِلُكُمْ",
    "بِالْبُخْلِ",
    "لَرَسُولُهُ"
   ],
   "a": 0,
   "why": "The ayah reads: يَوْمَ تَبْيَضُّ وُجُوهٌ وَتَسْوَدُّ وُجُوهٌ ۚ فَأَمَّا الَّذِينَ اسْوَدَّتْ وُجُوهُهُمْ أَكَفَرْتُمْ بَعْدَ إِيمَانِكُمْ فَذُوقُوا الْعَذَابَ بِمَا كُنْتُمْ تَكْفُرُونَ",
   "src": "Quran 3:106",
   "itemId": "quran-3-106-complete",
   "section": "surah-3",
   "ar": "يَوْمَ تَبْيَضُّ وُجُوهٌ وَتَسْوَدُّ وُجُوهٌ ۚ فَأَمَّا الَّذِينَ اسْوَدَّتْ وُجُوهُهُمْ أَكَفَرْتُمْ بَعْدَ ـــــــ فَذُوقُوا الْعَذَابَ بِمَا كُنْتُمْ تَكْفُرُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-1"
  },
  {
   "q": "Which ayah comes right after this one in Surah Ali 'Imran?",
   "opts": [
    "الَّذِينَ اسْتَجَابُوا لِلَّهِ وَالرَّسُولِ مِنْ بَعْدِ مَا أَصَابَهُمُ الْقَرْحُ ۚ لِلَّذِينَ أَحْسَنُوا مِنْهُمْ وَاتَّقَوْا أَجْرٌ عَظِيمٌ",
    "فَبِمَا رَحْمَةٍ مِنَ اللَّهِ لِنْتَ لَهُمْ ۖ وَلَوْ كُنْتَ فَظًّا غَلِيظَ الْقَلْبِ لَانْفَضُّوا مِنْ حَوْلِكَ ۖ فَاعْفُ عَنْهُمْ وَاسْتَغْفِرْ لَهُمْ وَشَاوِرْهُمْ فِي الْأَمْرِ ۖ فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ",
    "وَلِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۚ يَغْفِرُ لِمَنْ يَشَاءُ وَيُعَذِّبُ مَنْ يَشَاءُ ۚ وَاللَّهُ غَفُورٌ رَحِيمٌ",
    "تِلْكَ آيَاتُ اللَّهِ نَتْلُوهَا عَلَيْكَ بِالْحَقِّ ۗ وَمَا اللَّهُ يُرِيدُ ظُلْمًا لِلْعَالَمِينَ"
   ],
   "a": 3,
   "why": "It is ayah 108 of the surah.",
   "src": "Quran 3:108",
   "itemId": "quran-3-107-next",
   "section": "surah-3",
   "ar": "وَأَمَّا الَّذِينَ ابْيَضَّتْ وُجُوهُهُمْ فَفِي رَحْمَةِ اللَّهِ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-1"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "مَسَاكِنِهِمْ",
    "لِلْعَالَمِينَ",
    "وَيَسْأَلُونَكَ",
    "وَلِتَبْتَغُوا"
   ],
   "a": 1,
   "why": "The ayah reads: تِلْكَ آيَاتُ اللَّهِ نَتْلُوهَا عَلَيْكَ بِالْحَقِّ ۗ وَمَا اللَّهُ يُرِيدُ ظُلْمًا لِلْعَالَمِينَ",
   "src": "Quran 3:108",
   "itemId": "quran-3-108-complete",
   "section": "surah-3",
   "ar": "تِلْكَ آيَاتُ اللَّهِ نَتْلُوهَا عَلَيْكَ بِالْحَقِّ ۗ وَمَا اللَّهُ يُرِيدُ ظُلْمًا ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-2"
  },
  {
   "q": "Which ayah comes right after this one in Surah Ali 'Imran?",
   "opts": [
    "وَلِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۚ وَإِلَى اللَّهِ تُرْجَعُ الْأُمُورُ",
    "يُؤْمِنُونَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَيَأْمُرُونَ بِالْمَعْرُوفِ وَيَنْهَوْنَ عَنِ الْمُنْكَرِ وَيُسَارِعُونَ فِي الْخَيْرَاتِ وَأُولَٰئِكَ مِنَ الصَّالِحِينَ",
    "إِنَّ الَّذِينَ اشْتَرَوُا الْكُفْرَ بِالْإِيمَانِ لَنْ يَضُرُّوا اللَّهَ شَيْئًا وَلَهُمْ عَذَابٌ أَلِيمٌ",
    "فَنَادَتْهُ الْمَلَائِكَةُ وَهُوَ قَائِمٌ يُصَلِّي فِي الْمِحْرَابِ أَنَّ اللَّهَ يُبَشِّرُكَ بِيَحْيَىٰ مُصَدِّقًا بِكَلِمَةٍ مِنَ اللَّهِ وَسَيِّدًا وَحَصُورًا وَنَبِيًّا مِنَ الصَّالِحِينَ"
   ],
   "a": 0,
   "why": "It is ayah 109 of the surah.",
   "src": "Quran 3:109",
   "itemId": "quran-3-108-next",
   "section": "surah-3",
   "ar": "تِلْكَ آيَاتُ اللَّهِ نَتْلُوهَا عَلَيْكَ بِالْحَقِّ ۗ وَمَا اللَّهُ يُرِيدُ ظُلْمًا لِلْعَالَمِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "لَأَرَيْنَاكَهُمْ",
    "السَّمَاوَاتِ",
    "الْمَدَائِنِ",
    "إِسْلَامِهِمْ"
   ],
   "a": 1,
   "why": "The ayah reads: وَلِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۚ وَإِلَى اللَّهِ تُرْجَعُ الْأُمُورُ",
   "src": "Quran 3:109",
   "itemId": "quran-3-109-complete",
   "section": "surah-3",
   "ar": "وَلِلَّهِ مَا فِي ـــــــ وَمَا فِي الْأَرْضِ ۚ وَإِلَى اللَّهِ تُرْجَعُ الْأُمُورُ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "مِسْكِينًا",
    "وَأَصْلَحْنَا",
    "بِآيَاتِنَا",
    "أَغْنَاهُمُ"
   ],
   "a": 2,
   "why": "The ayah reads: كَدَأْبِ آلِ فِرْعَوْنَ وَالَّذِينَ مِنْ قَبْلِهِمْ ۚ كَذَّبُوا بِآيَاتِنَا فَأَخَذَهُمُ اللَّهُ بِذُنُوبِهِمْ ۗ وَاللَّهُ شَدِيدُ الْعِقَابِ",
   "src": "Quran 3:11",
   "itemId": "quran-3-11-complete",
   "section": "surah-3",
   "ar": "كَدَأْبِ آلِ فِرْعَوْنَ وَالَّذِينَ مِنْ قَبْلِهِمْ ۚ كَذَّبُوا ـــــــ فَأَخَذَهُمُ اللَّهُ بِذُنُوبِهِمْ ۗ وَاللَّهُ شَدِيدُ الْعِقَابِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَيَدْرَءُونَ",
    "بِالْمَعْرُوفِ",
    "الْمَنْصُورُونَ",
    "وَرَوَاحُهَا"
   ],
   "a": 1,
   "why": "The ayah reads: كُنْتُمْ خَيْرَ أُمَّةٍ أُخْرِجَتْ لِلنَّاسِ تَأْمُرُونَ بِالْمَعْرُوفِ وَتَنْهَوْنَ عَنِ الْمُنْكَرِ وَتُؤْمِنُونَ بِاللَّهِ ۗ وَلَوْ آمَنَ أَهْلُ الْكِتَابِ لَكَانَ خَيْرًا لَهُمْ ۚ مِنْهُمُ الْمُؤْمِنُونَ وَأَكْثَرُهُمُ الْفَاسِقُونَ",
   "src": "Quran 3:110",
   "itemId": "quran-3-110-complete",
   "section": "surah-3",
   "ar": "كُنْتُمْ خَيْرَ أُمَّةٍ أُخْرِجَتْ لِلنَّاسِ تَأْمُرُونَ ـــــــ وَتَنْهَوْنَ عَنِ الْمُنْكَرِ وَتُؤْمِنُونَ بِاللَّهِ ۗ وَلَوْ آمَنَ أَهْلُ الْكِتَابِ لَكَانَ خَيْرًا لَهُمْ ۚ مِنْهُمُ الْمُؤْمِنُونَ وَأَكْثَرُهُمُ الْفَاسِقُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَبْلَغْتُكُمْ",
    "وَيُسْأَلُونَ",
    "يُقَاتِلُوكُمْ",
    "أَتُمِدُّونَنِ"
   ],
   "a": 2,
   "why": "The ayah reads: لَنْ يَضُرُّوكُمْ إِلَّا أَذًى ۖ وَإِنْ يُقَاتِلُوكُمْ يُوَلُّوكُمُ الْأَدْبَارَ ثُمَّ لَا يُنْصَرُونَ",
   "src": "Quran 3:111",
   "itemId": "quran-3-111-complete",
   "section": "surah-3",
   "ar": "لَنْ يَضُرُّوكُمْ إِلَّا أَذًى ۖ وَإِنْ ـــــــ يُوَلُّوكُمُ الْأَدْبَارَ ثُمَّ لَا يُنْصَرُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْأَنْبِيَاءَ",
    "يَفْتَرِينَهُ",
    "فَأَخَذَتْكُمُ",
    "الْقَانِطِينَ"
   ],
   "a": 0,
   "why": "The ayah reads: ضُرِبَتْ عَلَيْهِمُ الذِّلَّةُ أَيْنَ مَا ثُقِفُوا إِلَّا بِحَبْلٍ مِنَ اللَّهِ وَحَبْلٍ مِنَ النَّاسِ وَبَاءُوا بِغَضَبٍ مِنَ اللَّهِ وَضُرِبَتْ عَلَيْهِمُ الْمَسْكَنَةُ ۚ ذَٰلِكَ بِأَنَّهُمْ كَانُوا يَكْفُرُونَ بِآيَاتِ اللَّهِ وَيَقْتُلُونَ الْأَنْبِيَاءَ بِغَيْرِ حَقٍّ ۚ ذَٰلِكَ بِمَا عَصَوْا وَكَانُوا يَعْتَدُونَ",
   "src": "Quran 3:112",
   "itemId": "quran-3-112-complete",
   "section": "surah-3",
   "ar": "ضُرِبَتْ عَلَيْهِمُ الذِّلَّةُ أَيْنَ مَا ثُقِفُوا إِلَّا بِحَبْلٍ مِنَ اللَّهِ وَحَبْلٍ مِنَ النَّاسِ وَبَاءُوا بِغَضَبٍ مِنَ اللَّهِ وَضُرِبَتْ عَلَيْهِمُ الْمَسْكَنَةُ ۚ ذَٰلِكَ بِأَنَّهُمْ كَانُوا يَكْفُرُونَ بِآيَاتِ اللَّهِ وَيَقْتُلُونَ ـــــــ بِغَيْرِ حَقٍّ ۚ ذَٰلِكَ بِمَا عَصَوْا وَكَانُوا يَعْتَدُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْكِتَابِ",
    "أَرْجُلُهُمْ",
    "يُخْزِيهِمْ",
    "حَوْلَيْنِ"
   ],
   "a": 0,
   "why": "The ayah reads: ۞ لَيْسُوا سَوَاءً ۗ مِنْ أَهْلِ الْكِتَابِ أُمَّةٌ قَائِمَةٌ يَتْلُونَ آيَاتِ اللَّهِ آنَاءَ اللَّيْلِ وَهُمْ يَسْجُدُونَ",
   "src": "Quran 3:113",
   "itemId": "quran-3-113-complete",
   "section": "surah-3",
   "ar": "۞ لَيْسُوا سَوَاءً ۗ مِنْ أَهْلِ ـــــــ أُمَّةٌ قَائِمَةٌ يَتْلُونَ آيَاتِ اللَّهِ آنَاءَ اللَّيْلِ وَهُمْ يَسْجُدُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَالْعِصْيَانَ",
    "بِالْمَعْرُوفِ",
    "يُؤَاخِذُكُمُ",
    "اخْتِلَافًا"
   ],
   "a": 1,
   "why": "The ayah reads: يُؤْمِنُونَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَيَأْمُرُونَ بِالْمَعْرُوفِ وَيَنْهَوْنَ عَنِ الْمُنْكَرِ وَيُسَارِعُونَ فِي الْخَيْرَاتِ وَأُولَٰئِكَ مِنَ الصَّالِحِينَ",
   "src": "Quran 3:114",
   "itemId": "quran-3-114-complete",
   "section": "surah-3",
   "ar": "يُؤْمِنُونَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَيَأْمُرُونَ ـــــــ وَيَنْهَوْنَ عَنِ الْمُنْكَرِ وَيُسَارِعُونَ فِي الْخَيْرَاتِ وَأُولَٰئِكَ مِنَ الصَّالِحِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَمْوَالُهُمْ",
    "فَانْتَهَىٰ",
    "بِمَفَازَتِهِمْ",
    "الْأَوْتَادِ"
   ],
   "a": 0,
   "why": "The ayah reads: إِنَّ الَّذِينَ كَفَرُوا لَنْ تُغْنِيَ عَنْهُمْ أَمْوَالُهُمْ وَلَا أَوْلَادُهُمْ مِنَ اللَّهِ شَيْئًا ۖ وَأُولَٰئِكَ أَصْحَابُ النَّارِ ۚ هُمْ فِيهَا خَالِدُونَ",
   "src": "Quran 3:116",
   "itemId": "quran-3-116-complete",
   "section": "surah-3",
   "ar": "إِنَّ الَّذِينَ كَفَرُوا لَنْ تُغْنِيَ عَنْهُمْ ـــــــ وَلَا أَوْلَادُهُمْ مِنَ اللَّهِ شَيْئًا ۖ وَأُولَٰئِكَ أَصْحَابُ النَّارِ ۚ هُمْ فِيهَا خَالِدُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-2"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "فَأَهْلَكَتْهُ",
    "لِأَزْوَاجِكَ",
    "عِبَادَتِي",
    "لَأَقْتُلَنَّكَ"
   ],
   "a": 0,
   "why": "The ayah reads: مَثَلُ مَا يُنْفِقُونَ فِي هَٰذِهِ الْحَيَاةِ الدُّنْيَا كَمَثَلِ رِيحٍ فِيهَا صِرٌّ أَصَابَتْ حَرْثَ قَوْمٍ ظَلَمُوا أَنْفُسَهُمْ فَأَهْلَكَتْهُ ۚ وَمَا ظَلَمَهُمُ اللَّهُ وَلَٰكِنْ أَنْفُسَهُمْ يَظْلِمُونَ",
   "src": "Quran 3:117",
   "itemId": "quran-3-117-complete",
   "section": "surah-3",
   "ar": "مَثَلُ مَا يُنْفِقُونَ فِي هَٰذِهِ الْحَيَاةِ الدُّنْيَا كَمَثَلِ رِيحٍ فِيهَا صِرٌّ أَصَابَتْ حَرْثَ قَوْمٍ ظَلَمُوا أَنْفُسَهُمْ ـــــــ ۚ وَمَا ظَلَمَهُمُ اللَّهُ وَلَٰكِنْ أَنْفُسَهُمْ يَظْلِمُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "لِلْمُطَفِّفِينَ",
    "مُتَّكِئِينَ",
    "يَأْلُونَكُمْ",
    "بِقِنْطَارٍ"
   ],
   "a": 2,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَتَّخِذُوا بِطَانَةً مِنْ دُونِكُمْ لَا يَأْلُونَكُمْ خَبَالًا وَدُّوا مَا عَنِتُّمْ قَدْ بَدَتِ الْبَغْضَاءُ مِنْ أَفْوَاهِهِمْ وَمَا تُخْفِي صُدُورُهُمْ أَكْبَرُ ۚ قَدْ بَيَّنَّا لَكُمُ الْآيَاتِ ۖ إِنْ كُنْتُمْ تَعْقِلُونَ",
   "src": "Quran 3:118",
   "itemId": "quran-3-118-complete",
   "section": "surah-3",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَتَّخِذُوا بِطَانَةً مِنْ دُونِكُمْ لَا ـــــــ خَبَالًا وَدُّوا مَا عَنِتُّمْ قَدْ بَدَتِ الْبَغْضَاءُ مِنْ أَفْوَاهِهِمْ وَمَا تُخْفِي صُدُورُهُمْ أَكْبَرُ ۚ قَدْ بَيَّنَّا لَكُمُ الْآيَاتِ ۖ إِنْ كُنْتُمْ تَعْقِلُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يَرْجُمُوكُمْ",
    "تُحِبُّونَهُمْ",
    "سِيمَاهُمْ",
    "وَنَزَّلْنَاهُ"
   ],
   "a": 1,
   "why": "The ayah reads: هَا أَنْتُمْ أُولَاءِ تُحِبُّونَهُمْ وَلَا يُحِبُّونَكُمْ وَتُؤْمِنُونَ بِالْكِتَابِ كُلِّهِ وَإِذَا لَقُوكُمْ قَالُوا آمَنَّا وَإِذَا خَلَوْا عَضُّوا عَلَيْكُمُ الْأَنَامِلَ مِنَ الْغَيْظِ ۚ قُلْ مُوتُوا بِغَيْظِكُمْ ۗ إِنَّ اللَّهَ عَلِيمٌ بِذَاتِ الصُّدُورِ",
   "src": "Quran 3:119",
   "itemId": "quran-3-119-complete",
   "section": "surah-3",
   "ar": "هَا أَنْتُمْ أُولَاءِ ـــــــ وَلَا يُحِبُّونَكُمْ وَتُؤْمِنُونَ بِالْكِتَابِ كُلِّهِ وَإِذَا لَقُوكُمْ قَالُوا آمَنَّا وَإِذَا خَلَوْا عَضُّوا عَلَيْكُمُ الْأَنَامِلَ مِنَ الْغَيْظِ ۚ قُلْ مُوتُوا بِغَيْظِكُمْ ۗ إِنَّ اللَّهَ عَلِيمٌ بِذَاتِ الصُّدُورِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "تَمْسَسْكُمْ",
    "ثِيَابَهُمْ",
    "وَلِسَانًا",
    "فَانْبَجَسَتْ"
   ],
   "a": 0,
   "why": "The ayah reads: إِنْ تَمْسَسْكُمْ حَسَنَةٌ تَسُؤْهُمْ وَإِنْ تُصِبْكُمْ سَيِّئَةٌ يَفْرَحُوا بِهَا ۖ وَإِنْ تَصْبِرُوا وَتَتَّقُوا لَا يَضُرُّكُمْ كَيْدُهُمْ شَيْئًا ۗ إِنَّ اللَّهَ بِمَا يَعْمَلُونَ مُحِيطٌ",
   "src": "Quran 3:120",
   "itemId": "quran-3-120-complete",
   "section": "surah-3",
   "ar": "إِنْ ـــــــ حَسَنَةٌ تَسُؤْهُمْ وَإِنْ تُصِبْكُمْ سَيِّئَةٌ يَفْرَحُوا بِهَا ۖ وَإِنْ تَصْبِرُوا وَتَتَّقُوا لَا يَضُرُّكُمْ كَيْدُهُمْ شَيْئًا ۗ إِنَّ اللَّهَ بِمَا يَعْمَلُونَ مُحِيطٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَيَبْتَغُونَ",
    "مُتَقَابِلِينَ",
    "الْمَشْأَمَةِ",
    "الْمُؤْمِنِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: وَإِذْ غَدَوْتَ مِنْ أَهْلِكَ تُبَوِّئُ الْمُؤْمِنِينَ مَقَاعِدَ لِلْقِتَالِ ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ",
   "src": "Quran 3:121",
   "itemId": "quran-3-121-complete",
   "section": "surah-3",
   "ar": "وَإِذْ غَدَوْتَ مِنْ أَهْلِكَ تُبَوِّئُ ـــــــ مَقَاعِدَ لِلْقِتَالِ ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَبَرَكَاتُهُ",
    "الْمُؤْمِنُونَ",
    "وَانْصُرُوا",
    "لَأَقْتُلَنَّكَ"
   ],
   "a": 1,
   "why": "The ayah reads: إِذْ هَمَّتْ طَائِفَتَانِ مِنْكُمْ أَنْ تَفْشَلَا وَاللَّهُ وَلِيُّهُمَا ۗ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ",
   "src": "Quran 3:122",
   "itemId": "quran-3-122-complete",
   "section": "surah-3",
   "ar": "إِذْ هَمَّتْ طَائِفَتَانِ مِنْكُمْ أَنْ تَفْشَلَا وَاللَّهُ وَلِيُّهُمَا ۗ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يُعِيدَكُمْ",
    "الْأَيْدِي",
    "فَاتَّقُوا",
    "تَفْتَرُونَ"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنْتُمْ أَذِلَّةٌ ۖ فَاتَّقُوا اللَّهَ لَعَلَّكُمْ تَشْكُرُونَ",
   "src": "Quran 3:123",
   "itemId": "quran-3-123-complete",
   "section": "surah-3",
   "ar": "وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنْتُمْ أَذِلَّةٌ ۖ ـــــــ اللَّهَ لَعَلَّكُمْ تَشْكُرُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَالْجُلُودُ",
    "أَفَتَتَّخِذُونَهُ",
    "لَمَوْعِدُهُمْ",
    "لِلْمُؤْمِنِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: إِذْ تَقُولُ لِلْمُؤْمِنِينَ أَلَنْ يَكْفِيَكُمْ أَنْ يُمِدَّكُمْ رَبُّكُمْ بِثَلَاثَةِ آلَافٍ مِنَ الْمَلَائِكَةِ مُنْزَلِينَ",
   "src": "Quran 3:124",
   "itemId": "quran-3-124-complete",
   "section": "surah-3",
   "ar": "إِذْ تَقُولُ ـــــــ أَلَنْ يَكْفِيَكُمْ أَنْ يُمِدَّكُمْ رَبُّكُمْ بِثَلَاثَةِ آلَافٍ مِنَ الْمَلَائِكَةِ مُنْزَلِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "كَالدِّهَانِ",
    "وَالطَّاغُوتِ",
    "تُحِبُّونَهَا",
    "الْمَلَائِكَةِ"
   ],
   "a": 3,
   "why": "The ayah reads: بَلَىٰ ۚ إِنْ تَصْبِرُوا وَتَتَّقُوا وَيَأْتُوكُمْ مِنْ فَوْرِهِمْ هَٰذَا يُمْدِدْكُمْ رَبُّكُمْ بِخَمْسَةِ آلَافٍ مِنَ الْمَلَائِكَةِ مُسَوِّمِينَ",
   "src": "Quran 3:125",
   "itemId": "quran-3-125-complete",
   "section": "surah-3",
   "ar": "بَلَىٰ ۚ إِنْ تَصْبِرُوا وَتَتَّقُوا وَيَأْتُوكُمْ مِنْ فَوْرِهِمْ هَٰذَا يُمْدِدْكُمْ رَبُّكُمْ بِخَمْسَةِ آلَافٍ مِنَ ـــــــ مُسَوِّمِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-3"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "السَّيَّارَةِ",
    "تَسْمَعُوا",
    "قَائِمُونَ",
    "وَلِتَطْمَئِنَّ"
   ],
   "a": 3,
   "why": "The ayah reads: وَمَا جَعَلَهُ اللَّهُ إِلَّا بُشْرَىٰ لَكُمْ وَلِتَطْمَئِنَّ قُلُوبُكُمْ بِهِ ۗ وَمَا النَّصْرُ إِلَّا مِنْ عِنْدِ اللَّهِ الْعَزِيزِ الْحَكِيمِ",
   "src": "Quran 3:126",
   "itemId": "quran-3-126-complete",
   "section": "surah-3",
   "ar": "وَمَا جَعَلَهُ اللَّهُ إِلَّا بُشْرَىٰ لَكُمْ ـــــــ قُلُوبُكُمْ بِهِ ۗ وَمَا النَّصْرُ إِلَّا مِنْ عِنْدِ اللَّهِ الْعَزِيزِ الْحَكِيمِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-3"
  },
  {
   "q": "Which ayah comes right after this one in Surah Ali 'Imran?",
   "opts": [
    "لَيْسَ لَكَ مِنَ الْأَمْرِ شَيْءٌ أَوْ يَتُوبَ عَلَيْهِمْ أَوْ يُعَذِّبَهُمْ فَإِنَّهُمْ ظَالِمُونَ",
    "مِنْ قَبْلُ هُدًى لِلنَّاسِ وَأَنْزَلَ الْفُرْقَانَ ۗ إِنَّ الَّذِينَ كَفَرُوا بِآيَاتِ اللَّهِ لَهُمْ عَذَابٌ شَدِيدٌ ۗ وَاللَّهُ عَزِيزٌ ذُو انْتِقَامٍ",
    "إِنَّ الَّذِينَ تَوَلَّوْا مِنْكُمْ يَوْمَ الْتَقَى الْجَمْعَانِ إِنَّمَا اسْتَزَلَّهُمُ الشَّيْطَانُ بِبَعْضِ مَا كَسَبُوا ۖ وَلَقَدْ عَفَا اللَّهُ عَنْهُمْ ۗ إِنَّ اللَّهَ غَفُورٌ حَلِيمٌ",
    "فَتَقَبَّلَهَا رَبُّهَا بِقَبُولٍ حَسَنٍ وَأَنْبَتَهَا نَبَاتًا حَسَنًا وَكَفَّلَهَا زَكَرِيَّا ۖ كُلَّمَا دَخَلَ عَلَيْهَا زَكَرِيَّا الْمِحْرَابَ وَجَدَ عِنْدَهَا رِزْقًا ۖ قَالَ يَا مَرْيَمُ أَنَّىٰ لَكِ هَٰذَا ۖ قَالَتْ هُوَ مِنْ عِنْدِ اللَّهِ ۖ إِنَّ اللَّهَ يَرْزُقُ مَنْ يَشَاءُ بِغَيْرِ حِسَابٍ"
   ],
   "a": 0,
   "why": "It is ayah 128 of the surah.",
   "src": "Quran 3:128",
   "itemId": "quran-3-127-next",
   "section": "surah-3",
   "ar": "لِيَقْطَعَ طَرَفًا مِنَ الَّذِينَ كَفَرُوا أَوْ يَكْبِتَهُمْ فَيَنْقَلِبُوا خَائِبِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يُعَذِّبَهُمْ",
    "لَعَمْرُكَ",
    "تَقْدِرُوا",
    "تَوَفَّتْهُ"
   ],
   "a": 0,
   "why": "The ayah reads: لَيْسَ لَكَ مِنَ الْأَمْرِ شَيْءٌ أَوْ يَتُوبَ عَلَيْهِمْ أَوْ يُعَذِّبَهُمْ فَإِنَّهُمْ ظَالِمُونَ",
   "src": "Quran 3:128",
   "itemId": "quran-3-128-complete",
   "section": "surah-3",
   "ar": "لَيْسَ لَكَ مِنَ الْأَمْرِ شَيْءٌ أَوْ يَتُوبَ عَلَيْهِمْ أَوْ ـــــــ فَإِنَّهُمْ ظَالِمُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَبِالْكِتَابِ",
    "وَنَجَّيْنَاهُمْ",
    "وَمَأْوَاهُمُ",
    "السَّمَاوَاتِ"
   ],
   "a": 3,
   "why": "The ayah reads: وَلِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۚ يَغْفِرُ لِمَنْ يَشَاءُ وَيُعَذِّبُ مَنْ يَشَاءُ ۚ وَاللَّهُ غَفُورٌ رَحِيمٌ",
   "src": "Quran 3:129",
   "itemId": "quran-3-129-complete",
   "section": "surah-3",
   "ar": "وَلِلَّهِ مَا فِي ـــــــ وَمَا فِي الْأَرْضِ ۚ يَغْفِرُ لِمَنْ يَشَاءُ وَيُعَذِّبُ مَنْ يَشَاءُ ۚ وَاللَّهُ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "تَزِيدُونَنِي",
    "وَالنَّخْلُ",
    "الْأَبْصَارِ",
    "لَاتَّبَعُوكَ"
   ],
   "a": 2,
   "why": "The ayah reads: قَدْ كَانَ لَكُمْ آيَةٌ فِي فِئَتَيْنِ الْتَقَتَا ۖ فِئَةٌ تُقَاتِلُ فِي سَبِيلِ اللَّهِ وَأُخْرَىٰ كَافِرَةٌ يَرَوْنَهُمْ مِثْلَيْهِمْ رَأْيَ الْعَيْنِ ۚ وَاللَّهُ يُؤَيِّدُ بِنَصْرِهِ مَنْ يَشَاءُ ۗ إِنَّ فِي ذَٰلِكَ لَعِبْرَةً لِأُولِي الْأَبْصَارِ",
   "src": "Quran 3:13",
   "itemId": "quran-3-13-complete",
   "section": "surah-3",
   "ar": "قَدْ كَانَ لَكُمْ آيَةٌ فِي فِئَتَيْنِ الْتَقَتَا ۖ فِئَةٌ تُقَاتِلُ فِي سَبِيلِ اللَّهِ وَأُخْرَىٰ كَافِرَةٌ يَرَوْنَهُمْ مِثْلَيْهِمْ رَأْيَ الْعَيْنِ ۚ وَاللَّهُ يُؤَيِّدُ بِنَصْرِهِ مَنْ يَشَاءُ ۗ إِنَّ فِي ذَٰلِكَ لَعِبْرَةً لِأُولِي ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَالطَّيْرِ",
    "تَأْكُلُوا",
    "يَعْمَهُونَ",
    "الْعَرِمِ"
   ],
   "a": 1,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا الرِّبَا أَضْعَافًا مُضَاعَفَةً ۖ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ",
   "src": "Quran 3:130",
   "itemId": "quran-3-130-complete",
   "section": "surah-3",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا ـــــــ الرِّبَا أَضْعَافًا مُضَاعَفَةً ۖ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-4"
  },
  {
   "q": "Which ayah comes right after this one in Surah Ali 'Imran?",
   "opts": [
    "إِنَّ الَّذِينَ اشْتَرَوُا الْكُفْرَ بِالْإِيمَانِ لَنْ يَضُرُّوا اللَّهَ شَيْئًا وَلَهُمْ عَذَابٌ أَلِيمٌ",
    "إِنَّ الَّذِينَ يَشْتَرُونَ بِعَهْدِ اللَّهِ وَأَيْمَانِهِمْ ثَمَنًا قَلِيلًا أُولَٰئِكَ لَا خَلَاقَ لَهُمْ فِي الْآخِرَةِ وَلَا يُكَلِّمُهُمُ اللَّهُ وَلَا يَنْظُرُ إِلَيْهِمْ يَوْمَ الْقِيَامَةِ وَلَا يُزَكِّيهِمْ وَلَهُمْ عَذَابٌ أَلِيمٌ",
    "وَأَطِيعُوا اللَّهَ وَالرَّسُولَ لَعَلَّكُمْ تُرْحَمُونَ",
    "مَتَاعٌ قَلِيلٌ ثُمَّ مَأْوَاهُمْ جَهَنَّمُ ۚ وَبِئْسَ الْمِهَادُ"
   ],
   "a": 2,
   "why": "It is ayah 132 of the surah.",
   "src": "Quran 3:132",
   "itemId": "quran-3-131-next",
   "section": "surah-3",
   "ar": "وَاتَّقُوا النَّارَ الَّتِي أُعِدَّتْ لِلْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-4"
  },
  {
   "q": "Which ayah comes right after this one in Surah Ali 'Imran?",
   "opts": [
    "لَقَدْ سَمِعَ اللَّهُ قَوْلَ الَّذِينَ قَالُوا إِنَّ اللَّهَ فَقِيرٌ وَنَحْنُ أَغْنِيَاءُ ۘ سَنَكْتُبُ مَا قَالُوا وَقَتْلَهُمُ الْأَنْبِيَاءَ بِغَيْرِ حَقٍّ وَنَقُولُ ذُوقُوا عَذَابَ الْحَرِيقِ",
    "۞ وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ مِنْ رَبِّكُمْ وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ أُعِدَّتْ لِلْمُتَّقِينَ",
    "كَدَأْبِ آلِ فِرْعَوْنَ وَالَّذِينَ مِنْ قَبْلِهِمْ ۚ كَذَّبُوا بِآيَاتِنَا فَأَخَذَهُمُ اللَّهُ بِذُنُوبِهِمْ ۗ وَاللَّهُ شَدِيدُ الْعِقَابِ",
    "۞ يَسْتَبْشِرُونَ بِنِعْمَةٍ مِنَ اللَّهِ وَفَضْلٍ وَأَنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُؤْمِنِينَ"
   ],
   "a": 1,
   "why": "It is ayah 133 of the surah.",
   "src": "Quran 3:133",
   "itemId": "quran-3-132-next",
   "section": "surah-3",
   "ar": "وَأَطِيعُوا اللَّهَ وَالرَّسُولَ لَعَلَّكُمْ تُرْحَمُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْأَنْفَالُ",
    "لَاتَّخَذُوكَ",
    "اخْتَرْنَاهُمْ",
    "السَّمَاوَاتُ"
   ],
   "a": 3,
   "why": "The ayah reads: ۞ وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ مِنْ رَبِّكُمْ وَجَنَّةٍ عَرْضُهَا السَّمَاوَاتُ وَالْأَرْضُ أُعِدَّتْ لِلْمُتَّقِينَ",
   "src": "Quran 3:133",
   "itemId": "quran-3-133-complete",
   "section": "surah-3",
   "ar": "۞ وَسَارِعُوا إِلَىٰ مَغْفِرَةٍ مِنْ رَبِّكُمْ وَجَنَّةٍ عَرْضُهَا ـــــــ وَالْأَرْضُ أُعِدَّتْ لِلْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْأُنْثَيَيْنِ",
    "الْمُؤْمِنُونَ",
    "وَالْكَاظِمِينَ",
    "لِلْمَلَائِكَةِ"
   ],
   "a": 2,
   "why": "The ayah reads: الَّذِينَ يُنْفِقُونَ فِي السَّرَّاءِ وَالضَّرَّاءِ وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ",
   "src": "Quran 3:134",
   "itemId": "quran-3-134-complete",
   "section": "surah-3",
   "ar": "الَّذِينَ يُنْفِقُونَ فِي السَّرَّاءِ وَالضَّرَّاءِ ـــــــ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "فَاسْتَغْفَرُوا",
    "يَسْتَغْفِرُوا",
    "وَيَسْتَغْفِرُوا",
    "لِلْخَبِيثَاتِ"
   ],
   "a": 0,
   "why": "The ayah reads: وَالَّذِينَ إِذَا فَعَلُوا فَاحِشَةً أَوْ ظَلَمُوا أَنْفُسَهُمْ ذَكَرُوا اللَّهَ فَاسْتَغْفَرُوا لِذُنُوبِهِمْ وَمَنْ يَغْفِرُ الذُّنُوبَ إِلَّا اللَّهُ وَلَمْ يُصِرُّوا عَلَىٰ مَا فَعَلُوا وَهُمْ يَعْلَمُونَ",
   "src": "Quran 3:135",
   "itemId": "quran-3-135-complete",
   "section": "surah-3",
   "ar": "وَالَّذِينَ إِذَا فَعَلُوا فَاحِشَةً أَوْ ظَلَمُوا أَنْفُسَهُمْ ذَكَرُوا اللَّهَ ـــــــ لِذُنُوبِهِمْ وَمَنْ يَغْفِرُ الذُّنُوبَ إِلَّا اللَّهُ وَلَمْ يُصِرُّوا عَلَىٰ مَا فَعَلُوا وَهُمْ يَعْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-4"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يَنْتَظِرُونَ",
    "الْعَامِلِينَ",
    "وَبِالْكِتَابِ",
    "فَلَيُغَيِّرُنَّ"
   ],
   "a": 1,
   "why": "The ayah reads: أُولَٰئِكَ جَزَاؤُهُمْ مَغْفِرَةٌ مِنْ رَبِّهِمْ وَجَنَّاتٌ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا ۚ وَنِعْمَ أَجْرُ الْعَامِلِينَ",
   "src": "Quran 3:136",
   "itemId": "quran-3-136-complete",
   "section": "surah-3",
   "ar": "أُولَٰئِكَ جَزَاؤُهُمْ مَغْفِرَةٌ مِنْ رَبِّهِمْ وَجَنَّاتٌ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا ۚ وَنِعْمَ أَجْرُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "فَيَشْفَعُوا",
    "الْأَمْوَاتُ",
    "فَاسْلُكُوهُ",
    "الْمُكَذِّبِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: قَدْ خَلَتْ مِنْ قَبْلِكُمْ سُنَنٌ فَسِيرُوا فِي الْأَرْضِ فَانْظُرُوا كَيْفَ كَانَ عَاقِبَةُ الْمُكَذِّبِينَ",
   "src": "Quran 3:137",
   "itemId": "quran-3-137-complete",
   "section": "surah-3",
   "ar": "قَدْ خَلَتْ مِنْ قَبْلِكُمْ سُنَنٌ فَسِيرُوا فِي الْأَرْضِ فَانْظُرُوا كَيْفَ كَانَ عَاقِبَةُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-5"
  },
  {
   "q": "Which ayah comes right after this one in Surah Ali 'Imran?",
   "opts": [
    "وَلَا تَحْسَبَنَّ الَّذِينَ قُتِلُوا فِي سَبِيلِ اللَّهِ أَمْوَاتًا ۚ بَلْ أَحْيَاءٌ عِنْدَ رَبِّهِمْ يُرْزَقُونَ",
    "قُلْ إِنْ تُخْفُوا مَا فِي صُدُورِكُمْ أَوْ تُبْدُوهُ يَعْلَمْهُ اللَّهُ ۗ وَيَعْلَمُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
    "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَكُونُوا كَالَّذِينَ كَفَرُوا وَقَالُوا لِإِخْوَانِهِمْ إِذَا ضَرَبُوا فِي الْأَرْضِ أَوْ كَانُوا غُزًّى لَوْ كَانُوا عِنْدَنَا مَا مَاتُوا وَمَا قُتِلُوا لِيَجْعَلَ اللَّهُ ذَٰلِكَ حَسْرَةً فِي قُلُوبِهِمْ ۗ وَاللَّهُ يُحْيِي وَيُمِيتُ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ",
    "وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنْتُمُ الْأَعْلَوْنَ إِنْ كُنْتُمْ مُؤْمِنِينَ"
   ],
   "a": 3,
   "why": "It is ayah 139 of the surah.",
   "src": "Quran 3:139",
   "itemId": "quran-3-138-next",
   "section": "surah-3",
   "ar": "هَٰذَا بَيَانٌ لِلنَّاسِ وَهُدًى وَمَوْعِظَةٌ لِلْمُتَّقِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "فَاسْتَمِعُوا",
    "وَجُنُودَهُمَا",
    "يَعْبُدُونَنِي",
    "وَالْقَنَاطِيرِ"
   ],
   "a": 3,
   "why": "The ayah reads: زُيِّنَ لِلنَّاسِ حُبُّ الشَّهَوَاتِ مِنَ النِّسَاءِ وَالْبَنِينَ وَالْقَنَاطِيرِ الْمُقَنْطَرَةِ مِنَ الذَّهَبِ وَالْفِضَّةِ وَالْخَيْلِ الْمُسَوَّمَةِ وَالْأَنْعَامِ وَالْحَرْثِ ۗ ذَٰلِكَ مَتَاعُ الْحَيَاةِ الدُّنْيَا ۖ وَاللَّهُ عِنْدَهُ حُسْنُ الْمَآبِ",
   "src": "Quran 3:14",
   "itemId": "quran-3-14-complete",
   "section": "surah-3",
   "ar": "زُيِّنَ لِلنَّاسِ حُبُّ الشَّهَوَاتِ مِنَ النِّسَاءِ وَالْبَنِينَ ـــــــ الْمُقَنْطَرَةِ مِنَ الذَّهَبِ وَالْفِضَّةِ وَالْخَيْلِ الْمُسَوَّمَةِ وَالْأَنْعَامِ وَالْحَرْثِ ۗ ذَٰلِكَ مَتَاعُ الْحَيَاةِ الدُّنْيَا ۖ وَاللَّهُ عِنْدَهُ حُسْنُ الْمَآبِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَأَنْهَارًا",
    "السُّفَهَاءُ",
    "الظَّالِمِينَ",
    "لَأَزِيدَنَّكُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: إِنْ يَمْسَسْكُمْ قَرْحٌ فَقَدْ مَسَّ الْقَوْمَ قَرْحٌ مِثْلُهُ ۚ وَتِلْكَ الْأَيَّامُ نُدَاوِلُهَا بَيْنَ النَّاسِ وَلِيَعْلَمَ اللَّهُ الَّذِينَ آمَنُوا وَيَتَّخِذَ مِنْكُمْ شُهَدَاءَ ۗ وَاللَّهُ لَا يُحِبُّ الظَّالِمِينَ",
   "src": "Quran 3:140",
   "itemId": "quran-3-140-complete",
   "section": "surah-3",
   "ar": "إِنْ يَمْسَسْكُمْ قَرْحٌ فَقَدْ مَسَّ الْقَوْمَ قَرْحٌ مِثْلُهُ ۚ وَتِلْكَ الْأَيَّامُ نُدَاوِلُهَا بَيْنَ النَّاسِ وَلِيَعْلَمَ اللَّهُ الَّذِينَ آمَنُوا وَيَتَّخِذَ مِنْكُمْ شُهَدَاءَ ۗ وَاللَّهُ لَا يُحِبُّ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَالْإِكْرَامِ",
    "يَسْتَنْبِطُونَهُ",
    "الصَّابِرِينَ",
    "مُتْرَفِيهِمْ"
   ],
   "a": 2,
   "why": "The ayah reads: أَمْ حَسِبْتُمْ أَنْ تَدْخُلُوا الْجَنَّةَ وَلَمَّا يَعْلَمِ اللَّهُ الَّذِينَ جَاهَدُوا مِنْكُمْ وَيَعْلَمَ الصَّابِرِينَ",
   "src": "Quran 3:142",
   "itemId": "quran-3-142-complete",
   "section": "surah-3",
   "ar": "أَمْ حَسِبْتُمْ أَنْ تَدْخُلُوا الْجَنَّةَ وَلَمَّا يَعْلَمِ اللَّهُ الَّذِينَ جَاهَدُوا مِنْكُمْ وَيَعْلَمَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يُمْسِكُهُنَّ",
    "يَحْمِلُوهَا",
    "رَأَيْتُمُوهُ",
    "فَعَلَيْهِنَّ"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَقَدْ كُنْتُمْ تَمَنَّوْنَ الْمَوْتَ مِنْ قَبْلِ أَنْ تَلْقَوْهُ فَقَدْ رَأَيْتُمُوهُ وَأَنْتُمْ تَنْظُرُونَ",
   "src": "Quran 3:143",
   "itemId": "quran-3-143-complete",
   "section": "surah-3",
   "ar": "وَلَقَدْ كُنْتُمْ تَمَنَّوْنَ الْمَوْتَ مِنْ قَبْلِ أَنْ تَلْقَوْهُ فَقَدْ ـــــــ وَأَنْتُمْ تَنْظُرُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "امْرَأَتَيْنِ",
    "الشَّاكِرِينَ",
    "الْمُتَوَكِّلِينَ",
    "مَعْلُومَاتٌ"
   ],
   "a": 1,
   "why": "The ayah reads: وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ قَدْ خَلَتْ مِنْ قَبْلِهِ الرُّسُلُ ۚ أَفَإِنْ مَاتَ أَوْ قُتِلَ انْقَلَبْتُمْ عَلَىٰ أَعْقَابِكُمْ ۚ وَمَنْ يَنْقَلِبْ عَلَىٰ عَقِبَيْهِ فَلَنْ يَضُرَّ اللَّهَ شَيْئًا ۗ وَسَيَجْزِي اللَّهُ الشَّاكِرِينَ",
   "src": "Quran 3:144",
   "itemId": "quran-3-144-complete",
   "section": "surah-3",
   "ar": "وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ قَدْ خَلَتْ مِنْ قَبْلِهِ الرُّسُلُ ۚ أَفَإِنْ مَاتَ أَوْ قُتِلَ انْقَلَبْتُمْ عَلَىٰ أَعْقَابِكُمْ ۚ وَمَنْ يَنْقَلِبْ عَلَىٰ عَقِبَيْهِ فَلَنْ يَضُرَّ اللَّهَ شَيْئًا ۗ وَسَيَجْزِي اللَّهُ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْقَارِعَةُ",
    "لِيُطْفِئُوا",
    "الشَّاكِرِينَ",
    "فَارِقُوهُنَّ"
   ],
   "a": 2,
   "why": "The ayah reads: وَمَا كَانَ لِنَفْسٍ أَنْ تَمُوتَ إِلَّا بِإِذْنِ اللَّهِ كِتَابًا مُؤَجَّلًا ۗ وَمَنْ يُرِدْ ثَوَابَ الدُّنْيَا نُؤْتِهِ مِنْهَا وَمَنْ يُرِدْ ثَوَابَ الْآخِرَةِ نُؤْتِهِ مِنْهَا ۚ وَسَنَجْزِي الشَّاكِرِينَ",
   "src": "Quran 3:145",
   "itemId": "quran-3-145-complete",
   "section": "surah-3",
   "ar": "وَمَا كَانَ لِنَفْسٍ أَنْ تَمُوتَ إِلَّا بِإِذْنِ اللَّهِ كِتَابًا مُؤَجَّلًا ۗ وَمَنْ يُرِدْ ثَوَابَ الدُّنْيَا نُؤْتِهِ مِنْهَا وَمَنْ يُرِدْ ثَوَابَ الْآخِرَةِ نُؤْتِهِ مِنْهَا ۚ وَسَنَجْزِي ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "فَاقْرَءُوا",
    "اسْتَكَانُوا",
    "وَاتَّبِعُوهُ",
    "الدَّاخِلِينَ"
   ],
   "a": 1,
   "why": "The ayah reads: وَكَأَيِّنْ مِنْ نَبِيٍّ قَاتَلَ مَعَهُ رِبِّيُّونَ كَثِيرٌ فَمَا وَهَنُوا لِمَا أَصَابَهُمْ فِي سَبِيلِ اللَّهِ وَمَا ضَعُفُوا وَمَا اسْتَكَانُوا ۗ وَاللَّهُ يُحِبُّ الصَّابِرِينَ",
   "src": "Quran 3:146",
   "itemId": "quran-3-146-complete",
   "section": "surah-3",
   "ar": "وَكَأَيِّنْ مِنْ نَبِيٍّ قَاتَلَ مَعَهُ رِبِّيُّونَ كَثِيرٌ فَمَا وَهَنُوا لِمَا أَصَابَهُمْ فِي سَبِيلِ اللَّهِ وَمَا ضَعُفُوا وَمَا ـــــــ ۗ وَاللَّهُ يُحِبُّ الصَّابِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-5"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "تَثْقَفَنَّهُمْ",
    "وَإِسْرَافَنَا",
    "وَالصَّلَاةِ",
    "فَأَحْيَيْنَا"
   ],
   "a": 1,
   "why": "The ayah reads: وَمَا كَانَ قَوْلَهُمْ إِلَّا أَنْ قَالُوا رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
   "src": "Quran 3:147",
   "itemId": "quran-3-147-complete",
   "section": "surah-3",
   "ar": "وَمَا كَانَ قَوْلَهُمْ إِلَّا أَنْ قَالُوا رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا ـــــــ فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَدْبَارِهَا",
    "فَلَيُبَتِّكُنَّ",
    "السَّابِقُونَ",
    "الْمُحْسِنِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: فَآتَاهُمُ اللَّهُ ثَوَابَ الدُّنْيَا وَحُسْنَ ثَوَابِ الْآخِرَةِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ",
   "src": "Quran 3:148",
   "itemId": "quran-3-148-complete",
   "section": "surah-3",
   "ar": "فَآتَاهُمُ اللَّهُ ثَوَابَ الدُّنْيَا وَحُسْنَ ثَوَابِ الْآخِرَةِ ۗ وَاللَّهُ يُحِبُّ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "بِالْحُسْنَى",
    "وَالْأَوْلَادِ",
    "لِعِبَادِنَا",
    "فَتَنْقَلِبُوا"
   ],
   "a": 3,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا إِنْ تُطِيعُوا الَّذِينَ كَفَرُوا يَرُدُّوكُمْ عَلَىٰ أَعْقَابِكُمْ فَتَنْقَلِبُوا خَاسِرِينَ",
   "src": "Quran 3:149",
   "itemId": "quran-3-149-complete",
   "section": "surah-3",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا إِنْ تُطِيعُوا الَّذِينَ كَفَرُوا يَرُدُّوكُمْ عَلَىٰ أَعْقَابِكُمْ ـــــــ خَاسِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يَضُرُّونَكَ",
    "تَذْكُرُوا",
    "يُبْخَسُونَ",
    "أَؤُنَبِّئُكُمْ"
   ],
   "a": 3,
   "why": "The ayah reads: ۞ قُلْ أَؤُنَبِّئُكُمْ بِخَيْرٍ مِنْ ذَٰلِكُمْ ۚ لِلَّذِينَ اتَّقَوْا عِنْدَ رَبِّهِمْ جَنَّاتٌ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا وَأَزْوَاجٌ مُطَهَّرَةٌ وَرِضْوَانٌ مِنَ اللَّهِ ۗ وَاللَّهُ بَصِيرٌ بِالْعِبَادِ",
   "src": "Quran 3:15",
   "itemId": "quran-3-15-complete",
   "section": "surah-3",
   "ar": "۞ قُلْ ـــــــ بِخَيْرٍ مِنْ ذَٰلِكُمْ ۚ لِلَّذِينَ اتَّقَوْا عِنْدَ رَبِّهِمْ جَنَّاتٌ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا وَأَزْوَاجٌ مُطَهَّرَةٌ وَرِضْوَانٌ مِنَ اللَّهِ ۗ وَاللَّهُ بَصِيرٌ بِالْعِبَادِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "عَلِمْتُمُوهُنَّ",
    "الظَّالِمِينَ",
    "فَاشْهَدُوا",
    "الْأُخْدُودِ"
   ],
   "a": 1,
   "why": "The ayah reads: سَنُلْقِي فِي قُلُوبِ الَّذِينَ كَفَرُوا الرُّعْبَ بِمَا أَشْرَكُوا بِاللَّهِ مَا لَمْ يُنَزِّلْ بِهِ سُلْطَانًا ۖ وَمَأْوَاهُمُ النَّارُ ۚ وَبِئْسَ مَثْوَى الظَّالِمِينَ",
   "src": "Quran 3:151",
   "itemId": "quran-3-151-complete",
   "section": "surah-3",
   "ar": "سَنُلْقِي فِي قُلُوبِ الَّذِينَ كَفَرُوا الرُّعْبَ بِمَا أَشْرَكُوا بِاللَّهِ مَا لَمْ يُنَزِّلْ بِهِ سُلْطَانًا ۖ وَمَأْوَاهُمُ النَّارُ ۚ وَبِئْسَ مَثْوَى ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَتَنَازَعْتُمْ",
    "تُبْدُونَهَا",
    "وَلَتَنَازَعْتُمْ",
    "فَانْكِحُوا"
   ],
   "a": 0,
   "why": "The ayah reads: وَلَقَدْ صَدَقَكُمُ اللَّهُ وَعْدَهُ إِذْ تَحُسُّونَهُمْ بِإِذْنِهِ ۖ حَتَّىٰ إِذَا فَشِلْتُمْ وَتَنَازَعْتُمْ فِي الْأَمْرِ وَعَصَيْتُمْ مِنْ بَعْدِ مَا أَرَاكُمْ مَا تُحِبُّونَ ۚ مِنْكُمْ مَنْ يُرِيدُ الدُّنْيَا وَمِنْكُمْ مَنْ يُرِيدُ الْآخِرَةَ ۚ ثُمَّ صَرَفَكُمْ عَنْهُمْ لِيَبْتَلِيَكُمْ ۖ وَلَقَدْ عَفَا عَنْكُمْ ۗ وَاللَّهُ ذُو فَضْلٍ عَلَى الْمُؤْمِنِينَ",
   "src": "Quran 3:152",
   "itemId": "quran-3-152-complete",
   "section": "surah-3",
   "ar": "وَلَقَدْ صَدَقَكُمُ اللَّهُ وَعْدَهُ إِذْ تَحُسُّونَهُمْ بِإِذْنِهِ ۖ حَتَّىٰ إِذَا فَشِلْتُمْ ـــــــ فِي الْأَمْرِ وَعَصَيْتُمْ مِنْ بَعْدِ مَا أَرَاكُمْ مَا تُحِبُّونَ ۚ مِنْكُمْ مَنْ يُرِيدُ الدُّنْيَا وَمِنْكُمْ مَنْ يُرِيدُ الْآخِرَةَ ۚ ثُمَّ صَرَفَكُمْ عَنْهُمْ لِيَبْتَلِيَكُمْ ۖ وَلَقَدْ عَفَا عَنْكُمْ ۗ وَاللَّهُ ذُو فَضْلٍ عَلَى الْمُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَدْخِلْنِي",
    "وَالرَّسُولُ",
    "أَنْهَكُمَا",
    "وَأَيَّدْنَاهُ"
   ],
   "a": 1,
   "why": "The ayah reads: ۞ إِذْ تُصْعِدُونَ وَلَا تَلْوُونَ عَلَىٰ أَحَدٍ وَالرَّسُولُ يَدْعُوكُمْ فِي أُخْرَاكُمْ فَأَثَابَكُمْ غَمًّا بِغَمٍّ لِكَيْلَا تَحْزَنُوا عَلَىٰ مَا فَاتَكُمْ وَلَا مَا أَصَابَكُمْ ۗ وَاللَّهُ خَبِيرٌ بِمَا تَعْمَلُونَ",
   "src": "Quran 3:153",
   "itemId": "quran-3-153-complete",
   "section": "surah-3",
   "ar": "۞ إِذْ تُصْعِدُونَ وَلَا تَلْوُونَ عَلَىٰ أَحَدٍ ـــــــ يَدْعُوكُمْ فِي أُخْرَاكُمْ فَأَثَابَكُمْ غَمًّا بِغَمٍّ لِكَيْلَا تَحْزَنُوا عَلَىٰ مَا فَاتَكُمْ وَلَا مَا أَصَابَكُمْ ۗ وَاللَّهُ خَبِيرٌ بِمَا تَعْمَلُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يَقْتُلُونَنِي",
    "فَكَاتِبُوهُمْ",
    "الْخُرْطُومِ",
    "الْجَاهِلِيَّةِ"
   ],
   "a": 3,
   "why": "The ayah reads: ثُمَّ أَنْزَلَ عَلَيْكُمْ مِنْ بَعْدِ الْغَمِّ أَمَنَةً نُعَاسًا يَغْشَىٰ طَائِفَةً مِنْكُمْ ۖ وَطَائِفَةٌ قَدْ أَهَمَّتْهُمْ أَنْفُسُهُمْ يَظُنُّونَ بِاللَّهِ غَيْرَ الْحَقِّ ظَنَّ الْجَاهِلِيَّةِ ۖ يَقُولُونَ هَلْ لَنَا مِنَ الْأَمْرِ مِنْ شَيْءٍ ۗ قُلْ إِنَّ الْأَمْرَ كُلَّهُ لِلَّهِ ۗ يُخْفُونَ فِي أَنْفُسِهِمْ مَا لَا يُبْدُونَ لَكَ ۖ يَقُولُونَ لَوْ كَانَ لَنَا مِنَ الْأَمْرِ شَيْءٌ مَا قُتِلْنَا هَاهُنَا ۗ قُلْ لَوْ كُنْتُمْ فِي بُيُوتِكُمْ لَبَرَزَ الَّذِينَ كُتِبَ عَلَيْهِمُ الْقَتْلُ إِلَىٰ مَضَاجِعِهِمْ ۖ وَلِيَبْتَلِيَ اللَّهُ مَا فِي صُدُورِكُمْ وَلِيُمَحِّصَ مَا فِي قُلُوبِكُمْ ۗ وَاللَّهُ عَلِيمٌ بِذَاتِ الصُّدُورِ",
   "src": "Quran 3:154",
   "itemId": "quran-3-154-complete",
   "section": "surah-3",
   "ar": "ثُمَّ أَنْزَلَ عَلَيْكُمْ مِنْ بَعْدِ الْغَمِّ أَمَنَةً نُعَاسًا يَغْشَىٰ طَائِفَةً مِنْكُمْ ۖ وَطَائِفَةٌ قَدْ أَهَمَّتْهُمْ أَنْفُسُهُمْ يَظُنُّونَ بِاللَّهِ غَيْرَ الْحَقِّ ظَنَّ ـــــــ ۖ يَقُولُونَ هَلْ لَنَا مِنَ الْأَمْرِ مِنْ شَيْءٍ ۗ قُلْ إِنَّ الْأَمْرَ كُلَّهُ لِلَّهِ ۗ يُخْفُونَ فِي أَنْفُسِهِمْ مَا لَا يُبْدُونَ لَكَ ۖ يَقُولُونَ لَوْ كَانَ لَنَا مِنَ الْأَمْرِ شَيْءٌ مَا قُتِلْنَا هَاهُنَا ۗ قُلْ لَوْ كُنْتُمْ فِي بُيُوتِكُمْ لَبَرَزَ الَّذِينَ كُتِبَ عَلَيْهِمُ الْقَتْلُ إِلَىٰ مَضَاجِعِهِمْ ۖ وَلِيَبْتَلِيَ اللَّهُ مَا فِي صُدُورِكُمْ وَلِيُمَحِّصَ مَا فِي قُلُوبِكُمْ ۗ وَاللَّهُ عَلِيمٌ بِذَاتِ الصُّدُورِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَالنَّخْلَ",
    "وَيُؤْتُوا",
    "الْجَمْعَانِ",
    "تَسْجُدُوا"
   ],
   "a": 2,
   "why": "The ayah reads: إِنَّ الَّذِينَ تَوَلَّوْا مِنْكُمْ يَوْمَ الْتَقَى الْجَمْعَانِ إِنَّمَا اسْتَزَلَّهُمُ الشَّيْطَانُ بِبَعْضِ مَا كَسَبُوا ۖ وَلَقَدْ عَفَا اللَّهُ عَنْهُمْ ۗ إِنَّ اللَّهَ غَفُورٌ حَلِيمٌ",
   "src": "Quran 3:155",
   "itemId": "quran-3-155-complete",
   "section": "surah-3",
   "ar": "إِنَّ الَّذِينَ تَوَلَّوْا مِنْكُمْ يَوْمَ الْتَقَى ـــــــ إِنَّمَا اسْتَزَلَّهُمُ الشَّيْطَانُ بِبَعْضِ مَا كَسَبُوا ۖ وَلَقَدْ عَفَا اللَّهُ عَنْهُمْ ۗ إِنَّ اللَّهَ غَفُورٌ حَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "لِإِخْوَانِهِمْ",
    "الْمُنْتَصِرِينَ",
    "لِيَتَفَقَّهُوا",
    "أَوْلَادَهُنَّ"
   ],
   "a": 0,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَكُونُوا كَالَّذِينَ كَفَرُوا وَقَالُوا لِإِخْوَانِهِمْ إِذَا ضَرَبُوا فِي الْأَرْضِ أَوْ كَانُوا غُزًّى لَوْ كَانُوا عِنْدَنَا مَا مَاتُوا وَمَا قُتِلُوا لِيَجْعَلَ اللَّهُ ذَٰلِكَ حَسْرَةً فِي قُلُوبِهِمْ ۗ وَاللَّهُ يُحْيِي وَيُمِيتُ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "src": "Quran 3:156",
   "itemId": "quran-3-156-complete",
   "section": "surah-3",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَكُونُوا كَالَّذِينَ كَفَرُوا وَقَالُوا ـــــــ إِذَا ضَرَبُوا فِي الْأَرْضِ أَوْ كَانُوا غُزًّى لَوْ كَانُوا عِنْدَنَا مَا مَاتُوا وَمَا قُتِلُوا لِيَجْعَلَ اللَّهُ ذَٰلِكَ حَسْرَةً فِي قُلُوبِهِمْ ۗ وَاللَّهُ يُحْيِي وَيُمِيتُ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-6"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "تَقْتُلُوهُمْ",
    "لَمَغْفِرَةٌ",
    "تَعْمَلُونَ",
    "وَيَأْمَنُوا"
   ],
   "a": 1,
   "why": "The ayah reads: وَلَئِنْ قُتِلْتُمْ فِي سَبِيلِ اللَّهِ أَوْ مُتُّمْ لَمَغْفِرَةٌ مِنَ اللَّهِ وَرَحْمَةٌ خَيْرٌ مِمَّا يَجْمَعُونَ",
   "src": "Quran 3:157",
   "itemId": "quran-3-157-complete",
   "section": "surah-3",
   "ar": "وَلَئِنْ قُتِلْتُمْ فِي سَبِيلِ اللَّهِ أَوْ مُتُّمْ ـــــــ مِنَ اللَّهِ وَرَحْمَةٌ خَيْرٌ مِمَّا يَجْمَعُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "بِأَفْوَاهِهِمْ",
    "الْأَخْسَرِينَ",
    "الْأَمَانَاتِ",
    "الْمُتَوَكِّلِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: فَبِمَا رَحْمَةٍ مِنَ اللَّهِ لِنْتَ لَهُمْ ۖ وَلَوْ كُنْتَ فَظًّا غَلِيظَ الْقَلْبِ لَانْفَضُّوا مِنْ حَوْلِكَ ۖ فَاعْفُ عَنْهُمْ وَاسْتَغْفِرْ لَهُمْ وَشَاوِرْهُمْ فِي الْأَمْرِ ۖ فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُتَوَكِّلِينَ",
   "src": "Quran 3:159",
   "itemId": "quran-3-159-complete",
   "section": "surah-3",
   "ar": "فَبِمَا رَحْمَةٍ مِنَ اللَّهِ لِنْتَ لَهُمْ ۖ وَلَوْ كُنْتَ فَظًّا غَلِيظَ الْقَلْبِ لَانْفَضُّوا مِنْ حَوْلِكَ ۖ فَاعْفُ عَنْهُمْ وَاسْتَغْفِرْ لَهُمْ وَشَاوِرْهُمْ فِي الْأَمْرِ ۖ فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ ۚ إِنَّ اللَّهَ يُحِبُّ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "قُلُوبِهِمُ",
    "كِتَابَهُ",
    "يَقُولُونَ",
    "وَطَعَامُكُمْ"
   ],
   "a": 2,
   "why": "The ayah reads: الَّذِينَ يَقُولُونَ رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ النَّارِ",
   "src": "Quran 3:16",
   "itemId": "quran-3-16-complete",
   "section": "surah-3",
   "ar": "الَّذِينَ ـــــــ رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ النَّارِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-7"
  },
  {
   "q": "Which ayah comes right after this one in Surah Ali 'Imran?",
   "opts": [
    "قَالَتْ رَبِّ أَنَّىٰ يَكُونُ لِي وَلَدٌ وَلَمْ يَمْسَسْنِي بَشَرٌ ۖ قَالَ كَذَٰلِكِ اللَّهُ يَخْلُقُ مَا يَشَاءُ ۚ إِذَا قَضَىٰ أَمْرًا فَإِنَّمَا يَقُولُ لَهُ كُنْ فَيَكُونُ",
    "وَلَا تَحْسَبَنَّ الَّذِينَ قُتِلُوا فِي سَبِيلِ اللَّهِ أَمْوَاتًا ۚ بَلْ أَحْيَاءٌ عِنْدَ رَبِّهِمْ يُرْزَقُونَ",
    "۞ كُلُّ الطَّعَامِ كَانَ حِلًّا لِبَنِي إِسْرَائِيلَ إِلَّا مَا حَرَّمَ إِسْرَائِيلُ عَلَىٰ نَفْسِهِ مِنْ قَبْلِ أَنْ تُنَزَّلَ التَّوْرَاةُ ۗ قُلْ فَأْتُوا بِالتَّوْرَاةِ فَاتْلُوهَا إِنْ كُنْتُمْ صَادِقِينَ",
    "الصَّابِرِينَ وَالصَّادِقِينَ وَالْقَانِتِينَ وَالْمُنْفِقِينَ وَالْمُسْتَغْفِرِينَ بِالْأَسْحَارِ"
   ],
   "a": 3,
   "why": "It is ayah 17 of the surah.",
   "src": "Quran 3:17",
   "itemId": "quran-3-16-next",
   "section": "surah-3",
   "ar": "الَّذِينَ يَقُولُونَ رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ النَّارِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَلْوَانُهَا",
    "الْمُؤْمِنُونَ",
    "الشُّهَدَاءُ",
    "ظُهُورُهُمَا"
   ],
   "a": 1,
   "why": "The ayah reads: إِنْ يَنْصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ ۖ وَإِنْ يَخْذُلْكُمْ فَمَنْ ذَا الَّذِي يَنْصُرُكُمْ مِنْ بَعْدِهِ ۗ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ",
   "src": "Quran 3:160",
   "itemId": "quran-3-160-complete",
   "section": "surah-3",
   "ar": "إِنْ يَنْصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ ۖ وَإِنْ يَخْذُلْكُمْ فَمَنْ ذَا الَّذِي يَنْصُرُكُمْ مِنْ بَعْدِهِ ۗ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْبَحْرَيْنِ",
    "وَطَائِفَةٌ",
    "الْقِيَامَةِ",
    "لِيُثْبِتُوكَ"
   ],
   "a": 2,
   "why": "The ayah reads: وَمَا كَانَ لِنَبِيٍّ أَنْ يَغُلَّ ۚ وَمَنْ يَغْلُلْ يَأْتِ بِمَا غَلَّ يَوْمَ الْقِيَامَةِ ۚ ثُمَّ تُوَفَّىٰ كُلُّ نَفْسٍ مَا كَسَبَتْ وَهُمْ لَا يُظْلَمُونَ",
   "src": "Quran 3:161",
   "itemId": "quran-3-161-complete",
   "section": "surah-3",
   "ar": "وَمَا كَانَ لِنَبِيٍّ أَنْ يَغُلَّ ۚ وَمَنْ يَغْلُلْ يَأْتِ بِمَا غَلَّ يَوْمَ ـــــــ ۚ ثُمَّ تُوَفَّىٰ كُلُّ نَفْسٍ مَا كَسَبَتْ وَهُمْ لَا يُظْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْعَذَابَ",
    "يَضُرُّنَا",
    "يُعَذِّبُهُمْ",
    "وَمَأْوَاهُ"
   ],
   "a": 3,
   "why": "The ayah reads: أَفَمَنِ اتَّبَعَ رِضْوَانَ اللَّهِ كَمَنْ بَاءَ بِسَخَطٍ مِنَ اللَّهِ وَمَأْوَاهُ جَهَنَّمُ ۚ وَبِئْسَ الْمَصِيرُ",
   "src": "Quran 3:162",
   "itemId": "quran-3-162-complete",
   "section": "surah-3",
   "ar": "أَفَمَنِ اتَّبَعَ رِضْوَانَ اللَّهِ كَمَنْ بَاءَ بِسَخَطٍ مِنَ اللَّهِ ـــــــ جَهَنَّمُ ۚ وَبِئْسَ الْمَصِيرُ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْإِنْسَانُ",
    "طَيِّبَاتِكُمْ",
    "الْيَاقُوتُ",
    "الْمُؤْمِنِينَ"
   ],
   "a": 3,
   "why": "The ayah reads: لَقَدْ مَنَّ اللَّهُ عَلَى الْمُؤْمِنِينَ إِذْ بَعَثَ فِيهِمْ رَسُولًا مِنْ أَنْفُسِهِمْ يَتْلُو عَلَيْهِمْ آيَاتِهِ وَيُزَكِّيهِمْ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ وَإِنْ كَانُوا مِنْ قَبْلُ لَفِي ضَلَالٍ مُبِينٍ",
   "src": "Quran 3:164",
   "itemId": "quran-3-164-complete",
   "section": "surah-3",
   "ar": "لَقَدْ مَنَّ اللَّهُ عَلَى ـــــــ إِذْ بَعَثَ فِيهِمْ رَسُولًا مِنْ أَنْفُسِهِمْ يَتْلُو عَلَيْهِمْ آيَاتِهِ وَيُزَكِّيهِمْ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ وَإِنْ كَانُوا مِنْ قَبْلُ لَفِي ضَلَالٍ مُبِينٍ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَصَابَتْكُمْ",
    "وَيَخْتَارُ",
    "فَاسْتَمْسِكْ",
    "فَاخْشَوْهُمْ"
   ],
   "a": 0,
   "why": "The ayah reads: أَوَلَمَّا أَصَابَتْكُمْ مُصِيبَةٌ قَدْ أَصَبْتُمْ مِثْلَيْهَا قُلْتُمْ أَنَّىٰ هَٰذَا ۖ قُلْ هُوَ مِنْ عِنْدِ أَنْفُسِكُمْ ۗ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "src": "Quran 3:165",
   "itemId": "quran-3-165-complete",
   "section": "surah-3",
   "ar": "أَوَلَمَّا ـــــــ مُصِيبَةٌ قَدْ أَصَبْتُمْ مِثْلَيْهَا قُلْتُمْ أَنَّىٰ هَٰذَا ۖ قُلْ هُوَ مِنْ عِنْدِ أَنْفُسِكُمْ ۗ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "لَنَنْصُرَنَّكُمْ",
    "لَاتَّبَعْنَاكُمْ",
    "لَأَسْتَغْفِرَنَّ",
    "الْخَالِفِينَ"
   ],
   "a": 1,
   "why": "The ayah reads: وَلِيَعْلَمَ الَّذِينَ نَافَقُوا ۚ وَقِيلَ لَهُمْ تَعَالَوْا قَاتِلُوا فِي سَبِيلِ اللَّهِ أَوِ ادْفَعُوا ۖ قَالُوا لَوْ نَعْلَمُ قِتَالًا لَاتَّبَعْنَاكُمْ ۗ هُمْ لِلْكُفْرِ يَوْمَئِذٍ أَقْرَبُ مِنْهُمْ لِلْإِيمَانِ ۚ يَقُولُونَ بِأَفْوَاهِهِمْ مَا لَيْسَ فِي قُلُوبِهِمْ ۗ وَاللَّهُ أَعْلَمُ بِمَا يَكْتُمُونَ",
   "src": "Quran 3:167",
   "itemId": "quran-3-167-complete",
   "section": "surah-3",
   "ar": "وَلِيَعْلَمَ الَّذِينَ نَافَقُوا ۚ وَقِيلَ لَهُمْ تَعَالَوْا قَاتِلُوا فِي سَبِيلِ اللَّهِ أَوِ ادْفَعُوا ۖ قَالُوا لَوْ نَعْلَمُ قِتَالًا ـــــــ ۗ هُمْ لِلْكُفْرِ يَوْمَئِذٍ أَقْرَبُ مِنْهُمْ لِلْإِيمَانِ ۚ يَقُولُونَ بِأَفْوَاهِهِمْ مَا لَيْسَ فِي قُلُوبِهِمْ ۗ وَاللَّهُ أَعْلَمُ بِمَا يَكْتُمُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-7"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "لِإِخْوَانِهِمْ",
    "انْبِعَاثَهُمْ",
    "وَلَلْآخِرَةُ",
    "يَسْتَأْذِنُكَ"
   ],
   "a": 0,
   "why": "The ayah reads: الَّذِينَ قَالُوا لِإِخْوَانِهِمْ وَقَعَدُوا لَوْ أَطَاعُونَا مَا قُتِلُوا ۗ قُلْ فَادْرَءُوا عَنْ أَنْفُسِكُمُ الْمَوْتَ إِنْ كُنْتُمْ صَادِقِينَ",
   "src": "Quran 3:168",
   "itemId": "quran-3-168-complete",
   "section": "surah-3",
   "ar": "الَّذِينَ قَالُوا ـــــــ وَقَعَدُوا لَوْ أَطَاعُونَا مَا قُتِلُوا ۗ قُلْ فَادْرَءُوا عَنْ أَنْفُسِكُمُ الْمَوْتَ إِنْ كُنْتُمْ صَادِقِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "السَّرَّاءِ",
    "بِصَوْتِكَ",
    "أَحَطْنَا",
    "أَمْوَاتًا"
   ],
   "a": 3,
   "why": "The ayah reads: وَلَا تَحْسَبَنَّ الَّذِينَ قُتِلُوا فِي سَبِيلِ اللَّهِ أَمْوَاتًا ۚ بَلْ أَحْيَاءٌ عِنْدَ رَبِّهِمْ يُرْزَقُونَ",
   "src": "Quran 3:169",
   "itemId": "quran-3-169-complete",
   "section": "surah-3",
   "ar": "وَلَا تَحْسَبَنَّ الَّذِينَ قُتِلُوا فِي سَبِيلِ اللَّهِ ـــــــ ۚ بَلْ أَحْيَاءٌ عِنْدَ رَبِّهِمْ يُرْزَقُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَبِالْمُؤْمِنِينَ",
    "الْحَاكِمِينَ",
    "الْمُنْزِلِينَ",
    "وَيَسْتَبْشِرُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: فَرِحِينَ بِمَا آتَاهُمُ اللَّهُ مِنْ فَضْلِهِ وَيَسْتَبْشِرُونَ بِالَّذِينَ لَمْ يَلْحَقُوا بِهِمْ مِنْ خَلْفِهِمْ أَلَّا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "src": "Quran 3:170",
   "itemId": "quran-3-170-complete",
   "section": "surah-3",
   "ar": "فَرِحِينَ بِمَا آتَاهُمُ اللَّهُ مِنْ فَضْلِهِ ـــــــ بِالَّذِينَ لَمْ يَلْحَقُوا بِهِمْ مِنْ خَلْفِهِمْ أَلَّا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يَسْتَبْشِرُونَ",
    "الْمَلَكَيْنِ",
    "وَمُسْتَوْدَعَهَا",
    "الضَّلَالَةِ"
   ],
   "a": 0,
   "why": "The ayah reads: ۞ يَسْتَبْشِرُونَ بِنِعْمَةٍ مِنَ اللَّهِ وَفَضْلٍ وَأَنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُؤْمِنِينَ",
   "src": "Quran 3:171",
   "itemId": "quran-3-171-complete",
   "section": "surah-3",
   "ar": "۞ ـــــــ بِنِعْمَةٍ مِنَ اللَّهِ وَفَضْلٍ وَأَنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَبِرَسُولِي",
    "حَمَلْنَاكُمْ",
    "اسْتَجَابُوا",
    "أَسْتَغْفَرْتَ"
   ],
   "a": 2,
   "why": "The ayah reads: الَّذِينَ اسْتَجَابُوا لِلَّهِ وَالرَّسُولِ مِنْ بَعْدِ مَا أَصَابَهُمُ الْقَرْحُ ۚ لِلَّذِينَ أَحْسَنُوا مِنْهُمْ وَاتَّقَوْا أَجْرٌ عَظِيمٌ",
   "src": "Quran 3:172",
   "itemId": "quran-3-172-complete",
   "section": "surah-3",
   "ar": "الَّذِينَ ـــــــ لِلَّهِ وَالرَّسُولِ مِنْ بَعْدِ مَا أَصَابَهُمُ الْقَرْحُ ۚ لِلَّذِينَ أَحْسَنُوا مِنْهُمْ وَاتَّقَوْا أَجْرٌ عَظِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَالْبَنُونَ",
    "كَفَيْنَاكَ",
    "فَاخْشَوْهُمْ",
    "وَلِنَجْعَلَكَ"
   ],
   "a": 2,
   "why": "The ayah reads: الَّذِينَ قَالَ لَهُمُ النَّاسُ إِنَّ النَّاسَ قَدْ جَمَعُوا لَكُمْ فَاخْشَوْهُمْ فَزَادَهُمْ إِيمَانًا وَقَالُوا حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
   "src": "Quran 3:173",
   "itemId": "quran-3-173-complete",
   "section": "surah-3",
   "ar": "الَّذِينَ قَالَ لَهُمُ النَّاسُ إِنَّ النَّاسَ قَدْ جَمَعُوا لَكُمْ ـــــــ فَزَادَهُمْ إِيمَانًا وَقَالُوا حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الضُّعَفَاءِ",
    "فَانْقَلَبُوا",
    "نَفَقَاتُهُمْ",
    "أَبْصَارِهِنَّ"
   ],
   "a": 1,
   "why": "The ayah reads: فَانْقَلَبُوا بِنِعْمَةٍ مِنَ اللَّهِ وَفَضْلٍ لَمْ يَمْسَسْهُمْ سُوءٌ وَاتَّبَعُوا رِضْوَانَ اللَّهِ ۗ وَاللَّهُ ذُو فَضْلٍ عَظِيمٍ",
   "src": "Quran 3:174",
   "itemId": "quran-3-174-complete",
   "section": "surah-3",
   "ar": "ـــــــ بِنِعْمَةٍ مِنَ اللَّهِ وَفَضْلٍ لَمْ يَمْسَسْهُمْ سُوءٌ وَاتَّبَعُوا رِضْوَانَ اللَّهِ ۗ وَاللَّهُ ذُو فَضْلٍ عَظِيمٍ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْأَسْبَابَ",
    "الشَّيْطَانُ",
    "وَاذْكُرُوا",
    "فَاسْأَلُوهُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: إِنَّمَا ذَٰلِكُمُ الشَّيْطَانُ يُخَوِّفُ أَوْلِيَاءَهُ فَلَا تَخَافُوهُمْ وَخَافُونِ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "src": "Quran 3:175",
   "itemId": "quran-3-175-complete",
   "section": "surah-3",
   "ar": "إِنَّمَا ذَٰلِكُمُ ـــــــ يُخَوِّفُ أَوْلِيَاءَهُ فَلَا تَخَافُوهُمْ وَخَافُونِ إِنْ كُنْتُمْ مُؤْمِنِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْمَوْتَةَ",
    "أُولَٰئِكُمْ",
    "يُسَارِعُونَ",
    "فَأَوْرَدَهُمُ"
   ],
   "a": 2,
   "why": "The ayah reads: وَلَا يَحْزُنْكَ الَّذِينَ يُسَارِعُونَ فِي الْكُفْرِ ۚ إِنَّهُمْ لَنْ يَضُرُّوا اللَّهَ شَيْئًا ۗ يُرِيدُ اللَّهُ أَلَّا يَجْعَلَ لَهُمْ حَظًّا فِي الْآخِرَةِ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ",
   "src": "Quran 3:176",
   "itemId": "quran-3-176-complete",
   "section": "surah-3",
   "ar": "وَلَا يَحْزُنْكَ الَّذِينَ ـــــــ فِي الْكُفْرِ ۚ إِنَّهُمْ لَنْ يَضُرُّوا اللَّهَ شَيْئًا ۗ يُرِيدُ اللَّهُ أَلَّا يَجْعَلَ لَهُمْ حَظًّا فِي الْآخِرَةِ ۖ وَلَهُمْ عَذَابٌ عَظِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "بِبَالِغِيهِ",
    "بِالْإِيمَانِ",
    "أَفْئِدَتَهُمْ",
    "فَتَوَكَّلُوا"
   ],
   "a": 1,
   "why": "The ayah reads: إِنَّ الَّذِينَ اشْتَرَوُا الْكُفْرَ بِالْإِيمَانِ لَنْ يَضُرُّوا اللَّهَ شَيْئًا وَلَهُمْ عَذَابٌ أَلِيمٌ",
   "src": "Quran 3:177",
   "itemId": "quran-3-177-complete",
   "section": "surah-3",
   "ar": "إِنَّ الَّذِينَ اشْتَرَوُا الْكُفْرَ ـــــــ لَنْ يَضُرُّوا اللَّهَ شَيْئًا وَلَهُمْ عَذَابٌ أَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-8"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَرَأَيْتَكُمْ",
    "وَيَبْسُطُوا",
    "أَنْسَانِيهُ",
    "لِيَزْدَادُوا"
   ],
   "a": 3,
   "why": "The ayah reads: وَلَا يَحْسَبَنَّ الَّذِينَ كَفَرُوا أَنَّمَا نُمْلِي لَهُمْ خَيْرٌ لِأَنْفُسِهِمْ ۚ إِنَّمَا نُمْلِي لَهُمْ لِيَزْدَادُوا إِثْمًا ۚ وَلَهُمْ عَذَابٌ مُهِينٌ",
   "src": "Quran 3:178",
   "itemId": "quran-3-178-complete",
   "section": "surah-3",
   "ar": "وَلَا يَحْسَبَنَّ الَّذِينَ كَفَرُوا أَنَّمَا نُمْلِي لَهُمْ خَيْرٌ لِأَنْفُسِهِمْ ۚ إِنَّمَا نُمْلِي لَهُمْ ـــــــ إِثْمًا ۚ وَلَهُمْ عَذَابٌ مُهِينٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَالْآخِرِينَ",
    "لِيَذَّكَّرُوا",
    "الْمُؤْمِنِينَ",
    "الْأَغْلَالُ"
   ],
   "a": 2,
   "why": "The ayah reads: مَا كَانَ اللَّهُ لِيَذَرَ الْمُؤْمِنِينَ عَلَىٰ مَا أَنْتُمْ عَلَيْهِ حَتَّىٰ يَمِيزَ الْخَبِيثَ مِنَ الطَّيِّبِ ۗ وَمَا كَانَ اللَّهُ لِيُطْلِعَكُمْ عَلَى الْغَيْبِ وَلَٰكِنَّ اللَّهَ يَجْتَبِي مِنْ رُسُلِهِ مَنْ يَشَاءُ ۖ فَآمِنُوا بِاللَّهِ وَرُسُلِهِ ۚ وَإِنْ تُؤْمِنُوا وَتَتَّقُوا فَلَكُمْ أَجْرٌ عَظِيمٌ",
   "src": "Quran 3:179",
   "itemId": "quran-3-179-complete",
   "section": "surah-3",
   "ar": "مَا كَانَ اللَّهُ لِيَذَرَ ـــــــ عَلَىٰ مَا أَنْتُمْ عَلَيْهِ حَتَّىٰ يَمِيزَ الْخَبِيثَ مِنَ الطَّيِّبِ ۗ وَمَا كَانَ اللَّهُ لِيُطْلِعَكُمْ عَلَى الْغَيْبِ وَلَٰكِنَّ اللَّهَ يَجْتَبِي مِنْ رُسُلِهِ مَنْ يَشَاءُ ۖ فَآمِنُوا بِاللَّهِ وَرُسُلِهِ ۚ وَإِنْ تُؤْمِنُوا وَتَتَّقُوا فَلَكُمْ أَجْرٌ عَظِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَأَمْدَدْنَاهُمْ",
    "وَبِالرَّسُولِ",
    "تَرَكْتُمُوهَا",
    "وَالْمَلَائِكَةُ"
   ],
   "a": 3,
   "why": "The ayah reads: شَهِدَ اللَّهُ أَنَّهُ لَا إِلَٰهَ إِلَّا هُوَ وَالْمَلَائِكَةُ وَأُولُو الْعِلْمِ قَائِمًا بِالْقِسْطِ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ",
   "src": "Quran 3:18",
   "itemId": "quran-3-18-complete",
   "section": "surah-3",
   "ar": "شَهِدَ اللَّهُ أَنَّهُ لَا إِلَٰهَ إِلَّا هُوَ ـــــــ وَأُولُو الْعِلْمِ قَائِمًا بِالْقِسْطِ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "السَّمَاوَاتِ",
    "فَلْيَأْتِكُمْ",
    "بِالْمُؤْمِنِينَ",
    "وَتَسْلِيمًا"
   ],
   "a": 0,
   "why": "The ayah reads: وَلَا يَحْسَبَنَّ الَّذِينَ يَبْخَلُونَ بِمَا آتَاهُمُ اللَّهُ مِنْ فَضْلِهِ هُوَ خَيْرًا لَهُمْ ۖ بَلْ هُوَ شَرٌّ لَهُمْ ۖ سَيُطَوَّقُونَ مَا بَخِلُوا بِهِ يَوْمَ الْقِيَامَةِ ۗ وَلِلَّهِ مِيرَاثُ السَّمَاوَاتِ وَالْأَرْضِ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ",
   "src": "Quran 3:180",
   "itemId": "quran-3-180-complete",
   "section": "surah-3",
   "ar": "وَلَا يَحْسَبَنَّ الَّذِينَ يَبْخَلُونَ بِمَا آتَاهُمُ اللَّهُ مِنْ فَضْلِهِ هُوَ خَيْرًا لَهُمْ ۖ بَلْ هُوَ شَرٌّ لَهُمْ ۖ سَيُطَوَّقُونَ مَا بَخِلُوا بِهِ يَوْمَ الْقِيَامَةِ ۗ وَلِلَّهِ مِيرَاثُ ـــــــ وَالْأَرْضِ ۗ وَاللَّهُ بِمَا تَعْمَلُونَ خَبِيرٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَيَسْتَخْرِجَا",
    "يُهَاجِرُوا",
    "الْأَنْبِيَاءَ",
    "سَيَهْدِيهِمْ"
   ],
   "a": 2,
   "why": "The ayah reads: لَقَدْ سَمِعَ اللَّهُ قَوْلَ الَّذِينَ قَالُوا إِنَّ اللَّهَ فَقِيرٌ وَنَحْنُ أَغْنِيَاءُ ۘ سَنَكْتُبُ مَا قَالُوا وَقَتْلَهُمُ الْأَنْبِيَاءَ بِغَيْرِ حَقٍّ وَنَقُولُ ذُوقُوا عَذَابَ الْحَرِيقِ",
   "src": "Quran 3:181",
   "itemId": "quran-3-181-complete",
   "section": "surah-3",
   "ar": "لَقَدْ سَمِعَ اللَّهُ قَوْلَ الَّذِينَ قَالُوا إِنَّ اللَّهَ فَقِيرٌ وَنَحْنُ أَغْنِيَاءُ ۘ سَنَكْتُبُ مَا قَالُوا وَقَتْلَهُمُ ـــــــ بِغَيْرِ حَقٍّ وَنَقُولُ ذُوقُوا عَذَابَ الْحَرِيقِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يَسْتَعْجِلُونَ",
    "بِالْبَيِّنَاتِ",
    "فَاسْتَجَبْتُمْ",
    "لَمَبْعُوثُونَ"
   ],
   "a": 1,
   "why": "The ayah reads: الَّذِينَ قَالُوا إِنَّ اللَّهَ عَهِدَ إِلَيْنَا أَلَّا نُؤْمِنَ لِرَسُولٍ حَتَّىٰ يَأْتِيَنَا بِقُرْبَانٍ تَأْكُلُهُ النَّارُ ۗ قُلْ قَدْ جَاءَكُمْ رُسُلٌ مِنْ قَبْلِي بِالْبَيِّنَاتِ وَبِالَّذِي قُلْتُمْ فَلِمَ قَتَلْتُمُوهُمْ إِنْ كُنْتُمْ صَادِقِينَ",
   "src": "Quran 3:183",
   "itemId": "quran-3-183-complete",
   "section": "surah-3",
   "ar": "الَّذِينَ قَالُوا إِنَّ اللَّهَ عَهِدَ إِلَيْنَا أَلَّا نُؤْمِنَ لِرَسُولٍ حَتَّىٰ يَأْتِيَنَا بِقُرْبَانٍ تَأْكُلُهُ النَّارُ ۗ قُلْ قَدْ جَاءَكُمْ رُسُلٌ مِنْ قَبْلِي ـــــــ وَبِالَّذِي قُلْتُمْ فَلِمَ قَتَلْتُمُوهُمْ إِنْ كُنْتُمْ صَادِقِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "بِالْبَيِّنَاتِ",
    "لِلطَّيِّبَاتِ",
    "إِخْرَاجُهُمْ",
    "فَارِقُوهُنَّ"
   ],
   "a": 0,
   "why": "The ayah reads: فَإِنْ كَذَّبُوكَ فَقَدْ كُذِّبَ رُسُلٌ مِنْ قَبْلِكَ جَاءُوا بِالْبَيِّنَاتِ وَالزُّبُرِ وَالْكِتَابِ الْمُنِيرِ",
   "src": "Quran 3:184",
   "itemId": "quran-3-184-complete",
   "section": "surah-3",
   "ar": "فَإِنْ كَذَّبُوكَ فَقَدْ كُذِّبَ رُسُلٌ مِنْ قَبْلِكَ جَاءُوا ـــــــ وَالزُّبُرِ وَالْكِتَابِ الْمُنِيرِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْقِيَامَةِ",
    "وَوَهَبْنَا",
    "مُعَاجِزِينَ",
    "تُسِيمُونَ"
   ],
   "a": 0,
   "why": "The ayah reads: كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ۗ وَإِنَّمَا تُوَفَّوْنَ أُجُورَكُمْ يَوْمَ الْقِيَامَةِ ۖ فَمَنْ زُحْزِحَ عَنِ النَّارِ وَأُدْخِلَ الْجَنَّةَ فَقَدْ فَازَ ۗ وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ",
   "src": "Quran 3:185",
   "itemId": "quran-3-185-complete",
   "section": "surah-3",
   "ar": "كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ ۗ وَإِنَّمَا تُوَفَّوْنَ أُجُورَكُمْ يَوْمَ ـــــــ ۖ فَمَنْ زُحْزِحَ عَنِ النَّارِ وَأُدْخِلَ الْجَنَّةَ فَقَدْ فَازَ ۗ وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "لِلطَّاغِينَ",
    "وَزِينَتُهَا",
    "أَمْوَالِكُمْ",
    "اخْتَصَمُوا"
   ],
   "a": 2,
   "why": "The ayah reads: ۞ لَتُبْلَوُنَّ فِي أَمْوَالِكُمْ وَأَنْفُسِكُمْ وَلَتَسْمَعُنَّ مِنَ الَّذِينَ أُوتُوا الْكِتَابَ مِنْ قَبْلِكُمْ وَمِنَ الَّذِينَ أَشْرَكُوا أَذًى كَثِيرًا ۚ وَإِنْ تَصْبِرُوا وَتَتَّقُوا فَإِنَّ ذَٰلِكَ مِنْ عَزْمِ الْأُمُورِ",
   "src": "Quran 3:186",
   "itemId": "quran-3-186-complete",
   "section": "surah-3",
   "ar": "۞ لَتُبْلَوُنَّ فِي ـــــــ وَأَنْفُسِكُمْ وَلَتَسْمَعُنَّ مِنَ الَّذِينَ أُوتُوا الْكِتَابَ مِنْ قَبْلِكُمْ وَمِنَ الَّذِينَ أَشْرَكُوا أَذًى كَثِيرًا ۚ وَإِنْ تَصْبِرُوا وَتَتَّقُوا فَإِنَّ ذَٰلِكَ مِنْ عَزْمِ الْأُمُورِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَتَوَاصَوْا",
    "لَتُبَيِّنُنَّهُ",
    "الْعَقِيمَ",
    "وَبَلَغْنَا"
   ],
   "a": 1,
   "why": "The ayah reads: وَإِذْ أَخَذَ اللَّهُ مِيثَاقَ الَّذِينَ أُوتُوا الْكِتَابَ لَتُبَيِّنُنَّهُ لِلنَّاسِ وَلَا تَكْتُمُونَهُ فَنَبَذُوهُ وَرَاءَ ظُهُورِهِمْ وَاشْتَرَوْا بِهِ ثَمَنًا قَلِيلًا ۖ فَبِئْسَ مَا يَشْتَرُونَ",
   "src": "Quran 3:187",
   "itemId": "quran-3-187-complete",
   "section": "surah-3",
   "ar": "وَإِذْ أَخَذَ اللَّهُ مِيثَاقَ الَّذِينَ أُوتُوا الْكِتَابَ ـــــــ لِلنَّاسِ وَلَا تَكْتُمُونَهُ فَنَبَذُوهُ وَرَاءَ ظُهُورِهِمْ وَاشْتَرَوْا بِهِ ثَمَنًا قَلِيلًا ۖ فَبِئْسَ مَا يَشْتَرُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-9"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "تَحْسَبَنَّهُمْ",
    "وَتَصْرِيفِ",
    "رَاجِعُونَ",
    "الْحَرِيقِ"
   ],
   "a": 0,
   "why": "The ayah reads: لَا تَحْسَبَنَّ الَّذِينَ يَفْرَحُونَ بِمَا أَتَوْا وَيُحِبُّونَ أَنْ يُحْمَدُوا بِمَا لَمْ يَفْعَلُوا فَلَا تَحْسَبَنَّهُمْ بِمَفَازَةٍ مِنَ الْعَذَابِ ۖ وَلَهُمْ عَذَابٌ أَلِيمٌ",
   "src": "Quran 3:188",
   "itemId": "quran-3-188-complete",
   "section": "surah-3",
   "ar": "لَا تَحْسَبَنَّ الَّذِينَ يَفْرَحُونَ بِمَا أَتَوْا وَيُحِبُّونَ أَنْ يُحْمَدُوا بِمَا لَمْ يَفْعَلُوا فَلَا ـــــــ بِمَفَازَةٍ مِنَ الْعَذَابِ ۖ وَلَهُمْ عَذَابٌ أَلِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-10"
  },
  {
   "q": "Which ayah comes right after this one in Surah Ali 'Imran?",
   "opts": [
    "إِنَّ هَٰذَا لَهُوَ الْقَصَصُ الْحَقُّ ۚ وَمَا مِنْ إِلَٰهٍ إِلَّا اللَّهُ ۚ وَإِنَّ اللَّهَ لَهُوَ الْعَزِيزُ الْحَكِيمُ",
    "فَآتَاهُمُ اللَّهُ ثَوَابَ الدُّنْيَا وَحُسْنَ ثَوَابِ الْآخِرَةِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ",
    "إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِأُولِي الْأَلْبَابِ",
    "هُوَ الَّذِي يُصَوِّرُكُمْ فِي الْأَرْحَامِ كَيْفَ يَشَاءُ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ"
   ],
   "a": 2,
   "why": "It is ayah 190 of the surah.",
   "src": "Quran 3:190",
   "itemId": "quran-3-189-next",
   "section": "surah-3",
   "ar": "وَلِلَّهِ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ ۗ وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْإِسْلَامُ",
    "وَلَتَعْلُنَّ",
    "أَنْعَامُهُمْ",
    "الْمُرْسَلُونَ"
   ],
   "a": 0,
   "why": "The ayah reads: إِنَّ الدِّينَ عِنْدَ اللَّهِ الْإِسْلَامُ ۗ وَمَا اخْتَلَفَ الَّذِينَ أُوتُوا الْكِتَابَ إِلَّا مِنْ بَعْدِ مَا جَاءَهُمُ الْعِلْمُ بَغْيًا بَيْنَهُمْ ۗ وَمَنْ يَكْفُرْ بِآيَاتِ اللَّهِ فَإِنَّ اللَّهَ سَرِيعُ الْحِسَابِ",
   "src": "Quran 3:19",
   "itemId": "quran-3-19-complete",
   "section": "surah-3",
   "ar": "إِنَّ الدِّينَ عِنْدَ اللَّهِ ـــــــ ۗ وَمَا اخْتَلَفَ الَّذِينَ أُوتُوا الْكِتَابَ إِلَّا مِنْ بَعْدِ مَا جَاءَهُمُ الْعِلْمُ بَغْيًا بَيْنَهُمْ ۗ وَمَنْ يَكْفُرْ بِآيَاتِ اللَّهِ فَإِنَّ اللَّهَ سَرِيعُ الْحِسَابِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَالزَّكَاةِ",
    "فَيَحْلِفُونَ",
    "فَاذْكُرُوا",
    "السَّمَاوَاتِ"
   ],
   "a": 3,
   "why": "The ayah reads: إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِأُولِي الْأَلْبَابِ",
   "src": "Quran 3:190",
   "itemId": "quran-3-190-complete",
   "section": "surah-3",
   "ar": "إِنَّ فِي خَلْقِ ـــــــ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِأُولِي الْأَلْبَابِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الرَّاكِعُونَ",
    "يَسْتَنْكِحَهَا",
    "وَيَتَفَكَّرُونَ",
    "تَسْتَقْسِمُوا"
   ],
   "a": 2,
   "why": "The ayah reads: الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ",
   "src": "Quran 3:191",
   "itemId": "quran-3-191-complete",
   "section": "surah-3",
   "ar": "الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ ـــــــ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَاعْلَمُوا",
    "لِلظَّالِمِينَ",
    "الضُّعَفَاءُ",
    "بِتَأْوِيلِهِ"
   ],
   "a": 1,
   "why": "The ayah reads: رَبَّنَا إِنَّكَ مَنْ تُدْخِلِ النَّارَ فَقَدْ أَخْزَيْتَهُ ۖ وَمَا لِلظَّالِمِينَ مِنْ أَنْصَارٍ",
   "src": "Quran 3:192",
   "itemId": "quran-3-192-complete",
   "section": "surah-3",
   "ar": "رَبَّنَا إِنَّكَ مَنْ تُدْخِلِ النَّارَ فَقَدْ أَخْزَيْتَهُ ۖ وَمَا ـــــــ مِنْ أَنْصَارٍ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "اذْهَبُوا",
    "أَقْوَاتَهَا",
    "فَاكْتُبُوهُ",
    "لِلْإِيمَانِ"
   ],
   "a": 3,
   "why": "The ayah reads: رَبَّنَا إِنَّنَا سَمِعْنَا مُنَادِيًا يُنَادِي لِلْإِيمَانِ أَنْ آمِنُوا بِرَبِّكُمْ فَآمَنَّا ۚ رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ",
   "src": "Quran 3:193",
   "itemId": "quran-3-193-complete",
   "section": "surah-3",
   "ar": "رَبَّنَا إِنَّنَا سَمِعْنَا مُنَادِيًا يُنَادِي ـــــــ أَنْ آمِنُوا بِرَبِّكُمْ فَآمَنَّا ۚ رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَزْوَاجَكَ",
    "الْأَبْصَارَ",
    "الْقِيَامَةِ",
    "وَنَسْتَحْيِي"
   ],
   "a": 2,
   "why": "The ayah reads: رَبَّنَا وَآتِنَا مَا وَعَدْتَنَا عَلَىٰ رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ الْقِيَامَةِ ۗ إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ",
   "src": "Quran 3:194",
   "itemId": "quran-3-194-complete",
   "section": "surah-3",
   "ar": "رَبَّنَا وَآتِنَا مَا وَعَدْتَنَا عَلَىٰ رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ ـــــــ ۗ إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَلَأُدْخِلَنَّهُمْ",
    "بِأَعْدَائِكُمْ",
    "الْمُحْصَنَاتِ",
    "وَمَلَائِكَتِهِ"
   ],
   "a": 0,
   "why": "The ayah reads: فَاسْتَجَابَ لَهُمْ رَبُّهُمْ أَنِّي لَا أُضِيعُ عَمَلَ عَامِلٍ مِنْكُمْ مِنْ ذَكَرٍ أَوْ أُنْثَىٰ ۖ بَعْضُكُمْ مِنْ بَعْضٍ ۖ فَالَّذِينَ هَاجَرُوا وَأُخْرِجُوا مِنْ دِيَارِهِمْ وَأُوذُوا فِي سَبِيلِي وَقَاتَلُوا وَقُتِلُوا لَأُكَفِّرَنَّ عَنْهُمْ سَيِّئَاتِهِمْ وَلَأُدْخِلَنَّهُمْ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ ثَوَابًا مِنْ عِنْدِ اللَّهِ ۗ وَاللَّهُ عِنْدَهُ حُسْنُ الثَّوَابِ",
   "src": "Quran 3:195",
   "itemId": "quran-3-195-complete",
   "section": "surah-3",
   "ar": "فَاسْتَجَابَ لَهُمْ رَبُّهُمْ أَنِّي لَا أُضِيعُ عَمَلَ عَامِلٍ مِنْكُمْ مِنْ ذَكَرٍ أَوْ أُنْثَىٰ ۖ بَعْضُكُمْ مِنْ بَعْضٍ ۖ فَالَّذِينَ هَاجَرُوا وَأُخْرِجُوا مِنْ دِيَارِهِمْ وَأُوذُوا فِي سَبِيلِي وَقَاتَلُوا وَقُتِلُوا لَأُكَفِّرَنَّ عَنْهُمْ سَيِّئَاتِهِمْ ـــــــ جَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ ثَوَابًا مِنْ عِنْدِ اللَّهِ ۗ وَاللَّهُ عِنْدَهُ حُسْنُ الثَّوَابِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-10"
  },
  {
   "q": "Which ayah comes right after this one in Surah Ali 'Imran?",
   "opts": [
    "وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا ۚ وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ إِذْ كُنْتُمْ أَعْدَاءً فَأَلَّفَ بَيْنَ قُلُوبِكُمْ فَأَصْبَحْتُمْ بِنِعْمَتِهِ إِخْوَانًا وَكُنْتُمْ عَلَىٰ شَفَا حُفْرَةٍ مِنَ النَّارِ فَأَنْقَذَكُمْ مِنْهَا ۗ كَذَٰلِكَ يُبَيِّنُ اللَّهُ لَكُمْ آيَاتِهِ لَعَلَّكُمْ تَهْتَدُونَ",
    "مَتَاعٌ قَلِيلٌ ثُمَّ مَأْوَاهُمْ جَهَنَّمُ ۚ وَبِئْسَ الْمِهَادُ",
    "إِنَّ مَثَلَ عِيسَىٰ عِنْدَ اللَّهِ كَمَثَلِ آدَمَ ۖ خَلَقَهُ مِنْ تُرَابٍ ثُمَّ قَالَ لَهُ كُنْ فَيَكُونُ",
    "إِنَّ اللَّهَ لَا يَخْفَىٰ عَلَيْهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ"
   ],
   "a": 1,
   "why": "It is ayah 197 of the surah.",
   "src": "Quran 3:197",
   "itemId": "quran-3-196-next",
   "section": "surah-3",
   "ar": "لَا يَغُرَّنَّكَ تَقَلُّبُ الَّذِينَ كَفَرُوا فِي الْبِلَادِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-10"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "فَأَيَّدْنَا",
    "الْأَنْهَارُ",
    "بِالْحَسَنَةِ",
    "لَمَجْمُوعُونَ"
   ],
   "a": 1,
   "why": "The ayah reads: لَٰكِنِ الَّذِينَ اتَّقَوْا رَبَّهُمْ لَهُمْ جَنَّاتٌ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا نُزُلًا مِنْ عِنْدِ اللَّهِ ۗ وَمَا عِنْدَ اللَّهِ خَيْرٌ لِلْأَبْرَارِ",
   "src": "Quran 3:198",
   "itemId": "quran-3-198-complete",
   "section": "surah-3",
   "ar": "لَٰكِنِ الَّذِينَ اتَّقَوْا رَبَّهُمْ لَهُمْ جَنَّاتٌ تَجْرِي مِنْ تَحْتِهَا ـــــــ خَالِدِينَ فِيهَا نُزُلًا مِنْ عِنْدِ اللَّهِ ۗ وَمَا عِنْدَ اللَّهِ خَيْرٌ لِلْأَبْرَارِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْكِتَابِ",
    "وَلَبِثُوا",
    "فَانْبِذْ",
    "يَنْبُوعًا"
   ],
   "a": 0,
   "why": "The ayah reads: وَإِنَّ مِنْ أَهْلِ الْكِتَابِ لَمَنْ يُؤْمِنُ بِاللَّهِ وَمَا أُنْزِلَ إِلَيْكُمْ وَمَا أُنْزِلَ إِلَيْهِمْ خَاشِعِينَ لِلَّهِ لَا يَشْتَرُونَ بِآيَاتِ اللَّهِ ثَمَنًا قَلِيلًا ۗ أُولَٰئِكَ لَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ ۗ إِنَّ اللَّهَ سَرِيعُ الْحِسَابِ",
   "src": "Quran 3:199",
   "itemId": "quran-3-199-complete",
   "section": "surah-3",
   "ar": "وَإِنَّ مِنْ أَهْلِ ـــــــ لَمَنْ يُؤْمِنُ بِاللَّهِ وَمَا أُنْزِلَ إِلَيْكُمْ وَمَا أُنْزِلَ إِلَيْهِمْ خَاشِعِينَ لِلَّهِ لَا يَشْتَرُونَ بِآيَاتِ اللَّهِ ثَمَنًا قَلِيلًا ۗ أُولَٰئِكَ لَهُمْ أَجْرُهُمْ عِنْدَ رَبِّهِمْ ۗ إِنَّ اللَّهَ سَرِيعُ الْحِسَابِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-11"
  },
  {
   "q": "Which ayah comes right after this one in Surah Ali 'Imran?",
   "opts": [
    "يَا أَهْلَ الْكِتَابِ لِمَ تَكْفُرُونَ بِآيَاتِ اللَّهِ وَأَنْتُمْ تَشْهَدُونَ",
    "لَٰكِنِ الَّذِينَ اتَّقَوْا رَبَّهُمْ لَهُمْ جَنَّاتٌ تَجْرِي مِنْ تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا نُزُلًا مِنْ عِنْدِ اللَّهِ ۗ وَمَا عِنْدَ اللَّهِ خَيْرٌ لِلْأَبْرَارِ",
    "وَلِيَعْلَمَ الَّذِينَ نَافَقُوا ۚ وَقِيلَ لَهُمْ تَعَالَوْا قَاتِلُوا فِي سَبِيلِ اللَّهِ أَوِ ادْفَعُوا ۖ قَالُوا لَوْ نَعْلَمُ قِتَالًا لَاتَّبَعْنَاكُمْ ۗ هُمْ لِلْكُفْرِ يَوْمَئِذٍ أَقْرَبُ مِنْهُمْ لِلْإِيمَانِ ۚ يَقُولُونَ بِأَفْوَاهِهِمْ مَا لَيْسَ فِي قُلُوبِهِمْ ۗ وَاللَّهُ أَعْلَمُ بِمَا يَكْتُمُونَ",
    "نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَأَنْزَلَ التَّوْرَاةَ وَالْإِنْجِيلَ"
   ],
   "a": 3,
   "why": "It is ayah 3 of the surah.",
   "src": "Quran 3:3",
   "itemId": "quran-3-2-next",
   "section": "surah-3",
   "ar": "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "بِالْمُتَّقِينَ",
    "وَالْأُمِّيِّينَ",
    "يَتَحَاجُّونَ",
    "يُعِيدُوكُمْ"
   ],
   "a": 1,
   "why": "The ayah reads: فَإِنْ حَاجُّوكَ فَقُلْ أَسْلَمْتُ وَجْهِيَ لِلَّهِ وَمَنِ اتَّبَعَنِ ۗ وَقُلْ لِلَّذِينَ أُوتُوا الْكِتَابَ وَالْأُمِّيِّينَ أَأَسْلَمْتُمْ ۚ فَإِنْ أَسْلَمُوا فَقَدِ اهْتَدَوْا ۖ وَإِنْ تَوَلَّوْا فَإِنَّمَا عَلَيْكَ الْبَلَاغُ ۗ وَاللَّهُ بَصِيرٌ بِالْعِبَادِ",
   "src": "Quran 3:20",
   "itemId": "quran-3-20-complete",
   "section": "surah-3",
   "ar": "فَإِنْ حَاجُّوكَ فَقُلْ أَسْلَمْتُ وَجْهِيَ لِلَّهِ وَمَنِ اتَّبَعَنِ ۗ وَقُلْ لِلَّذِينَ أُوتُوا الْكِتَابَ ـــــــ أَأَسْلَمْتُمْ ۚ فَإِنْ أَسْلَمُوا فَقَدِ اهْتَدَوْا ۖ وَإِنْ تَوَلَّوْا فَإِنَّمَا عَلَيْكَ الْبَلَاغُ ۗ وَاللَّهُ بَصِيرٌ بِالْعِبَادِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَمْثَالُهَا",
    "وَعَزَّرُوهُ",
    "وَصَابِرُوا",
    "النَّصِيرُ"
   ],
   "a": 2,
   "why": "The ayah reads: يَا أَيُّهَا الَّذِينَ آمَنُوا اصْبِرُوا وَصَابِرُوا وَرَابِطُوا وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ",
   "src": "Quran 3:200",
   "itemId": "quran-3-200-complete",
   "section": "surah-3",
   "ar": "يَا أَيُّهَا الَّذِينَ آمَنُوا اصْبِرُوا ـــــــ وَرَابِطُوا وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "النَّبِيِّينَ",
    "السُّفَهَاءَ",
    "يُبَايِعْنَكَ",
    "الْكُنُوزِ"
   ],
   "a": 0,
   "why": "The ayah reads: إِنَّ الَّذِينَ يَكْفُرُونَ بِآيَاتِ اللَّهِ وَيَقْتُلُونَ النَّبِيِّينَ بِغَيْرِ حَقٍّ وَيَقْتُلُونَ الَّذِينَ يَأْمُرُونَ بِالْقِسْطِ مِنَ النَّاسِ فَبَشِّرْهُمْ بِعَذَابٍ أَلِيمٍ",
   "src": "Quran 3:21",
   "itemId": "quran-3-21-complete",
   "section": "surah-3",
   "ar": "إِنَّ الَّذِينَ يَكْفُرُونَ بِآيَاتِ اللَّهِ وَيَقْتُلُونَ ـــــــ بِغَيْرِ حَقٍّ وَيَقْتُلُونَ الَّذِينَ يَأْمُرُونَ بِالْقِسْطِ مِنَ النَّاسِ فَبَشِّرْهُمْ بِعَذَابٍ أَلِيمٍ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَظَنَنْتُمْ",
    "أَعْمَالُهُمْ",
    "الشَّافِعِينَ",
    "الْخَلَّاقُ"
   ],
   "a": 1,
   "why": "The ayah reads: أُولَٰئِكَ الَّذِينَ حَبِطَتْ أَعْمَالُهُمْ فِي الدُّنْيَا وَالْآخِرَةِ وَمَا لَهُمْ مِنْ نَاصِرِينَ",
   "src": "Quran 3:22",
   "itemId": "quran-3-22-complete",
   "section": "surah-3",
   "ar": "أُولَٰئِكَ الَّذِينَ حَبِطَتْ ـــــــ فِي الدُّنْيَا وَالْآخِرَةِ وَمَا لَهُمْ مِنْ نَاصِرِينَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَدْرَكَهُ",
    "تَسْنِيمٍ",
    "الْكِتَابِ",
    "تُفْتَنُونَ"
   ],
   "a": 2,
   "why": "The ayah reads: أَلَمْ تَرَ إِلَى الَّذِينَ أُوتُوا نَصِيبًا مِنَ الْكِتَابِ يُدْعَوْنَ إِلَىٰ كِتَابِ اللَّهِ لِيَحْكُمَ بَيْنَهُمْ ثُمَّ يَتَوَلَّىٰ فَرِيقٌ مِنْهُمْ وَهُمْ مُعْرِضُونَ",
   "src": "Quran 3:23",
   "itemId": "quran-3-23-complete",
   "section": "surah-3",
   "ar": "أَلَمْ تَرَ إِلَى الَّذِينَ أُوتُوا نَصِيبًا مِنَ ـــــــ يُدْعَوْنَ إِلَىٰ كِتَابِ اللَّهِ لِيَحْكُمَ بَيْنَهُمْ ثُمَّ يَتَوَلَّىٰ فَرِيقٌ مِنْهُمْ وَهُمْ مُعْرِضُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "مَعْدُودَاتٍ",
    "تُعَلِّمُونَ",
    "الْقِصَاصِ",
    "خَاطَبَهُمُ"
   ],
   "a": 0,
   "why": "The ayah reads: ذَٰلِكَ بِأَنَّهُمْ قَالُوا لَنْ تَمَسَّنَا النَّارُ إِلَّا أَيَّامًا مَعْدُودَاتٍ ۖ وَغَرَّهُمْ فِي دِينِهِمْ مَا كَانُوا يَفْتَرُونَ",
   "src": "Quran 3:24",
   "itemId": "quran-3-24-complete",
   "section": "surah-3",
   "ar": "ذَٰلِكَ بِأَنَّهُمْ قَالُوا لَنْ تَمَسَّنَا النَّارُ إِلَّا أَيَّامًا ـــــــ ۖ وَغَرَّهُمْ فِي دِينِهِمْ مَا كَانُوا يَفْتَرُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "لِلطَّاغِينَ",
    "مَحْجُورًا",
    "جَمَعْنَاهُمْ",
    "يُحَادُّونَ"
   ],
   "a": 2,
   "why": "The ayah reads: فَكَيْفَ إِذَا جَمَعْنَاهُمْ لِيَوْمٍ لَا رَيْبَ فِيهِ وَوُفِّيَتْ كُلُّ نَفْسٍ مَا كَسَبَتْ وَهُمْ لَا يُظْلَمُونَ",
   "src": "Quran 3:25",
   "itemId": "quran-3-25-complete",
   "section": "surah-3",
   "ar": "فَكَيْفَ إِذَا ـــــــ لِيَوْمٍ لَا رَيْبَ فِيهِ وَوُفِّيَتْ كُلُّ نَفْسٍ مَا كَسَبَتْ وَهُمْ لَا يُظْلَمُونَ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-11"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يُنْزِفُونَ",
    "بِنَصْرِ",
    "اللَّهُمَّ",
    "وَسَعَةً"
   ],
   "a": 2,
   "why": "The ayah reads: قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَنْ تَشَاءُ وَتَنْزِعُ الْمُلْكَ مِمَّنْ تَشَاءُ وَتُعِزُّ مَنْ تَشَاءُ وَتُذِلُّ مَنْ تَشَاءُ ۖ بِيَدِكَ الْخَيْرُ ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "src": "Quran 3:26",
   "itemId": "quran-3-26-complete",
   "section": "surah-3",
   "ar": "قُلِ ـــــــ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَنْ تَشَاءُ وَتَنْزِعُ الْمُلْكَ مِمَّنْ تَشَاءُ وَتُعِزُّ مَنْ تَشَاءُ وَتُذِلُّ مَنْ تَشَاءُ ۖ بِيَدِكَ الْخَيْرُ ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "قُبُلًا",
    "وَتُولِجُ",
    "وَصَدُّوا",
    "يَتَّبِعْ"
   ],
   "a": 1,
   "why": "The ayah reads: تُولِجُ اللَّيْلَ فِي النَّهَارِ وَتُولِجُ النَّهَارَ فِي اللَّيْلِ ۖ وَتُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ وَتُخْرِجُ الْمَيِّتَ مِنَ الْحَيِّ ۖ وَتَرْزُقُ مَنْ تَشَاءُ بِغَيْرِ حِسَابٍ",
   "src": "Quran 3:27",
   "itemId": "quran-3-27-complete",
   "section": "surah-3",
   "ar": "تُولِجُ اللَّيْلَ فِي النَّهَارِ ـــــــ النَّهَارَ فِي اللَّيْلِ ۖ وَتُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ وَتُخْرِجُ الْمَيِّتَ مِنَ الْحَيِّ ۖ وَتَرْزُقُ مَنْ تَشَاءُ بِغَيْرِ حِسَابٍ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "فَأَطَاعُوهُ",
    "وَابْتَلُوا",
    "الْحَوَايَا",
    "الْمُؤْمِنُونَ"
   ],
   "a": 3,
   "why": "The ayah reads: لَا يَتَّخِذِ الْمُؤْمِنُونَ الْكَافِرِينَ أَوْلِيَاءَ مِنْ دُونِ الْمُؤْمِنِينَ ۖ وَمَنْ يَفْعَلْ ذَٰلِكَ فَلَيْسَ مِنَ اللَّهِ فِي شَيْءٍ إِلَّا أَنْ تَتَّقُوا مِنْهُمْ تُقَاةً ۗ وَيُحَذِّرُكُمُ اللَّهُ نَفْسَهُ ۗ وَإِلَى اللَّهِ الْمَصِيرُ",
   "src": "Quran 3:28",
   "itemId": "quran-3-28-complete",
   "section": "surah-3",
   "ar": "لَا يَتَّخِذِ ـــــــ الْكَافِرِينَ أَوْلِيَاءَ مِنْ دُونِ الْمُؤْمِنِينَ ۖ وَمَنْ يَفْعَلْ ذَٰلِكَ فَلَيْسَ مِنَ اللَّهِ فِي شَيْءٍ إِلَّا أَنْ تَتَّقُوا مِنْهُمْ تُقَاةً ۗ وَيُحَذِّرُكُمُ اللَّهُ نَفْسَهُ ۗ وَإِلَى اللَّهِ الْمَصِيرُ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "وَمَزَّقْنَاهُمْ",
    "السَّمَاوَاتِ",
    "لِشُرَكَائِنَا",
    "فَالْمُقَسِّمَاتِ"
   ],
   "a": 1,
   "why": "The ayah reads: قُلْ إِنْ تُخْفُوا مَا فِي صُدُورِكُمْ أَوْ تُبْدُوهُ يَعْلَمْهُ اللَّهُ ۗ وَيَعْلَمُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "src": "Quran 3:29",
   "itemId": "quran-3-29-complete",
   "section": "surah-3",
   "ar": "قُلْ إِنْ تُخْفُوا مَا فِي صُدُورِكُمْ أَوْ تُبْدُوهُ يَعْلَمْهُ اللَّهُ ۗ وَيَعْلَمُ مَا فِي ـــــــ وَمَا فِي الْأَرْضِ ۗ وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "أَيْمَانُهُنَّ",
    "فَتَأْتِيَهُمْ",
    "وَيُفْسِدُونَ",
    "وَالْإِنْجِيلَ"
   ],
   "a": 3,
   "why": "The ayah reads: نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَأَنْزَلَ التَّوْرَاةَ وَالْإِنْجِيلَ",
   "src": "Quran 3:3",
   "itemId": "quran-3-3-complete",
   "section": "surah-3",
   "ar": "نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ مُصَدِّقًا لِمَا بَيْنَ يَدَيْهِ وَأَنْزَلَ التَّوْرَاةَ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "الْخَبَائِثَ",
    "وَيُحَذِّرُكُمُ",
    "نَكْسُوهَا",
    "بِمُزَحْزِحِهِ"
   ],
   "a": 1,
   "why": "The ayah reads: يَوْمَ تَجِدُ كُلُّ نَفْسٍ مَا عَمِلَتْ مِنْ خَيْرٍ مُحْضَرًا وَمَا عَمِلَتْ مِنْ سُوءٍ تَوَدُّ لَوْ أَنَّ بَيْنَهَا وَبَيْنَهُ أَمَدًا بَعِيدًا ۗ وَيُحَذِّرُكُمُ اللَّهُ نَفْسَهُ ۗ وَاللَّهُ رَءُوفٌ بِالْعِبَادِ",
   "src": "Quran 3:30",
   "itemId": "quran-3-30-complete",
   "section": "surah-3",
   "ar": "يَوْمَ تَجِدُ كُلُّ نَفْسٍ مَا عَمِلَتْ مِنْ خَيْرٍ مُحْضَرًا وَمَا عَمِلَتْ مِنْ سُوءٍ تَوَدُّ لَوْ أَنَّ بَيْنَهَا وَبَيْنَهُ أَمَدًا بَعِيدًا ۗ ـــــــ اللَّهُ نَفْسَهُ ۗ وَاللَّهُ رَءُوفٌ بِالْعِبَادِ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يَتَفَرَّقُونَ",
    "فَافْسَحُوا",
    "فَاتَّبِعُونِي",
    "بِتَأْوِيلِهِ"
   ],
   "a": 2,
   "why": "The ayah reads: قُلْ إِنْ كُنْتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ ۗ وَاللَّهُ غَفُورٌ رَحِيمٌ",
   "src": "Quran 3:31",
   "itemId": "quran-3-31-complete",
   "section": "surah-3",
   "ar": "قُلْ إِنْ كُنْتُمْ تُحِبُّونَ اللَّهَ ـــــــ يُحْبِبْكُمُ اللَّهُ وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ ۗ وَاللَّهُ غَفُورٌ رَحِيمٌ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-12"
  },
  {
   "q": "Complete the ayah from Surah Ali 'Imran.",
   "opts": [
    "يُبَدِّلُونَهُ",
    "الْكَافِرِينَ",
    "وَأَلْزَمَهُمْ",
    "وَيُسْتَهْزَأُ"
   ],
   "a": 1,
   "why": "The ayah reads: قُلْ أَطِيعُوا اللَّهَ وَالرَّسُولَ ۖ فَإِنْ تَوَلَّوْا فَإِنَّ اللَّهَ لَا يُحِبُّ الْكَافِرِينَ",
   "src": "Quran 3:32",
   "itemId": "quran-3-32-complete",
   "section": "surah-3",
   "ar": "قُلْ أَطِيعُوا اللَّهَ وَالرَّسُولَ ۖ فَإِنْ تَوَلَّوْا فَإِنَّ اللَّهَ لَا يُحِبُّ ـــــــ",
   "science": "quran",
   "game": "quran-surah-3-intermediate-12"
  }
 ],
 "advanced": []
};
(function () {
  var cache = {};
  window.AG_SECTION_FILE = "/assets/islamic/sections/";
  window.AG_SECTION_CACHE = cache;
  window.AG_LOAD_SECTION = function (sci, sec, done) {
    var key = sci + "/" + sec;
    if (cache[key]) { done && done(null, cache[key]); return; }
    if (typeof fetch !== "function") { done && done(new Error("no fetch"), null); return; }
    var meta = (window.AG_ISLAMIC_INDEX && window.AG_ISLAMIC_INDEX.meta) || {};
    var sciMeta = meta[sci] || {};
    var section = (sciMeta.sections || []).filter(function (s) { return s.id === sec; })[0];
    var urls = [];
    if (section && section.levels) {
      Object.keys(section.levels).forEach(function (lv) {
        var files = (section.levels[lv] && section.levels[lv].files) || 1;
        for (var i = 1; i <= files; i++) {
          urls.push(window.AG_SECTION_FILE + sci + "/" + sec + "/" + lv + "-" + i + ".json");
        }
      });
    }
    if (!urls.length) urls = [window.AG_SECTION_FILE + sci + "/" + sec + ".json"];
    var games = [], left = urls.length;
    urls.forEach(function (url) {
      fetch(url, { credentials: "same-origin" })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(function (d) {
          var g = (d && d.games) || [];
          for (var i = 0; i < g.length; i++) games.push(g[i]);
        })
        .catch(function () { /* one file missing must not sink the section */ })
        .then(function () {
          if (--left > 0) return;
          if (!games.length) { done && done(new Error("empty section"), null); return; }
          var out = { games: games };
          cache[key] = out;
          done && done(null, out);
        });
    });
  };
})();
