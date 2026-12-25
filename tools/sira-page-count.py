#!/usr/bin/env python3
"""Say the true size of the Seerah section on its own page.

The plan is 340 lessons and 44 of them are published. Until the new lessons are
published the cards keep the numbers they have always had (1-85), so the page never
claims one number in its heading and another in its cards.

  python3 tools/sira-page-count.py            # report
  python3 tools/sira-page-count.py --write    # write
"""
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
PAGE = os.path.join(SIRA, "index.html")

PLAN = 340
PUBLISHED = 44

TITLE = "The Prophet's Life for Children — %d lessons" % PLAN
SUB = ('<p class="sub">%d lessons in the plan, %d published so far — from before prophethood '
       'to his passing. Every lesson has a picture, one sentence, and a verse or hadith with '
       'its reference.</p>' % (PLAN, PUBLISHED))


def exists(n):
    return os.path.exists(os.path.join(SIRA, "lesson-%02d" % n, "index.html"))


def main(write):
    html = io.open(PAGE, encoding="utf-8").read()
    html = re.sub(r"<title>.*?</title>", "<title>%s</title>" % TITLE, html, count=1, flags=re.S)
    html = re.sub(r'<p class="sub">.*?</p>', SUB, html, count=1, flags=re.S)

    cards = re.findall(r'<article class="card" id="l(\d+)">', html)
    kept = 0
    for cid in cards:
        old = int(cid)
        block = re.search(r'(<article class="card" id="l%d">)(.*?)(</article>)' % old, html, re.S)
        body = block.group(2)
        body = re.sub(r'<span class="num">[^<]*</span>', '<span class="num">%d</span>' % old, body, count=1)
        body = re.sub(r'\s*<a class="more"[^>]*>.*?</a>', '', body, flags=re.S)
        if exists(old):
            body = body.rstrip() + '\n  <a class="more" href="lesson-%02d/">Full lesson →</a>\n ' % old
            kept += 1
        html = html[:block.start(2)] + body + html[block.end(2):]

    if write:
        io.open(PAGE, "w", encoding="utf-8").write(html)
    print("%s: title %r | cards %d | links %d"
          % ("written" if write else "to write", TITLE, len(cards), kept))
    return 0


if __name__ == "__main__":
    sys.exit(main("--write" in sys.argv))
