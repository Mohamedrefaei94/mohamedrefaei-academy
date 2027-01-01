#!/usr/bin/env python3
"""Publish one «ما لا يسع الطفل المسلم جهله» reader package as a site lesson.

    python3 tools/publish-lesson.py 7 /path/to/reader-package

It copies the pages and the recordings into islamic/muslim-child/lesson-07,
builds the reader page inside the site shell, and rebuilds the lesson PDF.
The lesson's titles come from data/islamic/muslim-child/lessons.json, so add
them there first; the next-lesson card on the previous lesson then picks them up.
"""
import glob, json, os, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TITLES = os.path.join(ROOT, "data", "islamic", "muslim-child", "lessons.json")


def add_pdf_links(pdf_path, links_file):
    """Stamp the book section's link map onto the rebuilt PDF.

    The map gives one entry per page: url plus x, y, w, h in the 1240x1754 page
    image, measured from the top-left. Each becomes a real PDF link annotation,
    so the download behaves like the book section's own PDF. Nothing visual changes.
    """
    import json
    from pypdf import PdfReader, PdfWriter
    from pypdf.annotations import Link

    m = json.load(open(links_file, encoding="utf-8"))
    raw = m.get("pages") or {}
    # the book section sends either {page: [links]} or [{page, links}]
    if isinstance(raw, list):
        pages = {str(e["page"]): e.get("links", []) for e in raw}
    else:
        pages = raw
    expect = sum(len(v) for v in pages.values())
    reader = PdfReader(pdf_path)
    # a book PDF that came from the book section may already carry its links;
    # stamping them twice would double every annotation
    before = 0
    for pg in reader.pages:
        for a in (pg.get("/Annots") or []):
            try:
                if a.get_object().get("/A", {}).get("/URI"):
                    before += 1
            except Exception:
                pass
    if before >= expect:
        print("PDF links: the source file already carries %d links, left as it is" % before)
        return before
    writer = PdfWriter()
    writer.append(reader)
    added = 0
    for key, items in pages.items():
        idx = int(key) - 1
        if idx < 0 or idx >= len(writer.pages):
            continue
        page = writer.pages[idx]
        pw = float(page.mediabox.width)
        ph = float(page.mediabox.height)
        sx = pw / 1240.0
        sy = ph / 1754.0
        for it in items:
            x, y, w, h = float(it["x"]), float(it["y"]), float(it["w"]), float(it["h"])
            rect = (x * sx, ph - (y + h) * sy, (x + w) * sx, ph - y * sy)
            writer.add_annotation(page_number=idx, annotation=Link(rect=rect, url=it["url"]))
            added += 1
    with open(pdf_path, "wb") as fh:
        writer.write(fh)

    check = PdfReader(pdf_path)
    found = 0
    for pg in check.pages:
        for a in (pg.get("/Annots") or []):
            try:
                if a.get_object().get("/A", {}).get("/URI"):
                    found += 1
            except Exception:
                pass
    if found != added or found != expect:
        raise SystemExit("PDF links: map has %d, wrote %d, found %d in %s"
                         % (expect, added, found, pdf_path))
    return found


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    n = int(sys.argv[1])
    pkg = os.path.abspath(sys.argv[2])
    practice = None
    if "--practice" in sys.argv:
        practice = os.path.abspath(sys.argv[sys.argv.index("--practice") + 1])
    else:
        cand = os.path.join(ROOT, "data", "islamic", "muslim-child", "practice", "lesson-%02d.json" % n)
        if os.path.isfile(cand):
            practice = cand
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
    pdf_path = os.path.join(dest, "lesson-%02d.pdf" % n)

    # 1) the download file: if the package carries the book's own PDF, serve that
    #    file as it is. Only fall back to rebuilding it from the page images when
    #    there is no source PDF, so nothing re-encodes the book's PDF.
    from PIL import Image
    src_pdf = next((f for f in (os.path.join(pkg, "source.pdf"),
                                os.path.join(pkg, "lesson-%02d.pdf" % n)) if os.path.isfile(f)), None)
    imgs = [Image.open(f).convert("RGB") for f in sorted(glob.glob(os.path.join(dest, "pages", "p*.jpg")))]
    if src_pdf:
        shutil.copyfile(src_pdf, pdf_path)
        print("PDF: served the package's own file %s" % os.path.basename(src_pdf))
    else:
        imgs[0].save(pdf_path, save_all=True, append_images=imgs[1:], resolution=150.0)
    cands = [os.path.join(pkg, "links", "lesson-%02d-links.json" % n),
             os.path.join(pkg, "links", "lesson-%02d.json" % n),
             os.path.join(pkg, "links.json"),
             os.path.join(ROOT, "data", "islamic", "muslim-child", "links", "lesson-%02d-links.json" % n),
             os.path.join(ROOT, "data", "islamic", "muslim-child", "links", "lesson-%02d.json" % n)]
    links_file = next((f for f in cands if os.path.isfile(f)), None)
    nlinks = add_pdf_links(pdf_path, links_file) if links_file else 0

    # 2) then the reader page
    subprocess.check_call([sys.executable, os.path.join(ROOT, "tools", "make-lesson-reader.py"), dest,
                           "--title-ar", title_ar, "--title-en", t.get("titleEn", ""),
                           "--crumb", "What a Muslim Child Must Know|/islamic/muslim-child/",
                           "--lesson", str(n),
                           "--alt-label", "Lesson %d," % n,
                           "--source", os.path.join(pkg, "index.html"),
                           "--out", os.path.join(dest, "index.html")])

    # 3) then the two practice pages and their cards, so a lesson never ships
    #    with a dead «Read and write» or «Games» link
    if practice:
        subprocess.check_call([sys.executable, os.path.join(ROOT, "tools", "make-lesson-practice.py"), practice])
    subprocess.check_call([sys.executable, os.path.join(ROOT, "tools", "add-practice-cards.py"), str(n)])

    print("lesson %02d: %d pages, %d clips, %d PDF links, PDF %.1f MB" %
          (n, len(imgs), len(clips), nlinks, os.path.getsize(pdf_path) / 1e6))


if __name__ == "__main__":
    main()
