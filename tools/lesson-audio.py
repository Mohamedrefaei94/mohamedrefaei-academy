#!/usr/bin/env python3
"""Put a new lesson's recording on its page.

  python3 tools/lesson-audio.py 7 8

Reads /downloads/sira-<n>-en*.mp3, copies it to islamic/sira/audio/sira-<n>-en.mp3 and
adds the player under the hero in the same shape as the other lessons.
"""
import glob, io, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")


def put(n):
    found = (sorted(glob.glob("/downloads/sira-%02d-en*.mp3" % n))
             or sorted(glob.glob("/downloads/sira-lesson-%02d-audio*.mp3" % n))
             or sorted(glob.glob("/downloads/*lesson-%02d*audio*.mp3" % n)))
    found = sorted(found, key=os.path.getmtime)
    if not found:
        return "lesson %d: no recording in /downloads" % n
    shutil.copyfile(found[-1], os.path.join(SIRA, "audio", "sira-%02d-en.mp3" % n))
    p = os.path.join(SIRA, "lesson-%02d" % n, "index.html")
    s = io.open(p, encoding="utf-8").read()
    if "<audio" in s:
        s = re.sub(r'(<audio[^>]*src=")[^"]+(")', r'\g<1>../audio/sira-%02d-en.mp3\2' % n, s, count=1)
    else:
        sec = ('<section class="audiosec"><h2>Listen to the lesson</h2>'
               '<p class="audnote">English audio reading</p>'
               '<div class="aud"><audio controls preload="metadata" '
               'src="../audio/sira-%02d-en.mp3"></audio></div></section>' % n)
        m = re.search(r'<img class="hero"[^>]*>\s*', s)
        s = s[:m.end()] + sec + "\n" + s[m.end():]
    io.open(p, "w", encoding="utf-8").write(s)
    return "lesson %d: audio wired" % n


if __name__ == "__main__":
    for a in sys.argv[1:]:
        print(put(int(a)))
