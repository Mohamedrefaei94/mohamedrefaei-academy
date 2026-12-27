#!/usr/bin/env python3
"""Stamp every page's quran.js / quran.css link with a content hash, so a
browser can never keep an older reader than the one we published, and make
sure the reader pages register the service worker themselves.

Run before every publish that touches quran/assets:  python3 tools/verassets.py
"""
import hashlib, io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def h(path):
    with open(os.path.join(ROOT, path), "rb") as f:
        return hashlib.md5(f.read()).hexdigest()[:8]

VERS = {
    "quran/assets/quran.js": h("quran/assets/quran.js"),
    "quran/assets/quran.css": h("quran/assets/quran.css"),
    "quran/assets/mushaf.js": h("quran/assets/mushaf.js"),
    "quran/assets/mushaf.css": h("quran/assets/mushaf.css"),
}
print("versions:", VERS)

SW = '<script>if("serviceWorker" in navigator){navigator.serviceWorker.register("/sw-136.js",{updateViaCache:"none"}).catch(function(){})}</script>'
changed = 0
touched = []
for dirpath, dirnames, filenames in os.walk(os.path.join(ROOT, "quran")):
    for fn in filenames:
        if not fn.endswith(".html"):
            continue
        p = os.path.join(dirpath, fn)
        s = io.open(p, encoding="utf-8").read()
        o = s
        for asset, ver in VERS.items():
            name = asset.split("/")[-1]
            # match the asset reference with or without an existing ?v=...
            s = re.sub(r'(/quran/assets/%s)(\?v=[0-9a-f]+)?' % re.escape(name),
                       r'\1?v=%s' % ver, s)
        if "/quran/assets/quran.js" in s and "serviceWorker.register" not in s:
            if "</body>" in s:
                s = s.replace("</body>", SW + "\n</body>", 1)
            else:
                s = s + "\n" + SW
        if s != o:
            io.open(p, "w", encoding="utf-8").write(s)
            changed += 1
            touched.append(os.path.relpath(p, ROOT))
print("files changed:", changed)
for t in touched[:5]:
    print("  ", t)


# the service worker itself: its registration carries the file's hash, so a
# changed worker is always a new URL and no device or edge can keep the old one
SWFILES = ["index.html", "assets/pages.js", "assets/pwa.js", "assets/install-app.js"]
swver = hashlib.md5(open(os.path.join(ROOT, "sw-136.js"), "rb").read()).hexdigest()[:8]
swc = 0
for f in SWFILES:
    fp = os.path.join(ROOT, f)
    if not os.path.exists(fp):
        continue
    t = io.open(fp, encoding="utf-8").read()
    o = t
    t = re.sub(r"/sw-136\.js(\?v=[0-9a-zA-Z]+)?", "/sw-136.js?v=" + swver, t)
    if t != o:
        io.open(fp, "w", encoding="utf-8").write(t)
        swc += 1
print("sw.js version:", swver, "registrations updated:", swc)
