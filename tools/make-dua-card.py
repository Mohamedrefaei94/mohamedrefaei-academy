#!/usr/bin/env python3
"""Build duas cards from one content spec, in the site's own card template.

    python3 tools/make-dua-card.py data/islamic/duas/prayer/01-salah-opening.json [--out DIR]

The spec carries a category (slug, titles, note) and its cards. Each card is
written twice: once as its own page islamic/duas/<slug>/<n>/index.html and once
as a block inside the category page islamic/duas/<slug>/index.html — the same
two shapes every existing duas category has. The template is
tools/duas-card-template.html, taken from a live card, so nothing about the
design is redrawn here; only the text fields are replaced.

Nothing is published by this script. With --out it writes into that directory
instead of the site tree, which is how a batch is staged and reviewed before the
cards' images exist.
"""
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEMPLATE = os.path.join(ROOT, "tools", "duas-card-template.html")


def esc(v):
    return html.escape(v or "", quote=True)


def one(pattern, repl, s, what):
    new, n = re.subn(pattern, repl, s, count=1, flags=re.S)
    if n != 1:
        raise SystemExit("template marker not found: %s" % what)
    return new


def card_page(tpl, cat, card):
    s = tpl
    slug, n = cat["slug"], card["n"]
    s = one(r'<a class="back" href="\.\./">[^<]*</a>',
            '<a class="back" href="../">← %s</a>' % esc(cat["title_en"]), s, "back")
    s = one(r'<span class="num">\d+</span>', '<span class="num">%d</span>' % n, s, "num")
    s = one(r'(<div class="chead"><span class="num">\d+</span><h3>)[^<]*(</h3>)',
            r'\g<1>' + esc(card["action"]) + r'\g<2>', s, "action")
    s = one(r'<p class="tit-ar"[^>]*>[^<]*</p>',
            '<p class="tit-ar" lang="ar" dir="rtl">%s</p>' % esc(card["tit_ar"]), s, "tit-ar")
    s = one(r'<p class="dua-ar"[^>]*>[^<]*</p>',
            '<p class="dua-ar" lang="ar" dir="rtl">%s</p>' % esc(card["dua_ar"]), s, "dua-ar")
    s = one(r'<p class="dua-tl"[^>]*>[^<]*</p>',
            '<p class="dua-tl" dir="ltr">%s</p>' % esc(card["tl"]), s, "dua-tl")
    s = one(r'<p class="dua-en">[^<]*</p>',
            '<p class="dua-en">%s</p>' % esc(card["en"]), s, "dua-en")
    s = one(r'<p class="src">[^<]*</p>',
            '<p class="src">%s</p>' % esc(card["src"]), s, "src")
    s = one(r'<p class="benefit-ar"[^>]*>[^<]*</p>',
            '<p class="benefit-ar" lang="ar" dir="rtl">%s</p>' % esc(card["benefit_ar"]), s, "benefit-ar")
    s = one(r'<p class="benefit-en">[^<]*</p>',
            '<p class="benefit-en">%s</p>' % esc(card["benefit_en"]), s, "benefit-en")
    s = one(r'<img src="\.\./\.\./images/[^"]*"',
            '<img src="../../images/%s"' % esc(card["img"]), s, "img")
    s = one(r'data-url="[^"]*"', 'data-url="/islamic/duas/%s/%d/"' % (slug, n), s, "data-url")
    s = one(r'data-img="[^"]*"', 'data-img="/islamic/duas/share/%s"' % esc(card["img"]), s, "data-img")
    items = "".join('<li><p class="fw-ar" lang="ar" dir="rtl">%s</p><p class="fw-en">%s</p></li>'
                    % (esc(a), esc(b)) for a, b in card.get("fawaid", []))
    s = re.sub(r'<ol>.*?</ol>', lambda m: '<ol>%s</ol>' % items, s, count=1, flags=re.S)
    return s


def card_block(cat, card):
    slug, n = cat["slug"], card["n"]
    fw = "".join('<li><p class="fw-ar" lang="ar" dir="rtl">%s</p><p class="fw-en">%s</p></li>'
                 % (esc(a), esc(b)) for a, b in card.get("fawaid", []))
    return """<article class="card" id="c{n}">
<a class="img" href="{n}/"><img src="../images/{img}" alt="" loading="lazy"></a>
<div class="cbody">
<div class="chead"><span class="num">{n}</span><h3><a href="{n}/">{action}</a></h3></div>
<p class="tit-ar" lang="ar" dir="rtl">{tit_ar}</p>
<p class="dua-ar" lang="ar" dir="rtl">{dua_ar}</p>
<p class="dua-tl" dir="ltr">{tl}</p>
<p class="dua-en">{en}</p>
<p class="src">{src}</p>
<div class="benefit"><div><p class="benefit-ar" lang="ar" dir="rtl">{bar}</p><p class="benefit-en">{ben}</p></div></div>
<p><a class="back" href="{n}/">Open the card →</a></p>
</div>
</article>""".format(n=n, img=esc(card["img"]), action=esc(card["action"]), tit_ar=esc(card["tit_ar"]),
                     dua_ar=esc(card["dua_ar"]), tl=esc(card["tl"]), en=esc(card["en"]),
                     src=esc(card["src"]), bar=esc(card["benefit_ar"]), ben=esc(card["benefit_en"]))


def category_page(tpl, cat, cards):
    """Same shell as a card page, with the cards listed in place of the article."""
    s = tpl
    s = one(r'<a class="back" href="\.\./">[^<]*</a>',
            '<a class="back" href="../">← Duas and Adhkar</a>', s, "cat back")
    head = ('<div class="wrap">\n<a class="back" href="../">← Duas and Adhkar</a>\n'
            '<h1>%s</h1>\n<p class="sub-ar" lang="ar" dir="rtl">%s</p>\n'
            '<p class="note">%s</p>\n<div class="cards">\n'
            % (esc(cat["title_en"]), esc(cat["title_ar"]), esc(cat["note"])))
    body = "\n".join(card_block(cat, c) for c in cards)
    tail = '\n</div>\n</div>\n'
    start = s.find('<div class="wrap">')
    end = s.find('<footer')
    if start < 0 or end < 0:
        raise SystemExit("template has no wrap/footer")
    return s[:start] + head + body + tail + s[end:]


def main():
    out_root = None
    args, skip = [], False
    for i, a in enumerate(sys.argv[1:]):
        if skip:
            skip = False
            continue
        if a == "--out":
            out_root = sys.argv[i + 2]
            skip = True
            continue
        if a.startswith("--"):
            continue
        args.append(a)
    if not args:
        sys.exit(__doc__)
    tpl = open(TEMPLATE, encoding="utf-8").read()
    for spec_path in args:
        spec = json.load(open(spec_path, encoding="utf-8"))
        cat, cards = spec["category"], spec["cards"]
        base = os.path.join(out_root, "islamic", "duas", cat["slug"]) if out_root else \
            os.path.join(ROOT, "islamic", "duas", cat["slug"])
        os.makedirs(base, exist_ok=True)
        for c in cards:
            d = os.path.join(base, str(c["n"]))
            os.makedirs(d, exist_ok=True)
            page = card_page(tpl, cat, c)
            page = re.sub(r"<title>[^<]*</title>",
                          "<title>%s — %s</title>" % (esc(c["action"]), esc(cat["title_en"])),
                          page, count=1)
            open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(page)
        cpage = category_page(tpl, cat, cards)
        cpage = re.sub(r"<title>[^<]*</title>",
                       "<title>%s — Duas and Adhkar</title>" % esc(cat["title_en"]), cpage, count=1)
        open(os.path.join(base, "index.html"), "w", encoding="utf-8").write(cpage)
        print("%s: %d cards -> %s" % (cat["slug"], len(cards), base))


if __name__ == "__main__":
    main()
