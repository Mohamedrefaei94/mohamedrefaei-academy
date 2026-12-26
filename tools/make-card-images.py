#!/usr/bin/env python3
"""Build a lesson's two cards as pictures of the page itself.

  python3 tools/make-card-images.py 19

card.jpg        = the lesson's title block (h1 + lesson line + English title + cover)
parent-card.jpg = the lesson title above the page's own #parent-card block
Both are captured from the page in a headless browser at 1080 CSS width, so every
font, colour, border and size is the site's own; nothing is redrawn.
"""
import os, subprocess, sys, tempfile
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
PAPER = (250, 248, 241)


def shot(page, sel, out, extra):
    cmd = ["python3", os.path.join(ROOT, "tools", "shot-block.py"), page, sel, out, "1080"] + extra
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL)


def main():
    n = int(sys.argv[1])
    nn = "%02d" % n
    page = os.path.join(SIRA, "lesson-%s" % nn, "index.html")
    if not os.path.exists(page):
        sys.exit("no page for lesson %d" % n)
    tmp = tempfile.mkdtemp()

    # lesson card: title block, squared to 1080x1080
    shot(page, ".wrap", os.path.join(SIRA, "lesson-%s" % nn, "card.jpg"),
         ["--square", "--to", "img.hero", "--hide", ".back"])

    # parent card: title block above the page's parent-card block
    t = os.path.join(tmp, "title.jpg")
    p = os.path.join(tmp, "parent.jpg")
    shot(page, ".wrap", t, ["--to", ".en-title", "--hide", ".back"])
    shot(page, "#parent-card", p, ["--hide", "button.pcshare"])

    ti, pi = Image.open(t).convert("RGB"), Image.open(p).convert("RGB")
    def fit(im, w=1080):
        return im.resize((w, max(1, int(im.height * w / im.width))), Image.LANCZOS)
    ti, pi = fit(ti), fit(pi)
    gap = 28
    h = ti.height + gap + pi.height + 2 * 24
    h = max(h, 1350)
    canvas = Image.new("RGB", (1080, h), PAPER)
    y = (h - (ti.height + gap + pi.height)) // 2
    canvas.paste(ti, (0, y))
    canvas.paste(pi, (0, y + ti.height + gap))
    out = os.path.join(SIRA, "lesson-%s" % nn, "parent-card.jpg")
    canvas.save(out, quality=88, optimize=True)
    print(out, canvas.size, os.path.getsize(out))


if __name__ == "__main__":
    main()
