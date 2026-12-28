#!/usr/bin/env python3
"""Put the whole Seerah plan on the section page: every lesson, in order.

Input: islamic/sira/plan.json  (12 units, 340 lessons, each with n, title_ar,
title_en, published) and islamic/sira/number-map.json (old 85 -> new 340), so a
published lesson that still lives at its old address is linked where it really is.

A lesson with published=true gets a link; every other lesson is a closed card that
says «قريبًا» and cannot be tapped.

  python3 tools/sira-plan-page.py            # report only
  python3 tools/sira-plan-page.py --write    # rewrite the section page
"""
import glob
import hashlib
import html
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")

# one switch for the «published earlier» list under the grid: flip to False and the
# section page drops it, with every old page still on disk untouched
SHOW_OLD = True

# «قريبًا» cards: the plan's future titles are not the lessons the build is really
# making (they part company at lesson 93), so no title the build has not produced
# goes on the section page. Flip to True once the executed plan replaces plan.json.
SHOW_CLOSED = False
PAGE = os.path.join(SIRA, "index.html")
PLAN = os.path.join(SIRA, "plan.json")
MAP = os.path.join(SIRA, "number-map.json")
TITLES = os.path.join(SIRA, "titles-ar.json")
CARDT = os.path.join(SIRA, "card-titles.json")

AR2LAT = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")


def latin(t):
    """Every number on the site is a Latin number, even inside an Arabic title."""
    return (t or "").translate(AR2LAT)


CSS = """<style id="sira-plan-css">
.unit-head{font-size:23px;margin:34px 0 12px;color:#d6ad58;border-bottom:1px solid #e3ddcd;padding-bottom:6px}
.unit-head small{display:block;font-size:17px;color:#4a5a54;font-family:"Scheherazade New",serif}
.wrap{max-width:1160px}
.plan-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:start}
.plan-grid>.unit-head{grid-column:1/-1}
.plan-grid>.card{min-width:0;margin:0}
.card img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}
@media(max-width:1100px){.plan-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}}
@media(max-width:700px){.plan-grid{grid-template-columns:1fr;gap:14px}}
.card-closed{background:#fbfaf6}
.card-closed img{filter:saturate(.85) brightness(.97)}
.card-closed .cbody{position:relative}
.chead{align-items:flex-start}
.card h3{overflow-wrap:break-word;word-break:normal}
.line-ar .saw,.saw{white-space:nowrap;display:inline-block}
.unit-head small{display:block;line-height:1.7;margin:2px 0 0;overflow-wrap:anywhere}
.line-ar,.unit-head small{padding:0}
.unit-menu{background:#f4efec;border:1px solid #e3ddcd;border-radius:14px;padding:0;margin:14px 0 4px}
.unit-menu summary{cursor:pointer;list-style:none;padding:12px 16px;font:700 17px/1.3 Arial,sans-serif;color:#092b24;display:flex;align-items:center;gap:8px}
.unit-menu summary::-webkit-details-marker{display:none}
.unit-menu summary:after{content:"▾";margin-inline-start:auto;font-size:15px;color:#8a7b52}
.unit-menu[open] summary:after{content:"▴"}
.unit-menu summary .ar{font-family:"Scheherazade New",serif;font-size:19px;color:#4a5a54}
.unit-links{display:flex;flex-wrap:wrap;gap:8px;padding:0 14px 14px}
.unit-links a{display:inline-block;text-decoration:none;color:#092b24;background:#fff;border:1px solid #e3ddcd;border-radius:999px;padding:7px 13px;font:600 14px/1.3 Arial,sans-serif}
.unit-links a:hover{background:#092b24;color:#fff}
.card-closed h3{color:#3c4a45}
.line-ar{font-family:"Scheherazade New",serif;font-size:21px;line-height:1.85;margin:6px 0 10px;color:#2b3a35;direction:rtl;text-align:right}
.card-closed img{opacity:.92}
.badge-soon{display:inline-block}
.badge-live,.badge-soon{display:inline-block;border-radius:999px;padding:3px 12px;font:700 13px/1.7 Arial,sans-serif}
.badge-live{background:#092b24;color:#fff}
.badge-soon{background:#eef3ee;color:#4a5a54;border:1px solid #d9e3da}
.old-head{margin:54px 0 6px;border-bottom:1px solid #e3ddcd;padding-bottom:8px}
.old-head .ar-lbl{display:block;font-family:"Scheherazade New",serif;font-size:25px;color:#092b24}
.old-head .en-lbl{display:block;font:700 15px/1.5 Arial,sans-serif;color:#8a7b52;margin-top:3px;letter-spacing:.3px}
.old-note{color:#4a5a54;font-size:14px;line-height:1.6;margin:8px 0 16px}
.old-note .ar{display:block;font-family:"Scheherazade New",serif;font-size:19px;color:#2b3a35;margin-bottom:4px}
.soon-note{margin:22px 0 6px;padding:14px 16px;background:#f4efec;border:1px dashed #d6ad58;border-radius:14px;color:#2b3a35;font:15px/1.6 Arial,sans-serif;text-align:center}
.soon-note .ar{display:block;font-family:"Scheherazade New",serif;font-size:21px;line-height:1.7;color:#092b24;margin-bottom:4px}
</style>"""


def published_new():
    f = os.path.join(SIRA, "published.json")
    if not os.path.exists(f):
        return set()
    return set(json.load(io.open(f, encoding="utf-8")).get("new", []))


def lesson_url(n, old_to_new, done_new):
    """Where lesson n really is today.

    A lesson republished under its new number lives at that number. Until then it
    still sits at its old address, so the link goes there (that page forwards on its
    own once the new one is published). A page that merely happens to carry the new
    number is a different lesson and must never be used.
    """
    def there(k):
        return os.path.exists(os.path.join(SIRA, "lesson-%02d" % k, "index.html"))

    if n in done_new and there(n):
        return "lesson-%02d/" % n
    for old, new in old_to_new.items():
        if new == n and there(old):
            return "lesson-%02d/" % old
    return None


def unit_image(unit):
    f = "images/unit-%02d.jpg" % int(unit)
    return f if os.path.exists(os.path.join(SIRA, f)) else "images/soon.jpg"


def image_for(n, published, old_to_new, done_new, unit=None):
    """The card's own picture.

    A published card shows the cover of the page it actually opens, so picture and
    page agree. A closed card shows images/card-NN.jpg when it exists, and the unit
    picture until then.
    """
    # a published card opens its real page: show that page's own cover, which is on
    # the page's subject, until the new lesson replaces it
    if n in done_new and os.path.exists(os.path.join(SIRA, "lesson-%02d" % n, "index.html")):
        cover = "images/lesson-%02d.jpg" % n
        full = os.path.join(SIRA, cover)
        if os.path.exists(full):
            # a content hash in the URL, so a replaced picture is never served from cache
            h = hashlib.md5(io.open(full, "rb").read()).hexdigest()[:8]
            return "%s?v=%s" % (cover, h)
    own = "images/card-%02d.jpg" % n
    full = os.path.join(SIRA, own)
    if os.path.exists(full):
        # a content hash in the URL, so a replaced picture is never served from cache
        h = hashlib.md5(io.open(full, "rb").read()).hexdigest()[:8]
        return "%s?v=%s" % (own, h)
    def there(k):
        return os.path.exists(os.path.join(SIRA, "images", "lesson-%02d.jpg" % k))
    if not published:
        return unit_image(unit) if unit is not None else "images/soon.jpg"
    if n in done_new and there(n):
        return "images/lesson-%02d.jpg" % n
    for old, new in old_to_new.items():
        if new == n and there(old):
            return "images/lesson-%02d.jpg" % old
    return "images/soon.jpg"


SAW = "صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ"
SAW_ALT = "صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ"


def ar_title(it, titles, cardt=None):
    """The title of the page the card opens (card-titles.json) while the lesson still
    lives at its old address; otherwise the new plan's vocalized title."""
    c = (cardt or {}).get(str(int(it["n"])))
    if c and c.get("ar"):
        return latin(c["ar"].strip())
    t = (titles or {}).get(str(int(it["n"]))) or (it.get("title_ar") or "")
    return latin(t.strip())


def protect(escaped):
    """Keep «صلى الله عليه وسلم» on one line, glued to the word before it."""
    for form in (SAW, SAW_ALT):
        if form in escaped:
            escaped = escaped.replace(" " + form, "&nbsp;<span class=\"saw\">" + form + "</span>")
            escaped = escaped.replace(form, "<span class=\"saw\">" + form + "</span>")
    return escaped


def page_title(n):
    """The title of a lesson page that is live under its new number: Arabic first,
    then the English line, exactly as the page shows them."""
    page = os.path.join(SIRA, "lesson-%02d" % n, "index.html")
    if not os.path.exists(page):
        return None
    h = io.open(page, encoding="utf-8").read()
    m1 = re.search(r"<h1[^>]*>(.*?)</h1>", h, re.S)
    m2 = re.search(r'<p class="en-title"[^>]*>(.*?)</p>', h, re.S)
    ar = re.sub(r"^[\u0660-\u0669\d]+\s*[.\-]\s*", "",
                html.unescape(re.sub(r"<[^>]+>", "", m1.group(1)))).strip() if m1 else ""
    en = html.unescape(re.sub(r"<[^>]+>", "", m2.group(1))).strip() if m2 else ""
    return (ar, en) if ar else None


def card(it, old_to_new, done_new, unit=None, titles=None, cardt=None):
    n = int(it["n"])
    c = (cardt or {}).get(str(n)) or {}
    en = latin((c.get("en") or it.get("title_en") or "").strip()) or "Lesson %d" % n
    ar = ar_title(it, titles, cardt)
    if n in done_new:
        live_title = page_title(n)
        if live_title:
            ar, en = latin(live_title[0]), latin(live_title[1] or en)
    head = '<div class="chead"><span class="num">%d</span><h3>%s</h3></div>' % (n, html.escape(en))
    arline = '<p class="line-ar" lang="ar" dir="rtl">%s</p>' % protect(html.escape(ar)) if ar else ""
    img = '<img src="%s" alt="" loading="lazy">' % image_for(n, bool(it.get("published")), old_to_new, done_new, unit)
    if n in done_new and os.path.exists(os.path.join(SIRA, "lesson-%02d" % n, "index.html")):
        return ('<article class="card" id="l%d">\n %s\n <div class="cbody">\n  %s%s\n  '
                '<a class="more" href="lesson-%02d/">Full lesson →</a>\n </div>\n</article>'
                % (n, img, head, arline, n))
    return ('<article class="card card-closed" id="l%d">\n %s\n <div class="cbody">\n  %s%s\n  '
            '<span class="badge-soon">قريبًا · Soon</span>\n </div>\n</article>'
            % (n, img, head, arline))


def main(write):
    plan = json.load(io.open(PLAN, encoding="utf-8"))
    titles = {}
    if os.path.exists(TITLES):
        tdoc = json.load(io.open(TITLES, encoding="utf-8"))
        titles = tdoc.get("lessons") or {}
        unit_titles = tdoc.get("units") or {}
    else:
        unit_titles = {}
    cardt = {}
    if os.path.exists(CARDT):
        cardt = json.load(io.open(CARDT, encoding="utf-8"))
    old_to_new = {int(k): int(v) for k, v in
                  json.load(io.open(MAP, encoding="utf-8"))["old_to_new"].items()}

    done_new = published_new()
    rows = []
    for u in plan.get("units") or []:
        for it in u.get("lessons") or []:
            rows.append((int(it["n"]), u.get("unit"),
                         unit_titles.get(str(u.get("unit"))) or u.get("title_ar") or "", it,
                         u.get("title_en") or ""))
    rows.sort(key=lambda r: r[0])

    body, live, closed = [], 0, 0
    seen = set()
    first_id = {}
    groups = []          # [(unit, unit_ar, unit_en, [cards], first_n)] in lesson order
    for n, unit, unit_ar, it, unit_en in rows:
        c = card(it, old_to_new, done_new, unit, titles, cardt)
        is_live = 'class="more"' in c
        if is_live:
            live += 1
        else:
            closed += 1
            if not SHOW_CLOSED:
                continue
        if not groups or groups[-1][0] != unit:
            groups.append((unit, unit_ar, unit_en, [], n))
        groups[-1][3].append(c)
    for unit, unit_ar, unit_en, cards, first_n in groups:
        more = " (continued)" if unit in seen else ""
        seen.add(unit)
        first_id.setdefault(unit, "u%s%s" % (unit, "" if not more else "-" + str(first_n)))
        body.append('<h2 class="unit-head" id="u%s%s">Unit %s — %s%s%s</h2>'
                    % (unit, "" if not more else "-" + str(first_n), unit, html.escape(unit_en), more,
                       ("<small lang=\"ar\" dir=\"rtl\">%s</small>" % protect(html.escape(unit_ar))) if unit_ar else ""))
        body.extend(cards)

    total = len(rows)
    # the lessons published earlier keep their own list under the grid: same page,
    # same link, their own title and cover
    old_cards = []
    entries = []
    if not SHOW_OLD:
        entries = []
    # an old lesson that the new build has not reached yet still sits at its own address
    for d in sorted(glob.glob(os.path.join(SIRA, "lesson-*", "index.html"))):
        m = re.search(r"lesson-(\d+)$", os.path.dirname(d))
        if not m:
            continue
        k = int(m.group(1))
        if k in done_new:
            continue
        entries.append((k, d, "lesson-%02d/" % k, "images/lesson-%02d.jpg" % k))
    # an old lesson whose number the new build has taken lives on as old.html in that folder
    for d in sorted(glob.glob(os.path.join(SIRA, "lesson-*", "old.html"))):
        m = re.search(r"lesson-(\d+)$", os.path.dirname(d))
        if not m:
            continue
        k = int(m.group(1))
        entries.append((k, d, "lesson-%02d/old.html" % k, "images/old-lesson-%02d.jpg" % k))
    entries.sort(key=lambda e: e[0])
    for k, d, href, img in entries:
        s2 = io.open(d, encoding="utf-8").read()
        m1 = re.search(r"<h1[^>]*>(.*?)</h1>", s2, re.S)
        ar = re.sub(r"^[\u0660-\u0669\d]+\s*[.\-]\s*", "", html.unescape(re.sub(r"<[^>]+>", "", m1.group(1)))).strip() if m1 else ""
        m2 = re.search(r'<p class="en-title"[^>]*>(.*?)</p>', s2, re.S)
        en = html.unescape(re.sub(r"<[^>]+>", "", m2.group(1))).strip() if m2 else ""
        if not ar:
            continue
        if not os.path.exists(os.path.join(SIRA, img)):
            img = "images/soon.jpg"
        old_cards.append(
            '<article class="card"><img src="%s" alt="" loading="lazy">\n <div class="cbody">\n  '
            '<div class="chead"><span class="num">%d</span><h3>%s</h3></div>'
            '<p class="line-ar" lang="ar" dir="rtl">%s</p>\n  '
            '<a class="more" href="%s">Full lesson →</a>\n </div>\n</article>'
            % (img, k, html.escape(latin(en)), protect(html.escape(latin(ar))), href))
    old_block = ""
    if old_cards:
        old_block = ('\n<h2 class="unit-head old-head" id="old">'
                     '<span class="ar-lbl">دُرُوسُ السِّيرَةِ الْمَنْشُورَةُ سَابِقًا</span>'
                     '<span class="en-lbl">Seerah lessons published earlier</span></h2>'
                     '<p class="old-note"><span class="ar" lang="ar" dir="rtl">دُرُوسٌ مَنْشُورَةٌ عَلَى الْمَوْقِعِ بِعُنْوَانِهَا الْحَقِيقِيِّ، وَلَهَا لِينَكاتُهَا كَمَا هِيَ.</span>'
                     'These lessons are already live with their real titles; their links work as before.</p>'
                     '<div class="plan-grid">\n%s\n</div>' % "\n".join(old_cards))

    sub = ('<p class="sub">%d lessons published so far; %d earlier lessons '
           'are listed at the end of this page. Every lesson has a picture, one sentence, and a '
           'verse or hadith with its reference.</p>'
           % (live, len(old_cards)))
    soon_note = ('<p class="soon-note"><span class="ar" lang="ar" dir="rtl">باقي الدروس تنزل تباعًا إن شاء الله</span>'
                 'The rest of the lessons go up as they are ready.</p>')
    title = "The Prophet's Life for Children — %d lessons" % live

    page = io.open(PAGE, encoding="utf-8").read()
    page = re.sub(r"<title>.*?</title>", "<title>%s</title>" % title, page, count=1, flags=re.S)
    page = re.sub(r'<style id="sira-plan-css">.*?</style>', '', page, flags=re.S)
    page = page.replace("</head>", CSS + "</head>", 1)
    start = page.find('<p class="sub">')
    head_html = page[:start]
    # keep the wrapper div closed and the menu script loaded
    tail = ('\n</div>\n<script src="/assets/header-nav.js" defer></script>\n</body>\n</html>\n')
    chips = "".join(
        '<a href="#%s">%s. %s</a>' % (first_id.get(unit, "u%s" % unit), unit, html.escape(uen or ""))
        for unit, _uar, uen, _cards, _n in groups)
    menu = ('<details class="unit-menu"><summary>Units · الوحدات (%d) — tap to open</summary>'
            '<div class="unit-links">%s</div></details>' % (len(groups), chips))
    head_html = re.sub(r'<nav><a href="#u1">.*?</nav>|<details class="unit-menu">.*?</details>',
                       menu, head_html, count=1, flags=re.S)
    page = (head_html + sub + '\n<div class="plan-grid">\n' + "\n".join(body) + "\n</div>\n"
            + ("" if SHOW_CLOSED else soon_note + "\n") + old_block + "\n" + tail)

    if write:
        io.open(PAGE, "w", encoding="utf-8").write(page)
    print("%s: %d cards | published %d | closed %d" % ("written" if write else "to write", total, live, closed))
    return 0


if __name__ == "__main__":
    sys.exit(main("--write" in sys.argv))
