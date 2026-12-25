#!/usr/bin/env python3
"""Write the English reading script for the old-edition lessons.

  python3 tools/old-lesson-scripts.py 2 3 4 5 6

The sheikh's rule: the recording must say what the page says. So this takes the
English the page itself shows, in page order, word for word — the title, the lead
sentence, the vocabulary meanings, the lesson paragraphs, the parent's card — and
leaves out navigation, the audio player, the references, the contact block and the
"Lesson N · Unit N" label. Nothing is reworded and nothing is added.

Writes /downloads/old-<n>-script.txt.
"""
import html
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
DROP = [r'<script.*?</script>', r'<style.*?</style>', r'<header.*?</header>',
        r'<footer.*?</footer>', r'<section class="audiosec".*?</section>',
        r'<ul class="refs">.*?</ul>', r'<section class="contact".*?</section>',
        r'<div class="pcshareline".*?</div>', r'<section class="pcard".*?(?=<section|</body>)']


def page_for(n):
    old = os.path.join(SIRA, "lesson-%02d" % n, "old.html")
    if os.path.exists(old):
        return old
    cur = os.path.join(SIRA, "lesson-%02d" % n, "index.html")
    return cur if os.path.exists(cur) else None


def clean(t):
    t = re.sub(r"<[^>]+>", " ", t)
    t = html.unescape(t).replace("LEADMARK", " ").replace("LEADEND", " ")
    return " ".join(t.split())


def script_for(n):
    p = page_for(n)
    if not p:
        return None
    s = io.open(p, encoding="utf-8").read()
    s = s[s.find("<body"):]
    kept_pcard = re.search(r'<section class="pcard".*?(?=<section class="mind"|</body>)', s, re.S)
    body = s
    for pat in DROP[:7]:
        body = re.sub(pat, " ", body, flags=re.S)
    lines = []
    # the title, then every English line the page shows, in order
    for m in re.finditer(r'<p class="en-title"[^>]*>(.*?)</p>|<p class="(?:en-p|en)"[^>]*>(.*?)</p>', body, re.S):
        txt = clean(m.group(1) or m.group(2) or "")
        # the "Lesson 5 · Unit 1" line and anything with no English in it is page furniture
        if not txt or re.search(r"Lesson \d+\s*·", txt) or not re.search(r"[A-Za-z]{3}", txt):
            continue
        if lines and lines[-1] == txt:
            continue
        lines.append(txt)
    # the parent's card sits after the lesson text and is part of what the page says
    if kept_pcard:
        for m in re.finditer(r'<p class="en"[^>]*>(.*?)</p>', kept_pcard.group(0), re.S):
            txt = clean(m.group(1))
            if txt and (not lines or lines[-1] != txt):
                lines.append(txt)
    return "\n\n".join(lines)


if __name__ == "__main__":
    nums = [int(a) for a in sys.argv[1:]]
    if not nums:
        print(__doc__); sys.exit(2)
    for n in nums:
        t = script_for(n)
        if not t:
            print("lesson %d: no page" % n); continue
        out = "/downloads/old-%d-script.txt" % n
        io.open(out, "w", encoding="utf-8").write(t + "\n")
        print("wrote %s (%d words)" % (out, len(t.split())))
