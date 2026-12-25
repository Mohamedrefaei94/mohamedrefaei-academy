#!/usr/bin/env python3
"""Merge a curriculum build into the published lesson files, with one rule.

RULE: the new build wins for every field it carries. The old published file is
only used to fill a field the build does not have at all. A block that exists in
both (mistakes, practice, stories, extra_vocab, religious, ...) is ALWAYS taken
from the build, never from the old file.

That rule exists because a silent old-block copy once kept a stale, unvocalised
field live for hours: the build was right, the merge kept the previous text.

The build may carry the extra material either at the top level (stories,
extra_vocab, practice, mistakes) or inside `extra` (text, memorize, practice,
mistakes). Where `extra` carries it, `extra` is the build's own version and wins.

Usage:
    python3 tools/merge-arabic.py <dir-with-arabic-*.json>      # merge into assets/arabic/
    python3 tools/merge-arabic.py --check <dir>                 # report only, write nothing

It prints the lessons whose content changed, so the caller knows which PDFs to
rebuild (tools/build-lesson-pdf.py --force <ids>).
"""
import glob
import json
import os
import sys

BASE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "arabic")

# fields the build may deliver inside `extra`
EXTRA_MAP = {
    "mistakes": "mistakes",
    "practice": "practice",
    "memorize": "extra_vocab",
    "text": "stories",
}


def normalise(lesson):
    """Fold the build's `extra` block onto the top level so one shape is merged.

    In A1 and A2 the `extra` block is the OLD shape of the religious lesson: its
    text and words are the same material as `religious`, and its title is the
    section heading. Folding those into a story produced a duplicate of the
    religious lesson titled "The religious lesson" on every page (2026-12-25).
    So when a lesson carries `religious`, only practice and mistakes are folded.
    """
    ex = lesson.get("extra") or {}
    if not isinstance(ex, dict):
        return lesson
    has_religious = bool(lesson.get("religious"))
    # a build may name the religious block per lesson in extra.title; the generic
    # heading is not a title, so only a different one is carried across
    t = ex.get("title") if isinstance(ex.get("title"), dict) else None
    if has_religious and t and t.get("en") not in (None, "The religious lesson"):
        rel = lesson.get("religious")
        if isinstance(rel, dict) and not rel.get("title"):
            rel["title"] = t
    for src, dst in EXTRA_MAP.items():
        if has_religious and src in ("text", "memorize"):
            continue
        block = ex.get(src)
        if not block:
            continue
        if dst == "stories":
            title = ex.get("title") or {}
            lesson.setdefault("stories", [{"title": title, "lines": block}])
        else:
            lesson.setdefault(dst, block)
    return lesson


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    check = "--check" in sys.argv
    if not args:
        print(__doc__)
        return 1
    src_dir = args[0]
    files = sorted(glob.glob(os.path.join(src_dir, "**", "arabic-*.json"), recursive=True))
    if not files:
        print("no arabic-*.json under", src_dir)
        return 1
    total_changed = []
    for f in files:
        level = os.path.basename(f).split("-")[1].split(".")[0]
        build = json.load(open(f, encoding="utf-8"))
        target = os.path.join(BASE, "arabic-%s.json" % level)
        old = json.load(open(target, encoding="utf-8")) if os.path.exists(target) else {"lessons": []}
        old_map = {l["id"]: l for l in old.get("lessons", [])}
        changed = []
        for lesson in build.get("lessons", []):
            lesson = normalise(lesson)
            prev = old_map.get(lesson["id"])
            if prev:
                # the build wins; the old file only fills what the build lacks
                for key, value in prev.items():
                    if key not in lesson:
                        lesson[key] = value
                if json.dumps(prev, sort_keys=True, ensure_ascii=False) != json.dumps(lesson, sort_keys=True, ensure_ascii=False):
                    changed.append(lesson["id"])
            else:
                changed.append(lesson["id"])
        if not check:
            json.dump(build, open(target, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        total_changed += changed
        print("%s: %d lessons, %d changed%s" % (level, len(build.get("lessons", [])), len(changed), "" if not check else " (check only)"))
    print("changed:", " ".join(total_changed) if total_changed else "none")
    return 0


if __name__ == "__main__":
    sys.exit(main())
