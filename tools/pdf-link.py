#!/usr/bin/env python3
"""Put a quiet "download the lesson PDF" button on each lesson page.

  python3 tools/pdf-link.py 27 52
  python3 tools/pdf-link.py --all

The button sits under the audio player and points at the lesson's own PDF
(lesson-NN.pdf). It is only added when that file exists, and never twice.
"""
import glob
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")

CSS = """<style id="pdflink-css">
.pdfline{margin:14px 0 0;text-align:center}
.pdfline a{display:inline-block;max-width:100%;box-sizing:border-box;text-decoration:none;
 border:1.5px solid #092b24;color:#092b24;background:#fff;border-radius:12px;
 padding:10px 18px;font-family:Arial,sans-serif;font-size:15px;line-height:1.35}
.pdfline a:hover{background:#092b24;color:#faf8f1}
.pdfline .ar{display:block;font-family:"Scheherazade New",serif;font-size:19px;line-height:1.5}
.pdfline .en{display:block;font-size:13px;letter-spacing:.3px;opacity:.85}
</style>"""


def block(n):
    return ('<p class="pdfline"><a href="lesson-%02d.pdf" download>'
            '<span class="ar">حمّل الدرس PDF</span>'
            '<span class="en">Download the lesson PDF</span></a></p>' % n)


def put(n):
    page = os.path.join(SIRA, "lesson-%02d" % n, "index.html")
    pdf = os.path.join(SIRA, "lesson-%02d" % n, "lesson-%02d.pdf" % n)
    if not os.path.exists(page):
        return "lesson %d: no page" % n
    if not os.path.exists(pdf):
        return "lesson %d: no pdf" % n
    s = io.open(page, encoding="utf-8").read()
    if 'class="pdfline"' in s:
        return "lesson %d: already there" % n
    if 'id="pdflink-css"' not in s:
        s = s.replace("</head>", CSS + "</head>", 1)
    # right after the audio section when there is one, else after the hero
    m = re.search(r'<section class="audiosec".*?</section>\s*', s, re.S)
    if m:
        s = s[:m.end()] + block(n) + "\n" + s[m.end():]
    else:
        m = re.search(r'<img class="hero"[^>]*>\s*', s)
        if not m:
            return "lesson %d: no anchor" % n
        s = s[:m.end()] + block(n) + "\n" + s[m.end():]
    io.open(page, "w", encoding="utf-8").write(s)
    return "lesson %d: pdf link added" % n


if __name__ == "__main__":
    args = sys.argv[1:]
    if not args:
        print(__doc__); sys.exit(2)
    if args[0] == "--all":
        nums = sorted(int(os.path.basename(d)[7:]) for d in glob.glob(os.path.join(SIRA, "lesson-*"))
                      if os.path.isdir(d) and os.path.exists(os.path.join(d, "index.html")))
    else:
        nums = [int(a) for a in args]
    for n in nums:
        print(put(n))
