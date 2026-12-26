#!/usr/bin/env python3
"""Publish one seerah lesson from the content agent's zip.

  python3 tools/publish-lesson.py /downloads/lesson2-web-4b8fc368.zip 2

Takes the zip, puts the page at /islamic/sira/lesson-NN/, copies the audio and
images into the section's shared folders, opens source links in a new tab, adds the
site header, the SEO block, the card-image share attribute, then commits and pushes.
After the deploy lands, run tools/make-card-png.py to refresh card.png.
"""
import json, io, os, re, shutil, subprocess, sys, tempfile, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")

LINK_CSS = """
<style id="src-link-color">
a[href*="quran.com"],a[href*="sunnah.com"]{color:#0a6b57;text-decoration:none}
a[href*="quran.com"]:hover,a[href*="sunnah.com"]:hover{text-decoration:underline}
</style>
"""

def run(cmd):
    r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
    if r.stdout.strip(): print(r.stdout.strip())
    if r.returncode: print("FAILED:", " ".join(cmd)); print(r.stderr.strip()[-800:]); raise SystemExit(1)

def publish(zip_path, n):
    dest = os.path.join(SIRA, "lesson-%02d" % n)
    os.makedirs(dest, exist_ok=True)
    os.makedirs(os.path.join(SIRA, "audio"), exist_ok=True)
    os.makedirs(os.path.join(SIRA, "images"), exist_ok=True)
    if os.path.isdir(zip_path):
        tmp = zip_path          # an already-unpacked lesson folder
    else:
        tmp = tempfile.mkdtemp()
        with zipfile.ZipFile(zip_path) as z:
            z.extractall(tmp)
    # the lesson html: prefer lessons/lesson-NN.html, else any html that is not an index
    html = None
    for base, _, files in os.walk(tmp):
        for f in files:
            if f.endswith(".html") and re.search(r"lesson[-_ ]?0*%d\b" % n, f):
                html = os.path.join(base, f); break
        if html: break
    if not html:
        for base, _, files in os.walk(tmp):
            for f in files:
                if f.endswith(".html"):
                    html = os.path.join(base, f); break
            if html: break
    if not html:
        raise SystemExit("no html in the zip")
    s = io.open(html, encoding="utf-8").read()

    # assets: keep the build's relative paths working (../audio, ../images)
    for base, _, files in os.walk(tmp):
        for f in files:
            low = f.lower()
            src = os.path.join(base, f)
            if low.endswith(".mp3"):
                shutil.copyfile(src, os.path.join(SIRA, "audio", f))
            elif low.endswith((".jpg", ".jpeg", ".png", ".webp", ".svg")):
                shutil.copyfile(src, os.path.join(SIRA, "images", f))
                shutil.copyfile(src, os.path.join(dest, "images", f)) if os.path.isdir(os.path.join(dest, "images")) else None
            elif low.endswith(".pdf"):
                shutil.copyfile(src, os.path.join(dest, f))

    # the build leaves these two markers around the lead paragraph; they are not page text
    s = s.replace("LEADMARK", "").replace("LEADEND", "")
    # the build ships the audio styling but no player: add it under the hero when the
    # recording for this lesson is on disk, so the page and its audio always agree
    got_audio = os.path.exists(os.path.join(SIRA, "audio", "sira-%02d-en.mp3" % n)) and any(
        f.lower().endswith(".mp3") for f in (os.listdir(zip_path) if os.path.isdir(zip_path) else []))
    if "<audio" not in s and got_audio:
        sec = ('<section class="audiosec"><h2>Listen to the lesson</h2>'
               '<p class="audnote">English audio reading</p>'
               '<div class="aud"><audio controls preload="metadata" '
               'src="../audio/sira-%02d-en.mp3"></audio></div></section>' % n)
        m = re.search(r'<img class="hero"[^>]*>\s*', s)
        if m:
            s = s[:m.end()] + sec + "\n" + s[m.end():]
            print("audio block added for lesson", n)
    # external sources open in a new tab; the card button shares the PNG
    s = re.sub(r'<a [^>]*href="https?://[^"]*"[^>]*>',
               lambda m: m.group(0) if 'target=' in m.group(0) else m.group(0)[:-1] + ' target="_blank" rel="noopener">', s)
    s = s.replace('<button class="pcshare" type="button" data-share>',
                  '<button class="pcshare" type="button" data-share data-share-card="card.jpg">', 1)
    if '<meta name="sira-lesson"' not in s:
        s = s.replace("</head>", '<meta name="sira-lesson" content="%d">\n</head>' % n, 1)
    if "src-link-color" not in s and "</head>" in s:
        s = s.replace("</head>", LINK_CSS + "</head>", 1)
    io.open(os.path.join(dest, "index.html"), "w", encoding="utf-8").write(s)
    print("page ->", os.path.relpath(os.path.join(dest, "index.html"), ROOT))

    run([sys.executable, "tools/add-site-header.py", os.path.join(dest, "index.html")])
    # «أسئلة عقلية» — rendered from the lesson's own data, absent when the build has none
    run([sys.executable, "tools/mind-questions.py", "--write", "lesson-%02d" % n])
    # a quiet PDF button under the player, pointing at the lesson's own PDF
    run([sys.executable, "tools/pdf-link.py", str(n)])
    # the build ships the contact markup without its styling, and an unstyled 700px photo
    # widens the page past the phone screen: style it, and keep every page inside the screen
    run([sys.executable, "tools/contact-block-css.py"])
    if n <= 4:
        run([sys.executable, "tools/seo-lessons.py"])
    # the section page and the old-link forwards read this list
    pub = os.path.join(SIRA, "published.json")
    try:
        d = json.load(io.open(pub, encoding="utf-8")) if os.path.exists(pub) else {"new": []}
    except Exception:
        d = {"new": []}
    if n not in d.get("new", []):
        d.setdefault("new", []).append(n)
        d["new"] = sorted(set(d["new"]))
        io.open(pub, "w", encoding="utf-8").write(json.dumps(d, indent=0))
    print("published lesson", n, "from", os.path.basename(zip_path))

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(__doc__); sys.exit(2)
    publish(sys.argv[1], int(sys.argv[2]))
