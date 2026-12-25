"""Make assets/arabic/index.json agree with the level files.

readyLessons / readyCount / lessonCount / totalLessons / totalReady are read by the
level page and by anything that lists the curriculum. A level that exists in its
file but not in the index is a lesson a reader cannot reach, so this rewrites the
lists from the lesson files themselves and keeps every other field as it is.
"""
import json, os
AR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "arabic")
idx_path = os.path.join(AR, "index.json")
idx = json.load(open(idx_path, encoding="utf-8"))
tl = tr = 0
for lv in idx.get("levels", []):
    f = os.path.join(AR, lv["file"])
    if not os.path.exists(f):
        print(lv["level"], "missing file", lv["file"]); continue
    d = json.load(open(f, encoding="utf-8"))
    lessons = d.get("lessons") or []
    ready = [l["id"] for l in lessons if (l.get("status") or "") == "ready"]
    lv["lessonCount"] = len(lessons)
    lv["readyCount"] = len(ready)
    lv["readyLessons"] = ready
    tl += len(lessons); tr += len(ready)
    print(lv["level"], "lessons", len(lessons), "ready", len(ready))
idx["totalLessons"] = tl
idx["totalReady"] = tr
json.dump(idx, open(idx_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("totals:", tl, tr)
