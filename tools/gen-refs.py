#!/usr/bin/env python3
"""Rewrite a lesson page's sources from the lesson data.

Every mind question carries its source as "LABEL||URL", and the data lists the
lesson's sources once in `refs` / `refsEn`. On the page:

  * each hidden marker becomes a hidden link on its source (no source text is
    shown inside the lesson body),
  * the sources list names every source once, as a visible link.

usage: gen-refs.py PAGE DEEP_JSON
"""
import io
import json
import re
import sys


def main():
    page, deep_path = sys.argv[1], sys.argv[2]
    d = json.load(io.open(deep_path, encoding="utf-8"))
    srcs = [m.get("src") or "" for m in (d.get("mindq") or [])]
    if not srcs:
        sys.exit("no mindq src in %s" % deep_path)
    s = io.open(page, encoding="utf-8").read()

    # 1. the sources list, rebuilt from the data
    refs = d.get("refs") or []
    refs_en = d.get("refsEn") or []
    if refs:
        lis = []
        for i, r in enumerate(refs):
            label, _, url = r.partition("||")
            en = refs_en[i] if i < len(refs_en) else ""
            lis.append('<li><a class="rl" href="%s" target="_blank" rel="noopener">%s</a>'
                       '<p class="en-p" dir="ltr">%s</p></li>'
                       % (url.strip(), label.strip(), en.strip()))
        s = re.sub(r'<ul class="refs">.*?</ul>', '<ul class="refs">' + "".join(lis) + "</ul>",
                   s, count=1, flags=re.S)
        print("refs list:", len(refs))

    # 2. the hidden markers, one per mind question
    spans = list(re.finditer(r'<(?:span|a) class="mref"[^>]*>[^<]*</(?:span|a)>', s))
    if len(spans) != len(srcs):
        sys.exit("page has %d mref markers, data has %d sources" % (len(spans), len(srcs)))
    out, last = [], 0
    for m, src in zip(spans, srcs):
        label, _, url = src.partition("||")
        label = label.strip()
        if url:
            rep = '<a class="mref" href="%s" hidden>%s</a>' % (url.strip(), label)
        else:
            rep = '<span class="mref" hidden>%s</span>' % label
        out.append(s[last:m.start()])
        out.append(rep)
        last = m.end()
    out.append(s[last:])
    io.open(page, "w", encoding="utf-8").write("".join(out))
    for src in srcs:
        print("mref:", src.split("||")[0])


if __name__ == "__main__":
    main()
