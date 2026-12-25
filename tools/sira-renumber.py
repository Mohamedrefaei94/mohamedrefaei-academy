#!/usr/bin/env python3
"""Put the new Seerah numbering on the section page.

The section grew from 85 to 139 lessons, so every card carries the lesson's new
number and its link points at the new address. Until a lesson is published under its
new number the link falls back to the old address, which forwards on its own once the
new page exists (tools/sira-redirects.py); a lesson with neither keeps no link.

  python3 tools/sira-renumber.py            # report
  python3 tools/sira-renumber.py --write    # write
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
PAGE = os.path.join(SIRA, "index.html")
MAP = os.path.join(SIRA, "number-map.json")

SUB = ('<p class="sub">173 lessons in order, from before prophethood to his passing. '
       'Every lesson has a picture, one sentence, and a verse or hadith with its reference.</p>')


PUBLISHED = os.path.join(SIRA, "published.json")


def published_new():
    """Numbers already published under the NEW numbering (tools/publish-lesson.py adds them)."""
    if not os.path.exists(PUBLISHED):
        return set()
    return set(json.load(io.open(PUBLISHED, encoding="utf-8")).get("new", []))


def exists(n):
    return os.path.exists(os.path.join(SIRA, "lesson-%02d" % n, "index.html"))


def main(write):
    m = {int(k): int(v) for k, v in json.load(io.open(MAP, encoding="utf-8"))["old_to_new"].items()}
    html = io.open(PAGE, encoding="utf-8").read()
    html = re.sub(r'<p class="sub">.*?</p>', SUB, html, count=1, flags=re.S)

    done_new = published_new()
    linked = fallback = bare = 0
    for old in sorted(m):
        new = m[old]
        block = re.search(r'(<article class="card" id="l%d">)(.*?)(</article>)' % old, html, re.S)
        if not block:
            continue
        body = block.group(2)
        body = re.sub(r'<span class="num">[^<]*</span>', '<span class="num">%d</span>' % new, body, count=1)
        body = re.sub(r'\s*<a class="more"[^>]*>.*?</a>', '', body, flags=re.S)
        if new in done_new and exists(new):
            link = '<a class="more" href="lesson-%02d/">Full lesson →</a>' % new
            linked += 1
        elif exists(old):
            link = '<a class="more" href="lesson-%02d/">Full lesson →</a>' % old
            fallback += 1
        else:
            link = ''
            bare += 1
        if link:
            body = body.rstrip() + "\n  " + link + "\n "
        html = html[:block.start(2)] + body + html[block.end(2):]

    if write:
        io.open(PAGE, "w", encoding="utf-8").write(html)
    print("cards renumbered %s: new page %d | old page for now %d | no page yet %d"
          % ("written" if write else "to write", linked, fallback, bare))
    return 0


if __name__ == "__main__":
    sys.exit(main("--write" in sys.argv))
