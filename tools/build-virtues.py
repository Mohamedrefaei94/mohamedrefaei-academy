#!/usr/bin/env python3
"""Build one lesson of the Virtues section from its PDF.

    python3 tools/build-virtues.py 2 "/downloads/فضل الصدق - الدرس 2-xxxx.pdf"

Renders the pages at 150 dpi into islamic/virtues/lesson-NN/pages, replaces the
lesson PDF, and rebuilds the reader page inside the site shell. Titles come from
data/islamic/virtues/lessons.json. Safe to re-run when a lesson is re-issued.
"""
import glob, json, os, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TITLES = os.path.join(ROOT, "data", "islamic", "virtues", "lessons.json")


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    n = int(sys.argv[1]); pdf = sys.argv[2]
    titles = json.load(open(TITLES, encoding="utf-8"))
    meta = titles[str(n)]
    d = os.path.join(ROOT, "islamic", "virtues", "lesson-%02d" % n)
    pages_dir = os.path.join(d, "pages")
    os.makedirs(pages_dir, exist_ok=True)
    for f in glob.glob(os.path.join(pages_dir, "*.jpg")):
        os.remove(f)
    subprocess.check_call(["pdftoppm", "-jpeg", "-r", "150", "-jpegopt", "quality=88",
                           pdf, os.path.join(pages_dir, "p")])
    for f in sorted(glob.glob(os.path.join(pages_dir, "p*.jpg"))):
        base = os.path.basename(f)
        num = "".join(c for c in base if c.isdigit())
        want = os.path.join(pages_dir, "p%02d.jpg" % int(num))
        if f != want:
            os.replace(f, want)
    pdf_name = "lesson-%02d.pdf" % n
    shutil.copyfile(pdf, os.path.join(d, pdf_name))
    pages = sorted(glob.glob(os.path.join(pages_dir, "*.jpg")))
    pkg = tempfile.mkdtemp()
    open(os.path.join(pkg, "index.html"), "w", encoding="utf-8").write(
        '<html><body><script>const PAGES=%s, HITS={};</script></body></html>'
        % json.dumps(["pages/" + os.path.basename(p) for p in pages]))
    subprocess.check_call([sys.executable, os.path.join(ROOT, "tools", "make-lesson-reader.py"), d,
                           "--source", os.path.join(pkg, "index.html"),
                           "--title-ar", meta["ar"], "--title-en", meta["en"],
                           "--crumb", "Virtues|/islamic/virtues/", "--lesson", str(n),
                           "--alt-label", "Lesson %d," % n, "--pdf", pdf_name,
                           "--out", os.path.join(d, "index.html")])
    print("lesson %d: %d pages" % (n, len(pages)))


if __name__ == "__main__":
    main()
