#!/usr/bin/env python3
"""Turn one unit PDF into the book page images and the audio hit areas.

    python3 tools/unit-page-hits.py /downloads/kg1-unit1-v7.pdf \
        --unit data/arabic-units/g1u1.json \
        --img-dir assets/arabic/units/g1u1 \
        --pages-json data/arabic-units/g1u1-pages.json \
        --manual data/arabic-units/g1u1-hits-manual.json

Two jobs:

1. Extract every page of the PDF as the JPEG that sits inside it (pdfimages -j),
   so the site shows the book's own pages, unchanged, named p01.jpg .. pNN.jpg.
2. Work out where the audio goes. Each page of the book carries printed blue
   speaker icons; those are found by colour and geometry, and the audio items of
   that page's section are laid on them in reading order (top to bottom). Pages
   where the book has no printed speaker (the conversation pages, whose speech
   bubbles are the target, and the letter/ayah lines on the sounds page) get
   their boxes from --manual, a JSON of page number -> list of boxes:

       {"6": [{"x":66,"y":839,"w":1074,"h":166}, ...]}

   Boxes are in the page's own pixels (1240 x 1754 at 150 dpi); they are written
   to the pages file as fractions. A page whose box count does not match its
   audio count is reported, not guessed.

The section order in the unit JSON is the page order of the book: page 1 is
section 1, page 2 section 2, and so on.
"""

import argparse
import json
import os
import subprocess
import sys

try:
    from PIL import Image
    import numpy as np
    from collections import deque
except ImportError:  # pragma: no cover
    print("needs Pillow and numpy (run this in the workspace box)", file=sys.stderr)
    raise


def extract_pages(pdf, img_dir):
    os.makedirs(img_dir, exist_ok=True)
    prefix = os.path.join(img_dir, "_src")
    subprocess.run(["pdfimages", "-j", pdf, prefix], check=True)
    srcs = sorted(f for f in os.listdir(img_dir) if f.startswith("_src-"))
    out = []
    for i, name in enumerate(srcs, start=1):
        dst = os.path.join(img_dir, "p%02d.jpg" % i)
        os.replace(os.path.join(img_dir, name), dst)
        out.append(dst)
    return out


def detect_speakers(path):
    """Printed blue speaker icons: blue square, roughly 70-115 px at 150 dpi."""
    a = np.asarray(Image.open(path).convert("RGB"), dtype=np.int16)
    H, W = a.shape[:2]
    r, g, b = a[:, :, 0], a[:, :, 1], a[:, :, 2]
    m = (b > 140) & (b - r > 45) & (b - g > 15)
    seen = np.zeros_like(m, dtype=bool)
    boxes = []
    for y0, x0 in np.argwhere(m)[::5]:
        if seen[y0, x0] or not m[y0, x0]:
            continue
        q = deque([(y0, x0)])
        seen[y0, x0] = True
        ys, xs, n = [y0], [x0], 0
        while q:
            y, x = q.popleft()
            n += 1
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    ny, nx = y + dy, x + dx
                    if 0 <= ny < H and 0 <= nx < W and m[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True
                        q.append((ny, nx))
                        ys.append(ny)
                        xs.append(nx)
        w = max(xs) - min(xs) + 1
        h = max(ys) - min(ys) + 1
        if 70 <= w <= 115 and 70 <= h <= 115 and 0.75 < w / h < 1.35 and min(xs) < W * 0.8:
            if not any(abs(o[0] - min(xs)) < 25 and abs(o[1] - min(ys)) < 25 for o in boxes):
                boxes.append([int(min(xs)), int(min(ys)), int(w), int(h)])
    boxes.sort(key=lambda t: (round(t[1] / 80), t[0]))
    return boxes, W, H


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pdf")
    ap.add_argument("--unit", required=True)
    ap.add_argument("--img-dir", required=True)
    ap.add_argument("--pages-json", required=True)
    ap.add_argument("--manual", default=None, help="JSON: page number -> boxes in page pixels")
    ap.add_argument("--map", dest="pmap", default=None,
                    help="JSON: page number -> section number, when a later book page belongs to "
                         "an earlier section (e.g. new practice pages pushed the last page down)")
    args = ap.parse_args()

    unit = json.load(open(args.unit, encoding="utf-8"))
    sections = unit.get("sections") or []
    manual = {}
    if args.manual and os.path.exists(args.manual):
        manual = {int(k): v for k, v in json.load(open(args.manual, encoding="utf-8")).items()}
    pmap = {}
    if args.pmap and os.path.exists(args.pmap):
        pmap = {int(k): int(v) for k, v in json.load(open(args.pmap, encoding="utf-8")).items()}

    pages = extract_pages(args.pdf, args.img_dir)
    print("%d page images in %s" % (len(pages), args.img_dir))
    if len(pages) != len(sections):
        print("NOTE: %d pages but %d sections - check the page-to-section map"
              % (len(pages), len(sections)), file=sys.stderr)

    out, problems = {}, []
    W = H = None
    for i, path in enumerate(pages, start=1):
        auto, W, H = detect_speakers(path)
        boxes = manual.get(i, auto)
        sec = pmap.get(i, i)
        audio = []
        if 1 <= sec <= len(sections):
            audio = [it["audio"] for it in sections[sec - 1].get("items", []) if it.get("audio")]
        if boxes and len(boxes) != len(audio):
            problems.append((i, len(boxes), len(audio)))
        if len(boxes) == len(audio) and audio:
            out[i] = [{"x": round(b[0] / W, 4), "y": round(b[1] / H, 4),
                       "w": round(b[2] / W, 4), "h": round(b[3] / H, 4), "audio": a}
                      for b, a in zip(boxes, audio)]
        key = sections[sec - 1]["key"] if 1 <= sec <= len(sections) else "-"
        print("%3d %-15s boxes=%-2d audio=%-2d %s" % (
            i, key, len(boxes), len(audio), "ok" if len(boxes) == len(audio) else "MISMATCH"))

    json.dump({"total": len(pages), "pages": out}, open(args.pages_json, "w", encoding="utf-8"), indent=1)
    print("wrote %s (%d pages with audio, %d hit areas)"
          % (args.pages_json, len(out), sum(len(v) for v in out.values())))
    if problems:
        print("pages needing a manual box list (boxes != audio): %s" % problems, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
