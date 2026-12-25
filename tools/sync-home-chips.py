#!/usr/bin/env python3
"""Keep the home page's Islamic Studies chips in step with the sections list.

The chips are the same sixteen sections the /islamic grid shows, so they are written
from one list here. Seerah is highlighted as the section that is already live.
"""
import io, re

SECTIONS = [
    ("Seerah", "/islamic/sira", True),
    ("Creed", "/islamic/aqeedah", False),
    ("Quran", "/islamic/quran", False),
    ("Stories of the Prophets", "/islamic/prophets", False),
    ("Manners and Morals", "/islamic/adab", False),
    ("Hadith", "/islamic/hadith", False),
    ("Stories of the Quran", "/islamic/quran-stories", False),
    ("The Beautiful Names", "/islamic/names", False),
    ("Practical Worship", "/islamic/fiqh", False),
    ("Festivals and Seasons", "/islamic/seasons", False),
    ("Lives of the Companions", "/islamic/companions", False),
    ("Islamic History", "/islamic/history", False),
    ("Duas and Adhkar", "/islamic/duas", False),
    ("Fiqh for Kids", "/islamic/fiqh-kids", False),
    ("Tajweed", "/islamic/tajweed", False),
    ("Stories of the Followers", "/islamic/followers", False),
    ("Tafsir", "/islamic/tafsir", False),
    ("Quran Memorization", "/islamic/memorization", False),
]

CSS = """<style id="is-sections-css">
.is-sections{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:16px auto 0;max-width:960px;padding:0 5%}
.is-chip{display:inline-block;white-space:nowrap;padding:10px 17px;border:1px solid rgba(214,173,88,.55);border-radius:999px;color:#d6ad58;text-decoration:none;font:600 15px/1 Arial,sans-serif;background:rgba(214,173,88,.06)}
.is-chip:hover{background:#d6ad58;color:#092b24}
.is-chip-main{border-color:#d6ad58;background:#d6ad58;color:#092b24;font-weight:700}
@media(max-width:640px){.is-chip{font-size:13.5px;padding:9px 14px}.is-sections{gap:8px}}
</style>
"""

def build():
    chips = "".join(
        '<a class="is-chip%s" href="%s">%s</a>' % (" is-chip-main" if main else "", href, label)
        for label, href, main in SECTIONS)
    block = '<div class="is-sections" aria-label="Islamic Studies sections">\n  %s\n</div>' % chips
    s = io.open("index.html", encoding="utf-8").read()
    s2, n = re.subn(r'<div class="is-sections".*?</div>', block, s, count=1, flags=re.S)
    if not n:
        print("no chips block found"); return
    if 'id="is-sections-css"' in s2:
        s2 = re.sub(r'<style id="is-sections-css">.*?</style>', CSS, s2, count=1, flags=re.S)
    else:
        s2 = s2.replace("</head>", CSS + "</head>", 1)
    io.open("index.html", "w", encoding="utf-8").write(s2)
    print("chips:", len(SECTIONS))

if __name__ == "__main__":
    build()
