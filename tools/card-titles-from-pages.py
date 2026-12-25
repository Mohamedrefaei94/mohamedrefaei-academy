#!/usr/bin/env python3
"""Card titles that tell the truth: for a published lesson the card shows the title of
the page it actually opens, not the title of the new plan's lesson at that number.

Writes islamic/sira/card-titles.json  {"n": {"ar": ..., "en": ..., "page": "lesson-04"}}

  python3 tools/card-titles-from-pages.py            # report
  python3 tools/card-titles-from-pages.py --write    # rewrite card-titles.json
"""
import html
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
OUT = os.path.join(SIRA, "card-titles.json")
NUM = re.compile(r"^[\u0660-\u0669\d]+\s*[.\-]\s*")


def text_of(fragment):
    return html.unescape(re.sub(r"<[^>]+>", "", fragment)).strip()


def page_titles(d):
    p = os.path.join(SIRA, d, "index.html")
    s = io.open(p, encoding="utf-8").read()
    m = re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S)
    ar = NUM.sub("", text_of(m.group(1))) if m else ""
    m = re.search(r'<p class="en-title"[^>]*>(.*?)</p>', s, re.S)
    en = text_of(m.group(1)) if m else ""
    if not en:
        m = re.search(r"<title>(.*?)</title>", s, re.S)
        en = text_of(m.group(1)).split("|")[0].strip() if m else ""
    return ar, en


def main():
    write = "--write" in sys.argv
    plan = json.load(io.open(os.path.join(SIRA, "plan.json"), encoding="utf-8"))
    omap = json.load(io.open(os.path.join(SIRA, "number-map.json"), encoding="utf-8"))["old_to_new"]
    old_to_new = {int(k): int(v) for k, v in omap.items()}
    done_new = set(json.load(io.open(os.path.join(SIRA, "published.json"), encoding="utf-8")).get("new", []))

    def there(k):
        return os.path.exists(os.path.join(SIRA, "lesson-%02d" % k, "index.html"))

    def page_for(n):
        if n in done_new and there(n):
            return "lesson-%02d" % n
        for old, new in old_to_new.items():
            if new == n and there(old):
                return "lesson-%02d" % old
        return None

    out, diff = {}, 0
    for u in plan["units"]:
        for l in u["lessons"]:
            if not l.get("published"):
                continue
            n = int(l["n"])
            page = page_for(n)
            if not page:
                continue
            ar, en = page_titles(page)
            if not ar:
                continue
            out[str(n)] = {"ar": ar, "en": en, "page": page}
            if ar != l.get("title_ar"):
                diff += 1
    if write:
        io.open(OUT, "w", encoding="utf-8").write(json.dumps(out, ensure_ascii=False, indent=1) + "\n")
    print("published cards with a page: %d | titles that differ from the plan: %d | %s"
          % (len(out), diff, "written" if write else "report only"))


if __name__ == "__main__":
    main()
