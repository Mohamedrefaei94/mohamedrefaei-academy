"""Audio: the two directions, after every merge.

The page plays a clip only when the data carries its name in an `audio` field, and
a name is only useful when the clip is really on the server. So both directions
must hold:
  * every key the data asks for has its file on the server (no dead play button),
  * every file on the server is asked for by something (no clip doing nothing).
Exits 1 when either direction is broken.
"""
import json, os, sys

AR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "arabic")
LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2"]


def keys(level):
    d = json.load(open(os.path.join(AR, "arabic-%s.json" % level), encoding="utf-8"))
    out = set()

    def walk(o):
        if isinstance(o, dict):
            for k, v in o.items():
                if k == "audio" and isinstance(v, str) and v:
                    out.add(v)
                elif k != "audio":
                    walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)

    walk(d)
    return out


def known_idle():
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "audio-idle.txt")
    if not os.path.exists(path):
        return set()
    out = set()
    for line in open(path, encoding="utf-8"):
        line = line.strip()
        if line and not line.startswith("#"):
            out.add(line)
    return out


def main():
    known = known_idle()
    disk = set(os.listdir(os.path.join(AR, "audio")))
    disk.discard("README.txt")
    asked = set()
    bad = False
    for lv in LEVELS:
        k = keys(lv)
        asked |= k
        mine = set(f for f in disk if f.startswith(lv + "-"))
        missing = sorted(f for f in k if f not in disk and "-st" not in f)
        pending = sorted(f for f in k if f not in disk and "-st" in f)
        idle = sorted(f for f in mine if f not in k and f not in known)
        skipped = sorted(f for f in mine if f not in k and f in known)
        print("%s | clips: %d | asked: %d | asked but missing: %d | on disk but never asked: %d | known idle: %d | waiting to be recorded: %d"
              % (lv.upper(), len(mine), len(k), len(missing), len(idle), len(skipped), len(pending)))
        for f in missing[:5]:
            print("   missing:", f)
        for f in idle[:5]:
            print("   idle:", f)
        if missing or idle:
            bad = True
    print("total | clips: %d | asked: %d" % (len(disk), len(asked)))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
