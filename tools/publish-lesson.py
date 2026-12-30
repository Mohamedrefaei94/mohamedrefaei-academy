#!/usr/bin/env python3
"""Publish one «ما لا يسع الطفل المسلم جهله» reader package as a site lesson.

    python3 tools/publish-lesson.py 7 /path/to/reader-package

It copies the pages and the recordings into islamic/muslim-child/lesson-07,
builds the reader page inside the site shell, and rebuilds the lesson PDF.
The lesson's titles come from data/islamic/muslim-child/lessons.json, so add
them there first; the next-lesson card on the previous lesson then picks them up.
"""
import json, os, subprocess, sys, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TITLES = os.path.join(ROOT, "data", "islamic", "muslim-child", "lessons.json")


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    n = int(sys.argv[1])
    pkg = os.path.abspath(sys.argv[2])
    titles = json.load(open(TITLES, encoding="utf-8"))
    t = titles.get(str(n))
    if not t:
        sys.exit("add lesson %d to %s first (titleEn / titleAr)" % (n, TITLES))
    dest = os.path.join(ROOT, "islamic", "muslim-child", "lesson-%02d" % n)
    os.makedirs(os.path.join(dest, "pages"), exist_ok=True)
    os.makedirs(os.path.join(dest, "audio"), exist_ok=True)

    pages = sorted(glob.glob(os.path.join(pkg, "pages", "*.jpg")))
    clips = sorted(glob.glob(os.path.join(pkg, "audio", "*.mp3")))
    if not pages:
        sys.exit("no pages in %s" % pkg)
    for f in pages:
        open(os.path.join(dest, "pages", os.path.basename(f)), "wb").write(open(f, "rb").read())
    for f in clips:
        open(os.path.join(dest, "audio", os.path.basename(f)), "wb").write(open(f, "rb").read())
    amp = os.path.join(pkg, "audio-map.json")
    if os.path.isfile(amp):
        open(os.path.join(dest, "audio-map.json"), "wb").write(open(amp, "rb").read())

    title_ar = t.get("titleAr", "")
    if not title_ar.startswith("%d." % n):
        title_ar = "%d. %s" % (n, title_ar)
    subprocess.check_call([sys.executable, os.path.join(ROOT, "tools", "make-lesson-reader.py"), dest,
                           "--title-ar", title_ar, "--title-en", t.get("titleEn", ""),
                           "--crumb", "What a Muslim Child Must Know|/islamic/muslim-child/",
                           "--lesson", str(n),
                           "--source", os.path.join(pkg, "index.html"),
                           "--out", os.path.join(dest, "index.html")])

    from PIL import Image
    imgs = [Image.open(f).convert("RGB") for f in sorted(glob.glob(os.path.join(dest, "pages", "p*.jpg")))]
    imgs[0].save(os.path.join(dest, "lesson-%02d.pdf" % n), save_all=True, append_images=imgs[1:], resolution=150.0)
    print("lesson %02d: %d pages, %d clips, PDF %.1f MB" %
          (n, len(imgs), len(clips), os.path.getsize(os.path.join(dest, "lesson-%02d.pdf" % n)) / 1e6))


if __name__ == "__main__":
    main()
