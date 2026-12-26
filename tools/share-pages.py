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
import io, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
BASE = "https://mohamedrefaei.com/islamic/sira"

KINDS = [
    ("card", "lesson-card-v4.jpg", "card.jpg", 1080, 1080, "Lesson card"),
    ("card-parent", "parent-card-v4.jpg", "parent-card.jpg", 1080, 1350, "Parent card"),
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
<style>
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#faf8f1;color:#092b24;font-family:Arial,Helvetica,sans-serif}
body{padding:16px 14px 28px;text-align:center;overflow-x:hidden}
p.kind{margin:0 0 6px;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#0b6b52}
h1{font-size:17px;line-height:1.5;font-weight:bold;margin:0 auto 12px;max-width:560px}
.card{display:block;width:100%%;max-width:520px;height:auto;margin:0 auto;border-radius:12px;box-shadow:0 4px 18px rgba(9,43,36,.15)}
.row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:16px auto 0;max-width:520px}
button,.btn{font:inherit;font-size:14px;line-height:1.2;padding:9px 16px;border-radius:999px;border:1px solid #092b24;background:#092b24;color:#d6ad58;cursor:pointer;text-decoration:none}
.btn.ghost{background:transparent;color:#092b24}
@media(min-width:520px){h1{font-size:20px}}
</style>
</head><body>
<p class="kind">%(kind)s</p>
<h1>%(heading)s</h1>
<img class="card" src="%(img)s" alt="%(title)s" width="%(w)d" height="%(h)d">
<div class="row">
<button id="share">مشاركة · Share</button>
<button class="btn ghost" id="copy">نسخ اللينك · Copy link</button>
<a class="btn ghost" href="/islamic/sira/lesson-%(nn)s/">الدرس · Lesson</a>
</div>
<script>
var u=location.href;
document.getElementById('share').onclick=function(){
 if(navigator.share){navigator.share({title:document.title,url:u});}else{navigator.clipboard&&navigator.clipboard.writeText(u);}
};
document.getElementById('copy').onclick=function(){
 navigator.clipboard&&navigator.clipboard.writeText(u);
 this.textContent='اتنسخ · Copied';
};
</script>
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
    for slug, filename, src, w, h, label in KINDS:
        src_path = os.path.join(SIRA, "lesson-%s" % nn, src)
        if not os.path.exists(src_path):
            continue
        img_path = os.path.join(SIRA, "lesson-%s" % nn, filename)
        shutil.copyfile(src_path, img_path)
        from PIL import Image as _I
        with _I.open(img_path) as _im:
            w, h = _im.size
        url = "%s/lesson-%s/%s/" % (BASE, nn, slug)
        img_url = "%s/lesson-%s/%s?v=4" % (BASE, nn, filename)
        desc = "%s — %s. Seerah for children, with the lesson PDF and the English audio." % (heading, label)
        html = PAGE % dict(title=title, desc=desc, url=url,
                           img=img_url,
                           w=w, h=h, nn=nn, file=filename, heading=heading, kind=label)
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
