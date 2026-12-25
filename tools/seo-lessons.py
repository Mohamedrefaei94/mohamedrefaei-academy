#!/usr/bin/env python3
"""Idempotent SEO head injection for seerah lesson pages.
Usage: python3 tools/seo-lessons.py
"""
import re, pathlib, json

BASE = "https://mohamedrefaei.com"
SITE = "Mohamed Refaei Academy"

LESSONS = [
    {
        "dir": "islamic/sira/lesson-01",
        "n": 1,
        "unit": "Unit 1: Before Prophethood",
        "ar": "حَالُ الْعَالَمِ وَالْجَزِيرَةِ الْعَرَبِيَّةِ قَبْلَ الْإِسْلَامِ",
        "en": "The World and Arabia Before Islam",
        "desc": "Seerah for children, lesson 1: the state of the world and Arabia before Islam, with a full English audio reading and a parent card for discussion at home.",
        "img": "images/lesson-01.jpg",
        "audio": "audio/sira-01-en.mp3",
    },
    {
        "dir": "islamic/sira/lesson-02",
        "n": 2,
        "unit": "Unit 1: Before Prophethood",
        "ar": "نَسَبُ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ",
        "en": "The Lineage of the Prophet",
        "desc": "Seerah for children, lesson 2: the noble lineage of the Prophet Muhammad, peace be upon him, with an English audio reading and a parent card.",
        "img": "images/lesson-02.jpg",
        "audio": "audio/sira-02-en.mp3",
    },
    {
        "dir": "islamic/sira/lesson-03",
        "n": 3,
        "unit": "Unit 1: Before Prophethood",
        "ar": "مَوْلِدُ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ",
        "en": "The Birth of the Prophet",
        "desc": "Seerah for children, lesson 3: the birth of the Prophet Muhammad, peace be upon him, with an English audio reading and a parent card.",
        "img": "images/lesson-03.jpg",
        "audio": "audio/sira-03-en.mp3",
    },
]

START = "<!-- seo:start -->"
END = "<!-- seo:end -->"

def block(L):
    url = f"{BASE}/{L['dir']}/"
    img = f"{url}{L['img']}"
    title = f"Lesson {L['n']}: {L['en']} — Seerah for Children | {SITE}"
    ld = {
        "@context": "https://schema.org",
        "@type": ["LearningResource", "Article"],
        "name": f"Lesson {L['n']}: {L['en']}",
        "alternateName": L["ar"],
        "headline": f"Lesson {L['n']}: {L['en']}",
        "description": L["desc"],
        "inLanguage": "en",
        "learningResourceType": "Lesson",
        "educationalLevel": "Children",
        "audience": {"@type": "EducationalAudience", "educationalRole": "student"},
        "isPartOf": {
            "@type": "Course",
            "name": "The Prophet's Life for Children",
            "description": "A seerah series for children, in Arabic with English translation and audio.",
            "url": f"{BASE}/islamic/sira/",
        },
        "position": L["n"],
        "url": url,
        "image": img,
        "thumbnailUrl": img,
        "publisher": {"@type": "Person", "name": "Imam Mohamed Refaei", "url": BASE},
        "author": {"@type": "Person", "name": "Imam Mohamed Refaei", "url": BASE},
        "isAccessibleForFree": True,
        "encoding": {"@type": "MediaObject", "contentUrl": f"{url}{L['audio']}", "encodingFormat": "audio/mpeg"},
    }
    ld_json = json.dumps(ld, ensure_ascii=False, separators=(",", ":"))
    return f"""{START}
<title>{title}</title>
<meta name="description" content="{L['desc']}">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="en" href="{url}">
<link rel="alternate" hreflang="x-default" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="{SITE}">
<meta property="og:locale" content="en">
<meta property="og:title" content="Lesson {L['n']}: {L['en']}">
<meta property="og:description" content="{L['desc']}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{img}">
<meta property="og:image:alt" content="{L['en']}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Lesson {L['n']}: {L['en']}">
<meta name="twitter:description" content="{L['desc']}">
<meta name="twitter:image" content="{img}">
<script type="application/ld+json">{ld_json}</script>
{END}"""

for L in LESSONS:
    p = pathlib.Path(L["dir"]) / "index.html"
    html = p.read_text(encoding="utf-8")
    # strip a previous injection
    html = re.sub(re.escape(START) + r".*?" + re.escape(END), "", html, flags=re.S)
    b = block(L)
    # drop any pre-existing <title> so ours is the single one
    html = re.sub(r"<title>.*?</title>", "", html, count=1, flags=re.S)
    if "</head>" in html:
        html = html.replace("</head>", b + "\n</head>", 1)
    else:
        html = b + "\n" + html
    p.write_text(html, encoding="utf-8")
    print("seo ok:", p)
