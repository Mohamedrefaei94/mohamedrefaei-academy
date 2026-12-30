#!/usr/bin/env python3
"""Turn a lesson PDF into the page images the reader expects.

    python3 tools/lesson-pdf-to-pages.py lesson-01.pdf assets/islamic/muslim-child/lesson-01/

Writes p01.jpg, p02.jpg ... at 150 dpi, which is exactly 1240x1754 for A4, the
size the reader and the audio map's page fractions are measured against. Refuses
to overwrite existing pages unless --force is given, and prints the size of every
page it wrote so a wrong page size is caught before anything is wired.
"""
import argparse, os, subprocess, sys


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pdf")
    ap.add_argument("out_dir")
    ap.add_argument("--dpi", type=int, default=150)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--size", default="1240x1754",
                    help="resize every page to this size (the size the audio map is measured on)")
    args = ap.parse_args()

    if not os.path.isfile(args.pdf):
        sys.exit("no such PDF: %s" % args.pdf)
    os.makedirs(args.out_dir, exist_ok=True)
    existing = sorted(f for f in os.listdir(args.out_dir) if f.startswith("p") and f.endswith(".jpg"))
    if existing and not args.force:
        sys.exit("%s already has %d page images; pass --force to replace them" % (args.out_dir, len(existing)))

    info = subprocess.run(["pdfinfo", args.pdf], capture_output=True, text=True).stdout
    pages = 0
    for line in info.splitlines():
        if line.startswith("Pages:"):
            pages = int(line.split()[1])
    if not pages:
        sys.exit("could not read the page count of %s" % args.pdf)

    tmp = os.path.join(args.out_dir, "_tmp")
    os.makedirs(tmp, exist_ok=True)
    subprocess.run(["pdftoppm", "-jpeg", "-r", str(args.dpi), "-jpegopt", "quality=88",
                    args.pdf, os.path.join(tmp, "pg")], check=True)
    made = sorted(os.listdir(tmp))
    if len(made) != pages:
        sys.exit("pdftoppm wrote %d files for %d pages" % (len(made), pages))

    from PIL import Image
    want = tuple(int(v) for v in args.size.split("x")) if args.size else None
    sizes = set()
    for i, name in enumerate(made, 1):
        src = os.path.join(tmp, name)
        dst = os.path.join(args.out_dir, "p%02d.jpg" % i)
        os.replace(src, dst)
        with Image.open(dst) as im:
            if want and im.size != want:
                im.convert("RGB").resize(want, Image.LANCZOS).save(dst, quality=88)
            sizes.add(want or im.size)
    os.rmdir(tmp)
    print("%d pages written to %s" % (pages, args.out_dir))
    print("page sizes: %s" % ", ".join("%dx%d" % s for s in sorted(sizes)))
    if sizes != {(1240, 1754)}:
        print("WARNING: page size is not 1240x1754 — the audio map's fractions are measured against that size")
    return 0


if __name__ == "__main__":
    sys.exit(main())
