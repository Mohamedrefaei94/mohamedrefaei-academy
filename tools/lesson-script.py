#!/usr/bin/env python3
"""Write a new lesson's English reading script from its own page.

  python3 tools/lesson-script.py 7 8 9

Takes the English the page shows, in page order — the title, the lead sentence, the
vocabulary meanings, the lesson paragraphs, the parent's card and its questions —
word for word, and leaves out navigation, the audio player, the references, the
contact block and the "Lesson N · Unit N" line. Writes /downloads/sira-NN-script.txt.
"""
import html, io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
DROP = [r'<script.*?</script>', r'<style.*?</style>', r'<header.*?</header>',
        r'<footer.*?</footer>', r'<section class="audiosec".*?</section>',
        r'<ul class="refs">.*?</ul>', r'<section class="contact".*?</section>',
        r'<div class="pcshareline".*?</div>']


def clean(t):
    t = re.sub(r"<[^>]+>", " ", t)
    t = html.unescape(t).replace("LEADMARK", " ").replace("LEADEND", " ")
    return " ".join(t.split())


def script_for(n):
    p = os.path.join(SIRA, "lesson-%02d" % n, "index.html")
    if not os.path.exists(p):
        return None
    s = io.open(p, encoding="utf-8").read()
    s = s[s.find("<body"):]
    for pat in DROP:
        s = re.sub(pat, " ", s, flags=re.S)
    lines = []
    for m in re.finditer(r'<p class="en-title"[^>]*>(.*?)</p>|<p class="(?:en-p|en)"[^>]*>(.*?)</p>', s, re.S):
        txt = clean(m.group(1) or m.group(2) or "")
        if not txt or re.search(r"Lesson \d+\s*·", txt) or not re.search(r"[A-Za-z]{3}", txt):
            continue
        if lines and lines[-1] == txt:
            continue
        lines.append(txt)
    return "\n\n".join(lines)


if __name__ == "__main__":
    for a in sys.argv[1:]:
        n = int(a)
        t = script_for(n)
        if not t:
            print("lesson %d: no page" % n); continue
        out = "/downloads/sira-%02d-script.txt" % n
        io.open(out, "w", encoding="utf-8").write(t + "\n")
        print("wrote %s (%d words)" % (out, len(t.split())))
