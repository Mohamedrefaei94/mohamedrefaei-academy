#!/usr/bin/env python3
"""Rewrite the level counters in assets/arabic/index.json from the published lesson files.

Run before every Arabic publish:  python3 tools/arabic-counts.py
The cards on /arabic read lessonCount/readyCount from index.json, so those numbers are
generated here from the lesson files themselves instead of being written by hand.
"""
import json, os, sys

BASE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "arabic")
idx_path = os.path.join(BASE, "index.json")

with open(idx_path, encoding="utf-8") as fh:
    idx = json.load(fh)

changed = []
for lvl in idx.get("levels", []):
    fname = lvl.get("file")
    if not fname:
        continue
    with open(os.path.join(BASE, fname), encoding="utf-8") as fh:
        data = json.load(fh)
    lessons = data.get("lessons", [])
    total = len(lessons)
    ready = sum(1 for l in lessons if l.get("status") == "ready")
    if lvl.get("lessonCount") != total or lvl.get("readyCount") != ready:
        changed.append((lvl.get("level"), lvl.get("lessonCount"), lvl.get("readyCount"), total, ready))
    lvl["lessonCount"] = total
    lvl["readyCount"] = ready

with open(idx_path, "w", encoding="utf-8") as fh:
    json.dump(idx, fh, ensure_ascii=False, separators=(",", ":"))

for c in changed:
    print("fixed %s: %s/%s -> %s/%s" % c)
print("counters written from the lesson files")
