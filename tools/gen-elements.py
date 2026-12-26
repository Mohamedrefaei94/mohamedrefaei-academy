#!/usr/bin/env python3
"""Rebuild a lesson page's "The Lesson" body from the lesson data.

Each element becomes a block with its heading, its arabic paragraphs and their
english lines. A paragraph whose source is known is a hidden link on its own
text (class="srcl"), so no source text shows inside the lesson.

usage: gen-elements.py PAGE DEEP_JSON
"""
import io
import json
import re
import sys


def para(ar, en, src):
    if src:
        url = src.split("||")[-1].strip()
        body = ('<p><a class="srcl" href="%s" target="_blank" rel="noopener">%s</a></p>'
                % (url, ar))
    else:
        body = "<p>%s</p>" % ar
    if en:
        body += '<p class="en-p" dir="ltr">%s</p>' % en
    return body


def main():
    page, deep_path = sys.argv[1], sys.argv[2]
    d = json.load(io.open(deep_path, encoding="utf-8"))
    els = d.get("elements") or []
    if not els:
        sys.exit("no elements in %s" % deep_path)
    s = io.open(page, encoding="utf-8").read()

    start = s.find('<div class="el">')
    if start < 0:
        sys.exit("no element blocks in %s" % page)
    end = len(s)
    for marker in ('<section class="endblock"', "<h2"):
        i = s.find(marker, start)
        if 0 <= i < end:
            end = i

    out = []
    for e in els:
        ps, pes = e.get("p") or [], e.get("pEn") or []
        srcs = e.get("pSrc") or []
        first = para(ps[0], pes[0] if pes else "", srcs[0] if srcs else "")
        blk = ('<div class="el"><div class="elhead pg"><div class="pair"><h3>%s</h3>'
               '<p class="en-h" dir="ltr">%s</p></div><div class="pair">%s</div></div>'
               % (e.get("t", ""), e.get("tEn", ""), first))
        for i in range(1, len(ps)):
            blk += ('<div class="pg"><div class="pair">%s</div></div>'
                    % para(ps[i], pes[i] if i < len(pes) else "",
                           srcs[i] if i < len(srcs) else ""))
        blk += "</div>"
        out.append(blk)
    s = s[:start] + "".join(out) + s[end:]
    io.open(page, "w", encoding="utf-8").write(s)
    print("elements:", len(els), "paragraphs:", sum(len(e.get("p") or []) for e in els))


if __name__ == "__main__":
    main()
