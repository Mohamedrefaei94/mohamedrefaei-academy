#!/usr/bin/env python3
"""Put a book the curriculum agent built into the site's reader.

Usage:  python3 tools/ingest-book.py <book.zip> <book-id> [--dry]

The zip is expected to hold (at its root or inside one folder):
  book.json            title, pages, dir
  pages/001.webp ...   one image per page
  words.json           optional: per page, every word with its box, clip key,
                       latin spelling and english
  clips/*.mp3          optional: any clip the book needs that the audio store
                       does not have yet

It copies the pages and both json files into books/<id>/, installs the clips in
assets/arabic/audio/, checks every key the book references, and adds the book
to books/books.json. Nothing is written when --dry is given.
"""
import json, os, shutil, sys, tempfile, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(ROOT, "assets", "arabic", "audio")
BOOKS = os.path.join(ROOT, "books")


def find(root, name):
    for dirpath, _, files in os.walk(root):
        if name in files:
            return os.path.join(dirpath, name)
    return None


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    zip_path, book_id = sys.argv[1], sys.argv[2].strip()
    dry = "--dry" in sys.argv
    if not book_id.replace("-", "").replace("_", "").isalnum():
        print("bad book id:", book_id)
        return 2
    report = {"book": book_id, "problems": [], "clips_added": [], "clips_missing": []}

    tmp = tempfile.mkdtemp(prefix="book-")
    with zipfile.ZipFile(zip_path) as z:
        z.extractall(tmp)

    bj = find(tmp, "book.json")
    if not bj:
        print("no book.json in the zip")
        return 1
    src = os.path.dirname(bj)
    book = json.load(open(bj, encoding="utf-8"))
    report["title"] = book.get("titleAr") or book.get("title")
    report["pages"] = book.get("pages")

    pages_dir = os.path.join(src, "pages")
    if not os.path.isdir(pages_dir):
        # maybe the images sit loose next to book.json
        imgs = sorted(f for f in os.listdir(src) if f.lower().endswith((".webp", ".png", ".jpg")))
        if not imgs:
            print("no page images next to book.json")
            return 1
        pages_dir = src
    imgs = sorted(f for f in os.listdir(pages_dir) if f.lower().endswith((".webp", ".png", ".jpg")))
    report["page_images"] = len(imgs)
    if book.get("pages") and len(imgs) != book["pages"]:
        report["problems"].append("book.json says %s pages, the zip has %d images" % (book["pages"], len(imgs)))
    if any(not f.lower().endswith(".webp") for f in imgs):
        report["problems"].append("pages that are not .webp: %s" % [f for f in imgs if not f.lower().endswith(".webp")][:5])

    # clips first, so the key check sees the new ones
    clips = None
    for cand in ("clips", "audio", "sounds"):
        d = os.path.join(src, cand)
        if os.path.isdir(d):
            clips = d
            break
    if clips:
        for f in sorted(os.listdir(clips)):
            if not f.lower().endswith(".mp3"):
                continue
            dest = os.path.join(AUDIO, f)
            if not os.path.exists(dest):
                if not dry:
                    shutil.copy2(os.path.join(clips, f), dest)
                report["clips_added"].append(f[:-4])

    wj = find(tmp, "words.json")
    words = None
    if wj:
        words = json.load(open(wj, encoding="utf-8"))
        npages = book.get("pages") or len(imgs)
        total = 0
        for p, lst in (words.get("pages") or {}).items():
            if not str(p).isdigit() or not (1 <= int(p) <= npages):
                report["problems"].append("words.json has a page outside the book: %s" % p)
                continue
            for w in lst:
                total += 1
                box = w.get("box") or []
                if len(box) != 4 or not all(isinstance(v, (int, float)) for v in box):
                    report["problems"].append("bad box on page %s: %r" % (p, w.get("w")))
                if not w.get("tr"):
                    report["problems"].append("no latin spelling on page %s: %r" % (p, w.get("w")))
                if not w.get("en"):
                    report["problems"].append("no english on page %s: %r" % (p, w.get("w")))
                key = w.get("key") or ""
                if key:
                    if not os.path.exists(os.path.join(AUDIO, key + ".mp3")):
                        report["clips_missing"].append({"page": p, "word": w.get("w"), "key": key})
        report["words"] = total
        report["words_with_key"] = sum(1 for lst in (words.get("pages") or {}).values() for w in lst if w.get("key"))
    else:
        report["problems"].append("no words.json: the book will show no tappable words")

    if not dry:
        dest = os.path.join(BOOKS, book_id)
        if os.path.isdir(dest):
            shutil.rmtree(dest)
        os.makedirs(os.path.join(dest, "pages"))
        for f in imgs:
            shutil.copy2(os.path.join(pages_dir, f), os.path.join(dest, "pages", f))
        book.setdefault("cover", "pages/001.webp")
        json.dump(book, open(os.path.join(dest, "book.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        if words:
            json.dump(words, open(os.path.join(dest, "words.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        # the shelf
        shelf_path = os.path.join(BOOKS, "books.json")
        shelf = json.load(open(shelf_path, encoding="utf-8")) if os.path.exists(shelf_path) else {"books": []}
        entry = {"id": book_id, "titleAr": book.get("titleAr") or book_id, "title": book.get("title") or book_id,
                 "pages": book.get("pages") or len(imgs), "cover": "pages/001.webp"}
        shelf["books"] = [b for b in shelf.get("books", []) if b.get("id") != book_id] + [entry]
        json.dump(shelf, open(shelf_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    shutil.rmtree(tmp, ignore_errors=True)
    print(json.dumps(report, ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
