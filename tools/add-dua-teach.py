#!/usr/bin/env python3
"""Fill a duas card page's teaching section from the spec's "teach" object.

    python3 tools/add-dua-teach.py data/islamic/duas/prayer/01-salah-opening.json [--out DIR]

The card page is built first by tools/make-dua-card.py, which leaves the
<section class="teach"> block empty. This script replaces that block's contents
with the ten sections the live duas cards carry, using the spec's fields. Text
that the spec does not carry is left empty rather than invented.

Spec shape (all keys optional, every Arabic line has its English under it):

  "teach": {
    "meaning":  [ar, en],
    "lines":    [[phrase_ar, ar, en], ...],
    "words":    [[word_ar, ar, en], ...],
    "teaches":  [[ar, en], ...],
    "virtues":  [[ar, en, pill], ...],
    "adhkar":   [[ar, en, pill], ...],
    "story":    [ar, en],
    "mistake":  [ar, en],
    "questions":[[q_ar, a_ar, en], ...],
    "when":     [ar, en]
  }
"""
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

HEADS = [
    ("meaning", "الْمَعْنَى الْعَامُّ", "Overall meaning"),
    ("lines", "شَرْحُ الدُّعَاءِ جُمْلَةً جُمْلَةً", "Sentence by sentence"),
    ("words", "غَرِيبُ الْكَلِمَاتِ", "Difficult words"),
    ("teaches", "مَا يُعَلِّمُهُ لِلطِّفْلِ", "What it teaches the child"),
    ("virtues", "الْفَضَائِلُ", "Virtues"),
    ("adhkar", "أَذْكَارُ هَذَا الْمَوْضِعِ", "Other adhkar for this occasion"),
    ("story", "قِصَّةٌ قَصِيرَةٌ", "A short story"),
    ("mistake", "خَطَأٌ شَائِعٌ", "A common mistake"),
    ("questions", "أَسْئِلَةٌ لِلطَّالِبِ", "Questions for the student"),
    ("when", "مَتَى يُقَالُ وَفَضْلُهُ", "When it is said and its merit"),
]


def esc(v):
    return html.escape(v or "", quote=True)


def ar(v):
    return '<p class="t-ar" lang="ar" dir="rtl">%s</p>' % esc(v)


def en(v):
    return '<p class="t-en">%s</p>' % esc(v)


def head(ar_h, en_h):
    return '<h3>%s <span>%s</span></h3>' % (esc(ar_h), esc(en_h))


def pair(v):
    if not v:
        return ""
    return ar(v[0]) + en(v[1] if len(v) > 1 else "")


def ul(items):
    return "<ul>%s</ul>" % "".join(items) if items else ""


def pill(v):
    return '<span class="t-pill">%s</span>' % esc(v) if v else ""


def build_teach(t):
    out = []
    for key, ar_h, en_h in HEADS:
        v = t.get(key)
        out.append(head(ar_h, en_h))
        if key in ("meaning", "story", "mistake", "when"):
            out.append(pair(v))
        elif key == "lines":
            out.append(ul(['<li><p class="t-ph" lang="ar" dir="rtl">%s</p>%s%s</li>'
                           % (esc(x[0]), ar(x[1] if len(x) > 1 else ""),
                              en(x[2] if len(x) > 2 else "")) for x in (v or [])]))
        elif key == "words":
            out.append(ul(['<li><b lang="ar" dir="rtl">%s</b>%s%s</li>'
                           % (esc(x[0]), ar(x[1] if len(x) > 1 else ""),
                              en(x[2] if len(x) > 2 else "")) for x in (v or [])]))
        elif key in ("teaches",):
            out.append(ul(["<li>%s%s</li>" % (ar(x[0]), en(x[1] if len(x) > 1 else ""))
                           for x in (v or [])]))
        elif key in ("virtues", "adhkar"):
            out.append(ul(["<li>%s%s%s</li>" % (ar(x[0]), en(x[1] if len(x) > 1 else ""),
                                                pill(x[2] if len(x) > 2 else ""))
                           for x in (v or [])]))
        elif key == "questions":
            out.append(ul(['<li><p class="t-q" lang="ar" dir="rtl">%s</p>%s%s</li>'
                           % (esc(x[0]), ar(x[1] if len(x) > 1 else ""),
                              en(x[2] if len(x) > 2 else "")) for x in (v or [])]))
    return '<section class="teach"><h2><span class="ar" lang="ar" dir="rtl"></span> Teaching notes</h2>%s</section>' % "".join(out)


def main():
    spec_path = sys.argv[1]
    out_dir = None
    if "--out" in sys.argv:
        out_dir = sys.argv[sys.argv.index("--out") + 1]
    spec = json.load(open(spec_path, encoding="utf-8"))
    slug = spec["category"]["slug"]
    done = 0
    for card in spec["cards"]:
        t = card.get("teach")
        if not t:
            continue
        base = os.path.join(out_dir, "islamic", "duas", slug, str(card["n"])) if out_dir else os.path.join(ROOT, "islamic", "duas", slug, str(card["n"]))
        page = os.path.join(base, "index.html")
        if not os.path.exists(page):
            print("missing page:", page)
            continue
        s = open(page, encoding="utf-8").read()
        block = build_teach(t)
        new, n = re.subn(r'<section class="teach">.*?</section>', block, s, count=1, flags=re.S)
        if not n:
            # the card builder leaves the teaching section out; put it after the card, before the footer
            k = s.find("<footer")
            if k < 0:
                print("no place for the teaching section in", page)
                continue
            new = s[:k] + block + "\n" + s[k:]
        open(page, "w", encoding="utf-8").write(new)
        done += 1
    print("filled teaching sections:", done)


if __name__ == "__main__":
    main()
