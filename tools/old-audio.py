#!/usr/bin/env python3
"""Put an old-edition recording on its own page.

  python3 tools/old-audio.py 3 4 5 6

Reads /downloads/old-<n>-en.mp3, copies it to islamic/sira/audio/old-<n>-en.mp3 and
points the lesson page's player at it — the old page is lesson-NN/old.html once the
new build has taken that number, otherwise lesson-NN/index.html. Adds the player in
the same shape as the new lessons when the page has none.
"""
import glob, io, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
SEC = ('<section class="audiosec"><h2>Listen to the lesson</h2>'
       '<p class="audnote">English audio reading</p>'
       '<div class="aud"><audio controls preload="metadata" src="../audio/old-%d-en.mp3"></audio></div></section>')


def put(n):
    found = sorted(glob.glob("/downloads/old-%d-en*.mp3" % n))
    if not found:
        return "lesson %d: no recording in /downloads" % n
    src = found[0]
    dst = os.path.join(SIRA, "audio", "old-%d-en.mp3" % n)
    shutil.copyfile(src, dst)
    for name in ("old.html", "index.html"):
        p = os.path.join(SIRA, "lesson-%02d" % n, name)
        if not os.path.exists(p):
            continue
        s = io.open(p, encoding="utf-8").read()
        if 'class="contact"' not in s and name == "old.html":
            continue
        if "<audio" in s:
            s = re.sub(r'(<audio[^>]*src=")[^"]+(")', r'\g<1>../audio/old-%d-en.mp3\2' % n, s, count=1)
        else:
            m = re.search(r'<img class="hero"[^>]*>\s*', s)
            if not m:
                return "lesson %d: no hero to hang the player under" % n
            s = s[:m.end()] + SEC % n + "\n" + s[m.end():]
        io.open(p, "w", encoding="utf-8").write(s)
        print("lesson %d -> %s" % (n, os.path.relpath(p, ROOT)))
        return "ok"
    return "lesson %d: no page" % n


if __name__ == "__main__":
    for a in sys.argv[1:]:
        print(put(int(a)))
