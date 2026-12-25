#!/usr/bin/env python3
"""Render the whole Seerah plan on the section page: every lesson, in order.

Input: islamic/sira/plan.json

  {
    "units": [
      { "unit": "Unit 1: Before Prophethood",
        "lessons": [ {"n": 1, "ar": "…", "en": "…"}, … ] },
      …
    ]
  }

A lesson is:
  published  when islamic/sira/lesson-<n>/index.html exists  -> card links to it
  queued     when its zip is waiting in /workspace/staged/sira -> card says so
  soon       otherwise                                       -> closed card, «قريبًا»

Closed cards are not links and cannot be tapped.

  python3 tools/sira-plan-page.py            # report only
  python3 tools/sira-plan-page.py --write    # rewrite the section page
"""
import html
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
PAGE = os.path.join(SIRA, "index.html")
PLAN = os.path.join(SIRA, "plan.json")
STAGED = "/workspace/staged/sira"


def published_new():
    """Numbers really published under the new numbering (publish-lesson.py keeps this list)."""
    f = os.path.join(SIRA, "published.json")
    if not os.path.exists(f):
        return set()
    return set(json.load(io.open(f, encoding="utf-8")).get("new", []))


PUBLISHED = set()


def published(n):
    return n in PUBLISHED and os.path.exists(os.path.join(SIRA, "lesson-%02d" % n, "index.html"))


def queued(n):
    return os.path.isdir(os.path.join(STAGED, "lesson-%02d" % n))


def card(item, unit_start):
    n = int(item["n"])
    ar = item.get("ar", "")
    en = item.get("en", "")
    head = ('<div class="chead"><span class="num">%d</span><h3>%s</h3></div>'
            % (n, html.escape(en or "Lesson %d" % n)))
    arline = '<p class="line-ar" lang="ar" dir="rtl">%s</p>' % html.escape(ar) if ar else ""
    if published(n):
        badge = '<span class="badge-live">Published</span>'
        link = '<a class="more" href="lesson-%02d/">Full lesson →</a>' % n
        return ('<article class="card" id="l%d">\n  <div class="cbody">\n    %s%s%s%s\n  </div>\n</article>'
                % (n, head, arline, badge, link))
    if queued(n):
        badge = '<span class="badge-queued">In the queue · في الطابور</span>'
    else:
        badge = '<span class="badge-soon">قريبًا · Soon</span>'
    return ('<article class="card card-closed" id="l%d">\n  <div class="cbody">\n    %s%s%s\n  </div>\n</article>'
            % (n, head, arline, badge))


CSS = """<style id="sira-plan-css">
.card-closed{background:#fbfaf6}
.card-closed h3{color:#4a5a54}
.line-ar{font-family:"Scheherazade New",serif;font-size:21px;line-height:1.8;margin:6px 0 10px;color:#2b3a35}
.badge-live,.badge-queued,.badge-soon{display:inline-block;border-radius:999px;padding:3px 11px;font:700 13px/1.6 Arial,sans-serif}
.badge-live{background:#092b24;color:#fff}
.badge-queued{background:#f4ecd8;color:#8a7b52}
.badge-soon{background:#eef3ee;color:#4a5a54}
</style>"""


def main(write):
    if not os.path.exists(PLAN):
        print("no plan yet: %s" % PLAN)
        return 1
    PUBLISHED.update(published_new())
    plan = json.load(io.open(PLAN, encoding="utf-8"))
    units = plan.get("units") or []
    total = sum(len(u.get("lessons") or []) for u in units)
    body = []
    pub = closed = 0
    for u in units:
        body.append('<section class="unit"><h2>%s</h2>' % html.escape(u.get("unit", "")))
        for it in u.get("lessons") or []:
            body.append(card(it, 0))
            if published(int(it["n"])):
                pub += 1
            else:
                closed += 1
        body.append("</section>")

    html_out = io.open(PAGE, encoding="utf-8").read()
    html_out = re.sub(r'<style id="sira-plan-css">.*?</style>', '', html_out, flags=re.S)
    html_out = html_out.replace("</head>", CSS + "</head>", 1)
    start = html_out.find('<p class="sub">')
    end = html_out.rfind("</body>")
    sub = re.search(r'<p class="sub">.*?</p>', html_out, re.S).group(0)
    head = html_out[:start]
    tail = html_out[end:]
    html_out = head + sub + "\n" + "\n".join(body) + "\n" + tail

    if write:
        io.open(PAGE, "w", encoding="utf-8").write(html_out)
    print("%s: %d lessons in %d units | published %d | closed %d"
          % ("written" if write else "to write", total, len(units), pub, closed))
    return 0


if __name__ == "__main__":
    sys.exit(main("--write" in sys.argv))
