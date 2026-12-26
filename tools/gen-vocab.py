#!/usr/bin/env python3
"""Regenerate a lesson page's vocabulary list from the lesson data.

The vocabulary is never patched by hand: every item comes from the lesson's
deep.json (vocab = [arabic term, arabic definition, english definition, term])
and the gold term comes from the data, not from the page.

usage: gen-vocab.py PAGE DEEP_JSON [TERMS_JSON]

  PAGE        lesson index.html to rewrite in place
  DEEP_JSON   lesson data file (the review team's lessonN-deep.json)
  TERMS_JSON  optional {"arabic term": "English or Latin term"} override, for
              data whose 4th field is only a transliteration. Terms are taken
              from the lesson PDF, never invented.

Prints one line per item and the final count.
"""
import io
import json
import re
import sys


def norm(s):
    return re.sub(r"\s+", " ", s or "").strip()


def main():
    page, deep_path = sys.argv[1], sys.argv[2]
    overrides = {}
    if len(sys.argv) > 3:
        overrides = json.load(io.open(sys.argv[3], encoding="utf-8"))
    d = json.load(io.open(deep_path, encoding="utf-8"))
    vocab = d.get("vocab") or []
    if not vocab:
        sys.exit("no vocab in %s" % deep_path)

    items = []
    for e in vocab:
        if not isinstance(e, list) or len(e) < 3:
            sys.exit("vocab entry is not [ar, ar-def, en-def, term]: %r" % (e,))
        ar_term, ar_def, en_def = norm(e[0]), norm(e[1]), norm(e[2])
        term = norm(e[3]) if len(e) > 3 else ""
        term = overrides.get(ar_term, term)
        if not term:
            sys.exit("no term for %r in %s and no override" % (ar_term, deep_path))
        items.append((ar_term, ar_def, en_def, term))

    lis = []
    for ar_term, ar_def, en_def, term in items:
        lis.append(
            '<li><b class="vterm">%s</b><span>%s: %s<p class="en-p" dir="ltr">%s</p></span></li>'
            % (term, ar_term, ar_def, en_def)
        )
    ul = '<ul class="vocab">' + "".join(lis) + "</ul>"

    s = io.open(page, encoding="utf-8").read()
    m = re.search(r'<ul class="vocab".*?</ul>', s, re.S)
    if not m:
        sys.exit("no <ul class=\"vocab\"> in %s" % page)
    s = s[: m.start()] + ul + s[m.end():]

    # .vterm must live at top level: an unclosed @media print block used to
    # swallow it, so screen pages lost the Latin term styling
    bad = "@media print{.vocab b{font-size:24px}\n.vterm{"
    if bad in s:
        s = s.replace(
            bad,
            "@media print{.vocab b{font-size:24px}}\n.vterm{",
            1,
        )
    if ".vterm{" not in s:
        s = s.replace(
            ".vocab{list-style:none;padding:0;margin:0}",
            ".vocab{list-style:none;padding:0;margin:0}\n"
            ".vterm{font-family:var(--font-en);font-size:21px;line-height:1.4;"
            "direction:ltr;text-align:right;letter-spacing:0}",
            1,
        )
    io.open(page, "w", encoding="utf-8").write(s)

    for ar_term, _, _, term in items:
        print(term, "|", ar_term)
    print("items:", len(items))


if __name__ == "__main__":
    main()
