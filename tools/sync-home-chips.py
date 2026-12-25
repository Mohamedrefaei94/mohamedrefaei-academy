#!/usr/bin/env python3
"""Keep the home page's Islamic Studies chips in step with the sections list.

The chips are the same sixteen sections the /islamic grid shows, so they are written
from one list here. Seerah is highlighted as the section that is already live.
"""
import io, re

SECTIONS = [
    ("Seerah", "السيرة", "/islamic/sira", True),
    ("Creed", "العقيدة", "/islamic/aqeedah", False),
    ("Quran", "القرآن", "/islamic/quran", False),
    ("Tafsir", "التفسير", "/islamic/tafsir", False),
    ("Stories of the Prophets", "قصص الأنبياء", "/islamic/prophets", False),
    ("Stories of the Followers", "قصص التابعين", "/islamic/followers", False),
    ("Lives of the Companions", "حياة الصحابة", "/islamic/companions", False),
    ("Islamic History", "التاريخ الإسلامي", "/islamic/history", False),
    ("Hadith", "الحديث الشريف", "/islamic/hadith", False),
    ("Manners and Morals", "الآداب والأخلاق", "/islamic/adab", False),
    ("Duas and Adhkar", "الأدعية والأذكار", "/islamic/duas", False),
    ("The Beautiful Names", "أسماء الله الحسنى", "/islamic/names", False),
    ("Practical Worship", "الفقه", "/islamic/fiqh", False),
    ("Fiqh for Kids", "الفقه للصغار", "/islamic/fiqh-kids", False),
    ("Tajweed", "التجويد", "/islamic/tajweed", False),
    ("Quran Memorization", "تحفيظ القرآن", "/islamic/memorization", False),
    ("Festivals and Seasons", "الأعياد والمواسم", "/islamic/seasons", False),
    ("Stories of the Quran", "قصص القرآن", "/islamic/quran-stories", False),
]

CSS = """<style id="is-sections-css">
.is-sections{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:16px auto 0;max-width:960px;padding:0 5%}
.is-chip{display:inline-flex;flex-direction:column;align-items:center;gap:2px;white-space:nowrap;padding:8px 15px;border:1px solid rgba(214,173,88,.55);border-radius:14px;color:#d6ad58;text-decoration:none;font:600 15px/1.15 Arial,sans-serif;background:rgba(214,173,88,.06)}
.is-chip .ca{font-family:"Scheherazade New",serif;font-weight:400;font-size:17px;line-height:1.1;color:#e8cf95}
.is-chip-main .ca{color:#092b24}
.is-chip:hover{background:#d6ad58;color:#092b24}
.is-chip-main{border-color:#d6ad58;background:#d6ad58;color:#092b24;font-weight:700}
@media(max-width:640px){.is-chip{font-size:13.5px;padding:9px 14px}.is-sections{gap:8px}}
</style>
"""

def build():
    chips = "".join(
        '<a class="is-chip%s" href="%s"><span class="ce">%s</span><span class="ca" lang="ar" dir="rtl">%s</span></a>'
        % (" is-chip-main" if main else "", href, label, ar)
        for label, ar, href, main in SECTIONS)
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
