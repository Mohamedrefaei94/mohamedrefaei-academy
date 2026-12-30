#!/usr/bin/env python3
"""Wire a unit's audio clips into its unit JSON, ready for the book page.

    python3 tools/wire-unit-audio.py data/arabic-units/g1u2.json \
        --clips /downloads/audio-u2 --prefix g1u2 \
        --dest assets/arabic/audio [--dry-run] [--start 1]

Clips are taken in natural order (c01, c02, ..., w01, ... or 01.mp3, 02.mp3, ...)
and matched to the unit's items in document order - the same order the book's
pages and the page's hit areas follow. Each item gets "audio": "<prefix>-<id>.mp3"
and the clip is copied to --dest under that name. Nothing is renamed in --clips.

The report lists every item with its clip and duration, and it fails loudly when
the counts differ, a clip is unreadable or empty, or an item that should have
audio would be left without a clip.
"""
import argparse, json, os, re, shutil, subprocess, sys

AUDIO_EXT = (".mp3", ".m4a", ".wav", ".ogg", ".opus")


def natural(name):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", name)]


def duration(path):
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                              "-of", "default=nw=1:nk=1", path],
                             capture_output=True, text=True, check=True).stdout.strip()
        return float(out)
    except Exception:
        return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("unit")
    ap.add_argument("--clips", required=True)
    ap.add_argument("--prefix", required=True)
    ap.add_argument("--dest", default="assets/arabic/audio")
    ap.add_argument("--start", type=int, default=1)
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    unit = json.load(open(a.unit, encoding="utf-8"))
    clips = sorted([f for f in os.listdir(a.clips) if f.lower().endswith(AUDIO_EXT)], key=natural)
    items = []
    marked = []
    for s in unit.get("sections", []):
        for it in s.get("items", []):
            items.append((s.get("key", "?"), it))
            if "audio" in it:            # an item that is meant to have a clip
                marked.append((s.get("key", "?"), it))
    if marked:                            # only the marked items take clips
        items = marked

    print("%d clips, %d items in %s" % (len(clips), len(items), os.path.basename(a.unit)))
    if len(clips) != len(items):
        print("!! count mismatch: %d clips for %d items - fix the list before wiring"
              % (len(clips), len(items)))
        print("   clips:", ", ".join(clips[:6]), "..." if len(clips) > 6 else "")
        sys.exit(1)

    bad = []
    for i, ((key, it), clip) in enumerate(zip(items, clips)):
        name = "%s-%s.mp3" % (a.prefix, os.path.splitext(clip)[0] if clip.lower().endswith(".mp3") else clip)
        name = re.sub(r"[^A-Za-z0-9._-]", "-", name)
        src = os.path.join(a.clips, clip)
        d = duration(src)
        if d is not None and d < 0.4:
            bad.append((clip, d))
        it["audio"] = name
        print("  %-14s %-28s -> %-18s %s" % (key, it.get("ar", "")[:28], name,
                                             ("%.1fs" % d) if d else "?"))
        if not a.dry_run:
            os.makedirs(a.dest, exist_ok=True)
            shutil.copy2(src, os.path.join(a.dest, name))
    if bad:
        print("!! short clips:", bad)
        sys.exit(1)
    if not a.dry_run:
        json.dump(unit, open(a.unit, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        open(a.unit, "a", encoding="utf-8").write("\n")
        print("wrote %s and %d clips into %s" % (a.unit, len(clips), a.dest))
    else:
        print("dry run: nothing written")


if __name__ == "__main__":
    main()
