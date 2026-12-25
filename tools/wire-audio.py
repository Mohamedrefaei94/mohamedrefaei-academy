"""Attach the recordings that already exist to the elements that should play them.

Every level has audio-<level>.json listing the clips that were recorded, with the
lesson and kind in the file name: <lesson>-dNN-MM.mp3 (dialogue NN, line MM),
-tNN-MM.mp3 (reading NN, line MM), -cNN.mp3 (context line), -rNN.mp3 (rule
example), -q.mp3 (the ayah). The lesson renderer plays whatever sits in an
`audio` field, so this puts each existing clip's name on the element it belongs
to. A clip that is listed but missing from the folder is never wired.
Nothing is deleted or renamed.
"""
import json, os, sys

AR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "arabic")


def prune(lesson, have, counter):
    """Drop an `audio` key whose clip is not on the server: a dead play button is
    worse than the quiet line that says the recording is coming."""
    def walk(o):
        if isinstance(o, dict):
            a = o.get("audio")
            if isinstance(a, str) and a and a not in have:
                o.pop("audio")
                counter[0] += 1
            for k, v in o.items():
                if k != "audio":
                    walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    walk(lesson)


def main():
    totals = {}
    for lv in ["a1", "a2", "b1", "b2", "c1", "c2"]:
        ipath = os.path.join(AR, "audio-%s.json" % lv)
        lpath = os.path.join(AR, "arabic-%s.json" % lv)
        if not (os.path.exists(ipath) and os.path.exists(lpath)):
            continue
        idx = json.load(open(ipath, encoding="utf-8"))
        disk = set(os.listdir(os.path.join(AR, "audio")))
        disk.discard("README.txt")
        have = disk
        d = json.load(open(lpath, encoding="utf-8"))
        wired = 0
        pruned = [0]
        for l in d.get("lessons", []):
            lid = l["id"]
            prune(l, have, pruned)

            def put(obj, name):
                nonlocal wired
                if name in have and isinstance(obj, dict):
                    if obj.get("audio") != name:
                        obj["audio"] = name
                        wired += 1

            q = l.get("quran")
            if isinstance(q, dict):
                put(q, "%s-q.mp3" % lid)
            for n, dg in enumerate(l.get("dialogue") or []):
                for m, line in enumerate(dg.get("lines") or []):
                    put(line, "%s-d%02d-%02d.mp3" % (lid, n + 1, m + 1))
            for n, rd in enumerate(l.get("reading") or []):
                for m, line in enumerate(rd.get("text") or []):
                    put(line, "%s-t%02d-%02d.mp3" % (lid, n + 1, m + 1))
            for m, c in enumerate(l.get("context") or []):
                put(c, "%s-c%02d.mp3" % (lid, m + 1))
            for m, x in enumerate(((l.get("rule") or {}).get("examples") or [])):
                put(x, "%s-r%02d.mp3" % (lid, m + 1))
        json.dump(d, open(lpath, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        totals[lv] = (len(have), wired)
        print(lv, "clips on disk:", len(have), "| newly wired:", wired, "| dead keys removed:", pruned[0])
    return 0


if __name__ == "__main__":
    sys.exit(main())
