#!/usr/bin/env python3
"""Keep the old lesson when the new build takes its number.

  python3 tools/retire-old-lesson.py 5

The 85-lesson edition sits at islamic/sira/lesson-NN/index.html. The new build
publishes its own lesson NN into that same file, so first the old page is copied to
lesson-NN/old.html with its own cover, audio and share card under old- names, and
the old list on the section page links there. Nothing is deleted. Does nothing when
the page at that number already is the new lesson.
"""
import io, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")


def meta_n(html):
    m = re.search(r'<meta name="sira-lesson" content="(\d+)"', html)
    return int(m.group(1)) if m else None


def retire(n):
    d = os.path.join(SIRA, "lesson-%02d" % n)
    page = os.path.join(d, "index.html")
    if not os.path.exists(page):
        return "no page at lesson-%02d" % n
    h = io.open(page, encoding="utf-8").read()
    if meta_n(h) == n:
        return "lesson-%02d already holds the new lesson" % n
    for kind, src_name, dst_name in (
            ("images", "lesson-%02d.jpg" % n, "old-lesson-%02d.jpg" % n),
            ("audio", "sira-%02d-en.mp3" % n, "old-sira-%02d-en.mp3" % n)):
        s = os.path.join(SIRA, kind, src_name)
        t = os.path.join(SIRA, kind, dst_name)
        if os.path.exists(s) and not os.path.exists(t):
            shutil.copyfile(s, t)
        h = h.replace("../%s/%s" % (kind, src_name), "../%s/%s" % (kind, dst_name))
    if os.path.exists(os.path.join(d, "card.png")) and not os.path.exists(os.path.join(d, "card-old.png")):
        shutil.copyfile(os.path.join(d, "card.png"), os.path.join(d, "card-old.png"))
    h = h.replace('data-share-card="card.png"', 'data-share-card="card-old.png"')
    io.open(os.path.join(d, "old.html"), "w", encoding="utf-8").write(h)
    return "old lesson %d kept at lesson-%02d/old.html" % (n, n)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(2)
    for a in sys.argv[1:]:
        print(retire(int(a)))
