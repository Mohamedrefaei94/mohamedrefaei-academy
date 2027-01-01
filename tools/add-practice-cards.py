#!/usr/bin/env python3
"""Put the «Read and write» and «Games» cards on a lesson reader that already exists.

    python3 tools/add-practice-cards.py 12

The reader template writes those two cards only when the practice pages were in
the package it was built from. Lessons published before their practice pages
existed get them here instead: the cards are added in front of the next-lesson
card, and only when read-write/index.html or games/index.html is really in the
lesson folder. Running it twice changes nothing.
"""
import html
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARDS = (
    ("read-write", "Read and write", "اقْرَأْ وَاكْتَبْ",
     "The lesson's words, with a writing practice for each."),
    ("games", "Games", "أَلْعَابٌ", "Games made from this lesson's own questions."),
)


def card_html(slug, label_en, label_ar, note):
    return ('<div class="dl-card"><a class="btn gold dl-btn" href="%s/index.html">'
            '<span class="dl-ico" aria-hidden="true">&#9654;</span>'
            '<span><span class="dl-lbl">%s</span>'
            '<span class="dl-ar" lang="ar" dir="rtl">%s</span></span></a>'
            '<p class="dl-note">%s</p></div>'
            % (slug, html.escape(label_en), html.escape(label_ar), html.escape(note)))


def add_cards(lesson_dir):
    index = os.path.join(lesson_dir, "index.html")
    if not os.path.isfile(index):
        return None
    doc = open(index, encoding="utf-8").read()
    if 'href="games/index.html"' in doc and 'href="read-write/index.html"' in doc:
        return "already there"
    add = []
    for slug, label_en, label_ar, note in CARDS:
        if not os.path.isfile(os.path.join(lesson_dir, slug, "index.html")):
            continue
        if 'href="%s/index.html"' % slug in doc:
            continue
        add.append(card_html(slug, label_en, label_ar, note))
    if not add:
        return "nothing to add"
    block = "".join(c + "\n" for c in add)
    m = re.search(r'<div class="rel-card">', doc)
    if m:
        doc = doc[:m.start()] + block + doc[m.start():]
    else:
        anchor = '<p class="hint">'
        i = doc.find(anchor)
        if i < 0:
            i = doc.find('</main>')
        if i < 0:
            i = doc.find("</body>")
        if i < 0:
            return "no place found"
        doc = doc[:i] + block + doc[i:]
    open(index, "w", encoding="utf-8").write(doc)
    return "added %d card(s)" % len(add)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for arg in sys.argv[1:]:
        n = int(arg)
        d = os.path.join(ROOT, "islamic", "muslim-child", "lesson-%02d" % n)
        print("lesson %02d: %s" % (n, add_cards(d)))


if __name__ == "__main__":
    main()
