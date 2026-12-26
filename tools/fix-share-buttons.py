#!/usr/bin/env python3
"""Point each lesson page's parent-card share/copy buttons at the parent card itself.

  python3 tools/fix-share-buttons.py 1 19 27

Share button -> shares parent-card-v4.jpg (the same file /card-parent/ uses).
Copy button  -> copies /islamic/sira/lesson-NN/card-parent/.
"""
import io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
OLD_SHARE = '<button class="pcshare" type="button" data-share data-share-card="card.jpg">'
OLD_COPY = '<button class="pcshare pcshare-copy" type="button" data-share="copy">'


def fix(n):
    nn = "%02d" % n
    p = os.path.join(SIRA, "lesson-%s" % nn, "index.html")
    if not os.path.exists(p):
        return "no page"
    s = io.open(p, encoding="utf-8").read()
    share_url = "/islamic/sira/lesson-%s/card-parent/" % nn
    new_share = ('<button class="pcshare" type="button" data-share '
                 'data-share-card="parent-card-v4.jpg" data-share-url="%s">' % share_url)
    new_copy = ('<button class="pcshare pcshare-copy" type="button" data-share="copy" '
                'data-share-url="%s">' % share_url)
    before = s
    s = s.replace(OLD_SHARE, new_share)
    s = s.replace(OLD_COPY, new_copy)
    # a second pass for pages that already got a data-share-url but still point at card.jpg
    s = re.sub(r'(data-share-card=")card\.jpg(")', r'\1parent-card-v4.jpg\2', s)
    if s == before:
        return "unchanged"
    io.open(p, "w", encoding="utf-8").write(s)
    return "fixed"


def main():
    nums = [int(x) for x in sys.argv[1:]]
    if not nums:
        nums = sorted(int(d.split("-")[1]) for d in os.listdir(SIRA)
                      if d.startswith("lesson-") and d.split("-")[1].isdigit())
    counts = {}
    for n in nums:
        r = fix(n)
        counts[r] = counts.get(r, 0) + 1
    print(counts)


if __name__ == "__main__":
    main()
