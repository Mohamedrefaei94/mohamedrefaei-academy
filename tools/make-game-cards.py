#!/usr/bin/env python3
"""Cut the unit's own pictures into small square cards for its games.

    python3 tools/make-game-cards.py <unit.pdf> --spec data/arabic-units/g1u1-cards.json \
        --img-dir /tmp/imgs --out-dir assets/arabic/units/g1u1

The spec is {"cards":[{"page":8,"crop":[x0,y0,x1,y1],"name":"card-1"}, ...]} with the
crop in page pixels of the rendered page (1240x1754). Each card is squared off with
white margins, never stretched, and saved as a small JPEG next to the unit's pages.
"""
import argparse, json, os, subprocess, sys, tempfile

def render(pdf, img_dir):
    os.makedirs(img_dir, exist_ok=True)
    subprocess.run(["pdfimages", "-j", pdf, os.path.join(img_dir, "p")],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return sorted(os.path.join(img_dir, f) for f in os.listdir(img_dir) if f.startswith("p-"))

def card(src, out, crop=None, side=520):
    from PIL import Image
    im = Image.open(src).convert("RGB")
    if crop:
        im = im.crop(tuple(int(v) for v in crop))
    k = min(side / im.width, side / im.height)
    im = im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))), Image.LANCZOS)
    page = Image.new("RGB", (side, side), (255, 255, 255))
    page.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    page.save(out, quality=88, optimize=True)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pdf"); ap.add_argument("--spec", required=True)
    ap.add_argument("--img-dir", default=None); ap.add_argument("--out-dir", required=True)
    a = ap.parse_args()
    spec = json.load(open(a.spec, encoding="utf-8"))
    tmp = a.img_dir or tempfile.mkdtemp(prefix="cardimg-")
    files = render(a.pdf, tmp)
    os.makedirs(a.out_dir, exist_ok=True)
    for c in spec["cards"]:
        n = int(c["page"])
        if not (1 <= n <= len(files)):
            sys.exit("page %d is outside the %d page images" % (n, len(files)))
        out = os.path.join(a.out_dir, "%s.jpg" % c["name"])
        card(files[n - 1], out, c.get("crop"))
        print("card", c["name"], "page", n, os.path.getsize(out) // 1024, "KB")

if __name__ == "__main__":
    main()
