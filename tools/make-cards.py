#!/usr/bin/env python3
"""Draw a lesson's two cards in the site's own design language.

  python3 tools/make-cards.py 19 [--out DIR]

Writes card.jpg (1080x1080) and parent-card.jpg (1080x1350) using the site's real
tokens: Scheherazade New for Arabic, Great Vibes for the signature, Arial for UI,
cream #faf8f1 paper, deep green #092b24, gold #d6ad58, a thin gold frame.

Text comes from the lesson's deep.json (title, titleEn, subtitle, parentCard,
tarbiya, mindq) — nothing is invented here.
"""
import io, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")
FONTS = os.path.join(SIRA, "fonts")

CSS = """
@font-face{font-family:'Scheherazade New';src:url('file://%(fonts)s/scheherazade-new-700.woff2') format('woff2');font-weight:700}
@font-face{font-family:'Scheherazade New';src:url('file://%(fonts)s/scheherazade-new-400.woff2') format('woff2');font-weight:400}
@font-face{font-family:'Great Vibes';src:url('file://%(root)s/assets/fonts/great-vibes.woff2') format('woff2')}
*{box-sizing:border-box;margin:0;padding:0}
html{overflow:hidden}body{width:%(w)dpx;height:%(h)dpx;overflow:hidden;background:#faf8f1;color:#092b24;font-family:Arial,Helvetica,sans-serif;
 display:flex;align-items:stretch;justify-content:center;padding:26px}
.frame{position:relative;width:100%%;border:2px solid #d6ad58;border-radius:18px;padding:34px 40px;display:flex;flex-direction:column;
 background:linear-gradient(180deg,#faf8f1 0%%,#f6f2e6 100%)}
.frame:before{content:'';position:absolute;inset:9px;border:1px solid rgba(214,173,88,.45);border-radius:12px;pointer-events:none}
.brand{display:flex;align-items:center;justify-content:space-between;color:#0b6b52;font-size:17px;letter-spacing:.14em;text-transform:uppercase;font-weight:bold}
.brand .ar{font-family:'Scheherazade New';font-size:26px;letter-spacing:0;text-transform:none;color:#092b24}
.rule{height:2px;background:linear-gradient(90deg,transparent,#d6ad58,transparent);margin:16px 0 8px}
.title{font-family:'Scheherazade New';font-weight:700;color:#092b24;text-align:center;line-height:1.35}
.sub{text-align:center;color:#d6ad58;font-size:20px;margin-top:6px;letter-spacing:.02em}
.en{text-align:center;color:#5b6b63;font-size:22px;direction:ltr;margin-top:12px;line-height:1.35}
.art{width:100%%;height:45%%;border-radius:12px;overflow:hidden;border:1px solid rgba(214,173,88,.55);margin:8px 0 4px}
.art img{width:100%%;height:100%%;object-fit:cover;display:block}
.body{flex:1;display:flex;flex-direction:column;justify-content:center;gap:16px;margin-top:10px}
.p{font-family:'Scheherazade New';font-size:29px;line-height:1.55;text-align:right;color:#092b24}
.pe{font-size:19px;line-height:1.4;color:#5b6b63;direction:ltr;text-align:left;margin-top:2px}
.h{font-family:'Scheherazade New';font-size:30px;color:#0b6b52;text-align:right;margin-top:6px}
.h .en2{font-family:Arial;font-size:15px;color:#5b6b63;letter-spacing:.12em;text-transform:uppercase;display:block;margin-top:2px;direction:ltr;text-align:right}
.foot{display:flex;align-items:flex-end;justify-content:space-between;border-top:1px solid rgba(214,173,88,.6);padding-top:12px;margin-top:8px}
.foot .site{font-size:17px;color:#5b6b63;direction:ltr}
.foot .sig{font-family:'Great Vibes';font-size:34px;color:#092b24;direction:ltr}
"""

LESSON = """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>%(css)s</style></head><body>
<div class="frame">
  <div class="brand"><span class="ar">أكاديمية محمد رفاعي</span><span>Mohamed Refaei Academy</span></div>
  <div class="rule"></div>
  <div class="art">%(art)s</div>
  <div class="body">
    <div class="sub">%(subtitle)s</div>
    <div class="title" style="font-size:%(tsize)dpx">%(title)s</div>
    <div class="en" style="font-size:%(esize)dpx">%(titleEn)s</div>
  </div>
  <div class="foot"><span class="site">mohamedrefaei.com</span><span class="sig">Mohamed Refaei</span></div>
</div></body></html>"""

PARENT = """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>%(css)s</style></head><body>
<div class="frame">
  <div class="brand"><span class="ar">بطاقة ولي الأمر</span><span>Parent's Card</span></div>
  <div class="rule"></div>
  <div class="body">
    <div class="title" style="font-size:44px">%(title)s</div>
    <div class="en" style="font-size:19px">%(titleEn)s</div>
    <div><div class="p">%(parentCard)s</div><div class="pe">%(parentCardEn)s</div></div>
    <div class="h">نُطَبِّقُ مَعًا<span class="en2">We practise together</span></div>
    %(bullets)s
    <div class="h">نَتَحَاوَرُ<span class="en2">We talk</span></div>
    %(questions)s
  </div>
  <div class="foot"><span class="site">mohamedrefaei.com · %(subtitle)s</span><span class="sig">Mohamed Refaei</span></div>
</div></body></html>"""


def render(html, w, h, out):
    import subprocess
    tmp = out + ".html"
    io.open(tmp, "w", encoding="utf-8").write(html)
    subprocess.run(["python3", os.path.join(ROOT, "tools", "shot-file.py"), tmp, out, str(w), str(h)], check=True)
    os.remove(tmp)
    try:
        from PIL import Image
        im = Image.open(out)
        if im.size != (w, h):
            im = im.resize((w, h), Image.LANCZOS)
            im.save(out, quality=92)
            print('resized to', im.size)
    except Exception as e:
        print("resize skipped:", e)
    return out


def build_htmls(n, data_path=None, outdir="/tmp/cardhtml"):
    import glob
    os.makedirs(outdir, exist_ok=True)
    if not data_path:
        cands = sorted(glob.glob("/downloads/lesson%d-deep*.json" % n), key=os.path.getmtime)
        if not cands:
            return []
        data_path = cands[-1]
    d = json.load(io.open(data_path, encoding="utf-8"))
    nn = "%02d" % n
    css = CSS.replace("%(fonts)s", FONTS).replace("%(root)s", ROOT).replace("%(w)d", "1080").replace("%(h)d", "1080")
    title, titleEn = d.get("title", ""), d.get("titleEn", "")
    tsize = 62 if len(title) < 42 else 52
    esize = 24 if len(titleEn) < 70 else 21
    art_path = os.path.join(SIRA, "images", "lesson-%s.jpg" % nn)
    if not os.path.exists(art_path):
        art_path = os.path.join(SIRA, "lesson-%s" % nn, "card-old.jpg")
    art = '<img src="file://%s" alt="">' % art_path if os.path.exists(art_path) else ""
    lesson_html = LESSON % dict(css=css, title=title, titleEn=titleEn, subtitle=d.get("subtitle", ""),
                                tsize=tsize, esize=esize, art=art)
    css2 = CSS.replace("%(fonts)s", FONTS).replace("%(root)s", ROOT).replace("%(w)d", "1080").replace("%(h)d", "1350")
    bullets = "".join('<div><div class="p">• %s</div></div>' % t for t in (d.get("tarbiya") or [])[:3])
    qs = "".join('<div><div class="p">• %s</div><div class="pe">%s</div></div>' % (q.get("q", ""), q.get("qEn", ""))
                 for q in (d.get("mindq") or [])[:2])
    parent_html = PARENT % dict(css=css2, title=title, titleEn=titleEn, subtitle=d.get("subtitle", ""),
                                parentCard=d.get("parentCard", ""), parentCardEn=d.get("parentCardEn", ""),
                                bullets=bullets, questions=qs)
    h1 = os.path.join(outdir, "l%s-card.html" % nn)
    h2 = os.path.join(outdir, "l%s-parent.html" % nn)
    io.open(h1, "w", encoding="utf-8").write(lesson_html)
    io.open(h2, "w", encoding="utf-8").write(parent_html)
    return [{"html": h1, "out": os.path.join(SIRA, "lesson-%s" % nn, "card.jpg"), "w": 1080, "h": 1080},
            {"html": h2, "out": os.path.join(SIRA, "lesson-%s" % nn, "parent-card.jpg"), "w": 1080, "h": 1350}]


def main():
    if sys.argv[1] == "--batch":
        jobs = []
        for arg in sys.argv[2:]:
            jobs += build_htmls(int(arg))
        json.dump(jobs, io.open("/tmp/cardjobs.json", "w"), ensure_ascii=False)
        print("jobs", len(jobs))
        return
    n = int(sys.argv[1])
    data_path = sys.argv[3] if len(sys.argv) > 3 else None
    if not data_path:
        import glob
        cands = sorted(glob.glob("/downloads/lesson%d-deep*.json" % n), key=os.path.getmtime)
        data_path = cands[-1]
    d = json.load(io.open(data_path, encoding="utf-8"))
    nn = "%02d" % n
    css = CSS.replace("%(fonts)s",FONTS).replace("%(root)s",ROOT).replace("%(w)d","1080").replace("%(h)d","1080")
    title, titleEn = d.get("title", ""), d.get("titleEn", "")
    tsize = 62 if len(title) < 42 else 52
    esize = 24 if len(titleEn) < 70 else 21
    art_path = os.path.join(SIRA, "images", "lesson-%s.jpg" % nn)
    if not os.path.exists(art_path):
        art_path = os.path.join(SIRA, "lesson-%s" % nn, "card.jpg")
    art = '<img src="file://%s" alt="">' % art_path if os.path.exists(art_path) else ""
    lesson_html = LESSON % dict(css=css, title=title, titleEn=titleEn, subtitle=d.get("subtitle", ""),
                                tsize=tsize, esize=esize, art=art)
    out1 = os.path.join(SIRA, "lesson-%s" % nn, "card.jpg")
    render(lesson_html, 1080, 1080, out1)

    bullets = "".join('<div><div class="p">• %s</div></div>' % t for t in (d.get("tarbiya") or [])[:3])
    qs = "".join('<div><div class="p">• %s</div><div class="pe">%s</div></div>' % (q.get("q", ""), q.get("qEn", ""))
                 for q in (d.get("mindq") or [])[:2])
    css2 = CSS.replace("%(fonts)s",FONTS).replace("%(root)s",ROOT).replace("%(w)d","1080").replace("%(h)d","1350")
    parent_html = PARENT % dict(css=css2, title=title, titleEn=titleEn, subtitle=d.get("subtitle", ""),
                                parentCard=d.get("parentCard", ""), parentCardEn=d.get("parentCardEn", ""),
                                bullets=bullets, questions=qs)
    out2 = os.path.join(SIRA, "lesson-%s" % nn, "parent-card.jpg")
    render(parent_html, 1080, 1350, out2)
    print(out1)
    print(out2)


if __name__ == "__main__":
    main()
