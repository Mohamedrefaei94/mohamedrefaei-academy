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


AR_MARKS = "\u064b\u064c\u064d\u064e\u064f\u0650\u0651\u0652\u0653\u0654\u0655\u0656\u0657\u0658\u0670\u06d6\u06d7\u06d8\u06d9\u06da\u06db\u06dc\u06dd\u06de\u06df\u06e0\u06e1\u06e2\u06e3\u06e4\u06e5\u06e6\u06e7\u06e8\u06e9\u06ea\u06eb\u06ec\u06ed\u0640"


def norm_ar(t):
    """Compare Arabic by its letters alone: the recordings and the lesson files
    do not always carry the same vowels."""
    t = "".join(ch for ch in (t or "") if ch not in AR_MARKS)
    return " ".join(t.split())


def prune(lesson, have, counter):
    """Drop an `audio` key whose clip is not on the server: a dead play button is
    worse than the quiet line that says the recording is coming."""
    def walk(o):
        if isinstance(o, dict):
            a = o.get("audio")
            # a story line's recording is declared before it is recorded (st keys):
            # keep the key so the clip lands in place when it arrives.
            if isinstance(a, str) and a and a not in have and not a.split("/")[-1].count("-st"):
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
            for m, w in enumerate(l.get("vocab") or []):
                put(w, "%s-w%02d.mp3" % (lid, m + 1))
            for n, dg in enumerate(l.get("dialogue") or []):
                for m, line in enumerate(dg.get("lines") or []):
                    put(line, "%s-d%02d-%02d.mp3" % (lid, n + 1, m + 1))
            for n, rd in enumerate(l.get("reading") or []):
                for m, line in enumerate(rd.get("text") or []):
                    put(line, "%s-t%02d-%02d.mp3" % (lid, n + 1, m + 1))
            for m, c in enumerate(l.get("context") or []):
                put(c, "%s-c%02d.mp3" % (lid, m + 1))
            if lv in ("c1", "c2"):
                # in C1 and C2 the recorded word cards are x (more words),
                # r (review words) and m (the religious words to memorise)
                for m, w in enumerate(l.get("extra_vocab") or []):
                    put(w, "%s-x%02d.mp3" % (lid, m + 1))
                for m, w in enumerate(((l.get("review") or {}).get("words") or [])):
                    put(w, "%s-wr%02d.mp3" % (lid, m + 1))
                for m, w in enumerate(((l.get("religious") or {}).get("vocab") or [])):
                    put(w, "%s-m%02d.mp3" % (lid, m + 1))
                for m, x in enumerate(((l.get("rule") or {}).get("examples") or [])):
                    put(x, "%s-r%02d.mp3" % (lid, m + 1))
            else:
                for m, x in enumerate(((l.get("rule") or {}).get("examples") or [])):
                    put(x, "%s-r%02d.mp3" % (lid, m + 1))
                for m, w in enumerate(l.get("extra_vocab") or []):
                    put(w, "%s-e%02d.mp3" % (lid, m + 1))
                for m, w in enumerate(((l.get("religious") or {}).get("vocab") or [])):
                    put(w, "%s-m%02d.mp3" % (lid, m + 1))
                for m, w in enumerate(((l.get("review") or {}).get("words") or [])):
                    put(w, "%s-wr%02d.mp3" % (lid, m + 1))
            for n, st in enumerate(l.get("stories") or []):
                for m, line in enumerate(st.get("lines") or []):
                    put(line, "%s-h%02d-%02d.mp3" % (lid, n + 1, m + 1))
        # second pass: match by text, for the clips whose file name no longer
        # follows the element's position (a story that was merged, for example)
        bytext = {}
        for f in idx.get("files", []):
            if f["file"] in have:
                bytext.setdefault(norm_ar(f.get("ar")), []).append(f["file"])
        taken = set()
        for l in d.get("lessons", []):
            for key, lines in (("stories", None), ("dialogue", "lines"), ("reading", "text")):
                for blk in l.get(key) or []:
                    for line in (blk.get("lines") if key != "reading" else blk.get("text")) or []:
                        if line.get("audio"):
                            continue
                        cand = [f for f in bytext.get(norm_ar(line.get("ar")), []) if f not in taken]
                        if cand:
                            line["audio"] = cand[0]
                            taken.add(cand[0])
                            wired += 1
            for w in l.get("extra_vocab") or []:
                if w.get("audio"):
                    continue
                cand = [f for f in bytext.get(norm_ar(w.get("ar")), []) if f not in taken]
                if cand:
                    w["audio"] = cand[0]
                    taken.add(cand[0])
                    wired += 1
        json.dump(d, open(lpath, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        totals[lv] = (len(have), wired)
        print(lv, "clips on disk:", len(have), "| newly wired:", wired, "| dead keys removed:", pruned[0])
    return 0


if __name__ == "__main__":
    sys.exit(main())
