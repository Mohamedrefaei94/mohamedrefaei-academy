#!/usr/bin/env python3
"""Give each lesson's cards their own share page, so a shared link previews that card.

  python3 tools/share-pages.py 1 19 27

WhatsApp (and every other previewer) reads og:image from the page it is given, so a
lesson page always previews the lesson cover. This writes, per lesson,

  islamic/sira/lesson-NN/card/         -> previews card.jpg        (1080x1080)
  islamic/sira/lesson-NN/card-parent/  -> previews parent-card.jpg (1080x1350)

each with its own og/twitter tags, an absolute https image URL, the image size, and
a small visible page that shows the card and links back to the lesson.
"""
import io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
BASE = "https://mohamedrefaei.com/islamic/sira"

KINDS = [
    ("card", "card.jpg", 1080, 1080, "Lesson card"),
    ("card-parent", "parent-card.jpg", 1080, 1350, "Parent card"),
]

PAGE = """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%(title)s</title>
<meta name="description" content="%(desc)s">
<link rel="canonical" href="%(url)s">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Mohamed Refaei Academy">
<meta property="og:locale" content="ar">
<meta property="og:title" content="%(title)s">
<meta property="og:description" content="%(desc)s">
<meta property="og:url" content="%(url)s">
<meta property="og:image" content="%(img)s">
<meta property="og:image:secure_url" content="%(img)s">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="%(w)d">
<meta property="og:image:height" content="%(h)d">
<meta property="og:image:alt" content="%(title)s">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="%(title)s">
<meta name="twitter:description" content="%(desc)s">
<meta name="twitter:image" content="%(img)s">
<style>body{margin:0;background:#faf8f1;color:#092b24;font-family:Arial,Helvetica,sans-serif;text-align:center;padding:24px}
img{max-width:100%%;height:auto;border-radius:14px;box-shadow:0 6px 24px rgba(9,43,36,.18)}
p{margin:18px auto;max-width:640px;line-height:1.7;font-size:17px}
a.btn{display:inline-block;margin-top:10px;background:#092b24;color:#d6ad58;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:bold}
.en{direction:ltr}</style>
</head><body>
<p><strong>%(heading)s</strong></p>
<img src="/islamic/sira/lesson-%(nn)s/%(file)s" alt="%(title)s" width="%(w)d" height="%(h)d">
<p class="en">%(desc)s</p>
<a class="btn" href="/islamic/sira/lesson-%(nn)s/">افتح الدرس · Open the lesson</a>
</body></html>
"""


def lesson_meta(nn):
    p = os.path.join(SIRA, "lesson-%s" % nn, "index.html")
    h = io.open(p, encoding="utf-8").read()
    title = re.search(r"<title>(.*?)</title>", h, re.S)
    title = re.sub(r"\s+", " ", title.group(1)).strip() if title else "Lesson %s" % nn
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", h, re.S)
    heading = re.sub(r"<[^>]+>", "", h1.group(1)).strip() if h1 else title
    return title, heading


def build(n):
    nn = "%02d" % n
    title, heading = lesson_meta(nn)
    made = []
    for slug, filename, w, h, label in KINDS:
        img_path = os.path.join(SIRA, "lesson-%s" % nn, filename)
        if not os.path.exists(img_path):
            continue
        url = "%s/lesson-%s/%s/" % (BASE, nn, slug)
        desc = "%s — %s. Seerah for children, with the lesson PDF and the English audio." % (heading, label)
        html = PAGE % dict(title=title, desc=desc, url=url,
                           img="%s/lesson-%s/%s" % (BASE, nn, filename),
                           w=w, h=h, nn=nn, file=filename, heading="%s · %s" % (heading, label))
        d = os.path.join(SIRA, "lesson-%s" % nn, slug)
        os.makedirs(d, exist_ok=True)
        io.open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(html)
        made.append(url)
    return made


def main():
    for arg in sys.argv[1:]:
        for url in build(int(arg)):
            print(url)


if __name__ == "__main__":
    main()
