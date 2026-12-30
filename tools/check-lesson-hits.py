#!/usr/bin/env python3
"""Draw every hit area of a pages map on its page image, so each box can be
checked by eye against the icon it is supposed to sit on.

    python3 tools/check-lesson-hits.py data/islamic/muslim-child/lesson-01-pages.json \
        assets/islamic/muslim-child/lesson-01/ /downloads/l1-hits

Writes one PNG per page that has hit areas, plus a line per page saying how many
boxes it drew. A box that lands off its icon shows up as a red rectangle over
blank paper, which is the whole point of the check.
"""
import argparse, json, os, sys


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pages_json")
    ap.add_argument("images_dir")
    ap.add_argument("out_dir")
    ap.add_argument("--pages", default=None, help="only these pages, e.g. 1,4,7")
    args = ap.parse_args()

    from PIL import Image, ImageDraw
    data = json.load(open(args.pages_json, encoding="utf-8"))
    pages = data.get("pages", {})
    wanted = set(args.pages.split(",")) if args.pages else None
    os.makedirs(args.out_dir, exist_ok=True)
    drawn = 0
    for p in sorted(pages, key=lambda k: int(k)):
        if wanted and str(p) not in wanted:
            continue
        boxes = pages[p]
        if not boxes:
            continue
        img_path = os.path.join(args.images_dir, "p%02d.jpg" % int(p))
        if not os.path.isfile(img_path):
            print("page %s: no image at %s" % (p, img_path))
            continue
        im = Image.open(img_path).convert("RGB")
        W, H = im.size
        d = ImageDraw.Draw(im)
        for b in boxes:
            x, y = b["x"] * W, b["y"] * H
            w, h = b["w"] * W, b["h"] * H
            d.rectangle([x, y, x + w, y + h], outline=(255, 0, 0), width=5)
            label = (b.get("audio") or b.get("key") or "").replace(".mp3", "")
            d.text((x + 8, y + 5), label, fill=(255, 0, 0))
            drawn += 1
        out = os.path.join(args.out_dir, "p%02d.png" % int(p))
        im.save(out)
        print("page %s: %d boxes -> %s" % (p, len(boxes), out))
    print("%d boxes drawn over %d page images" % (drawn, len(os.listdir(args.out_dir))))
    return 0


if __name__ == "__main__":
    sys.exit(main())
