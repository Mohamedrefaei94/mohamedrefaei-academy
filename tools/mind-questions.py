#!/usr/bin/env python3
"""Add «أسئلة عقلية / Questions the mind asks» to a seerah lesson page.

The lesson build writes the questions into the page as data, and this script turns
them into the section the sheikh asked for: after the parent's card (the lesson
summary) and before the references, Arabic line first and the English under it, the
reference kept hidden. No data means no section: an empty block never shows.

Contract — the lesson page carries:

  <script type="application/json" id="mind-questions">
  [{"q_ar": "...", "q_en": "...", "a_ar": "...", "a_en": "...", "ref": "..."}]
  </script>

  python3 tools/mind-questions.py                # report only
  python3 tools/mind-questions.py --write        # rewrite every lesson page
  python3 tools/mind-questions.py --write lesson-01 ...
"""
import glob
import html
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIRA = os.path.join(ROOT, "islamic", "sira")

CSS = """<style id="mind-css">
.mind{margin:26px 0 10px;border:1px solid #e3ddcd;border-radius:14px;background:#fbfaf6;padding:6px 16px 12px}
.mind h2.mindh{margin:10px 0 4px;font-size:20px;color:#092b24;border:0;padding:0}
.mind h2.mindh .ar-lbl{display:block;font-family:"Scheherazade New",serif;font-size:23px;color:#092b24}
.mind h2.mindh .en-lbl{display:block;font:700 14px/1.5 Arial,sans-serif;color:#8a7b52;letter-spacing:.4px;text-transform:uppercase;margin-top:2px}
.mind ol.mindlist{list-style:none;margin:6px 0 0;padding:0;counter-reset:mq}
.mind ol.mindlist>li{counter-increment:mq;position:relative;padding:14px 0 12px 0;border-top:1px solid #e9e3d6}
.mind ol.mindlist>li:first-child{border-top:0}
.mind ol.mindlist>li:before{content:counter(mq);position:absolute;top:14px;inset-inline-start:0;width:26px;height:26px;border-radius:50%;background:#092b24;color:#fff;font:700 14px/26px Arial,sans-serif;text-align:center}
.mind ol.mindlist>li>*{margin-inline-start:38px;margin-left:0}
.mind .q-ar,.mind .a-ar{font-family:"Scheherazade New",serif;font-size:20px;line-height:1.95;direction:rtl;text-align:right;margin:0 0 2px}
.mind .q-ar{color:#092b24}
.mind .a-ar{color:#3c4a45}
.mind .q-en,.mind .a-en{font:400 14px/1.6 Arial,sans-serif;color:#4a5a54;margin:0 0 8px;direction:ltr;text-align:left}
.mind .a-en{color:#6a7a74}
.mind .mref{display:none}
.mind .saw{white-space:nowrap;display:inline-block}
</style>"""


SAW = "صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ"
SAW_ALT = "صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ"


def protect(text):
    """«صلى الله عليه وسلم» stays on one line, glued to the word before it."""
    t = html.escape(text)
    for form in (SAW, SAW_ALT):
        if form in t:
            t = t.replace(" " + form, "&nbsp;<span class=\"saw\">" + form + "</span>")
            t = t.replace(form, "<span class=\"saw\">" + form + "</span>")
    return t


def build_section(items):
    rows = []
    for it in items:
        q_ar = (it.get("q_ar") or "").strip()
        q_en = (it.get("q_en") or "").strip()
        a_ar = (it.get("a_ar") or "").strip()
        a_en = (it.get("a_en") or "").strip()
        if not (q_ar or q_en):
            continue
        ref = (it.get("ref") or "").strip()
        parts = ["<li>"]
        if q_ar:
            parts.append('<p class="q-ar" lang="ar" dir="rtl">%s</p>' % protect(q_ar))
        if q_en:
            parts.append('<p class="q-en" dir="ltr">%s</p>' % protect(q_en))
        if a_ar:
            parts.append('<p class="a-ar" lang="ar" dir="rtl">%s</p>' % protect(a_ar))
        if a_en:
            parts.append('<p class="a-en" dir="ltr">%s</p>' % protect(a_en))
        if ref:
            parts.append('<span class="mref" hidden>%s</span>' % html.escape(ref))
        parts.append("</li>")
        rows.append("".join(parts))
    if not rows:
        return ""
    return ('<section class="mind" id="mind"><h2 class="mindh">'
            '<span class="ar-lbl">أَسْئِلَةٌ عَقْلِيَّة</span>'
            '<span class="en-lbl">Questions the mind asks</span></h2>'
            '<ol class="mindlist">%s</ol></section>' % "".join(rows))


def place(s, section):
    """After the parent's card (the lesson summary), before the references."""
    s = re.sub(r'<section class="mind" id="mind">.*?</section>', "", s, flags=re.S)
    if not section:
        return s
    m = re.search(r'<h2><span class="ar-lbl">الْمَرَاجِعُ', s)
    if m:
        return s[:m.start()] + section + "\n" + s[m.start():]
    m = re.search(r"<h2[^>]*>\s*<span class=\"ar-lbl\">[^<]*المراجع", s)
    if m:
        return s[:m.start()] + section + "\n" + s[m.start():]
    # no references block: put it after the parent's card, else at the end of the block
    m = re.search(r'<section class="pcard".*?</section>', s, flags=re.S)
    if m:
        return s[:m.end()] + "\n" + section + s[m.end():]
    return s.replace("</body>", section + "\n</body>", 1)


def with_css(s):
    s = re.sub(r'<style id="mind-css">.*?</style>', "", s, flags=re.S)
    return s.replace("</head>", CSS + "\n</head>", 1)


def process(path, write):
    s = io.open(path, encoding="utf-8").read()
    raw = None
    m = re.search(r'<script type="application/json" id="mind-questions">(.*?)</script>', s, flags=re.S)
    if m:
        try:
            raw = json.loads(m.group(1))
        except Exception as e:
            print("  bad json in", path, e)
            raw = []
    if raw is None:
        # no data: keep a section the build already wrote, otherwise leave the page alone
        pre = re.search(r'<section class="mind" id="mind">.*?</section>', s, flags=re.S)
        section = pre.group(0) if pre else ""
    else:
        section = build_section(raw)
    out = with_css(place(s, section))
    changed = out != s
    if write and changed:
        io.open(path, "w", encoding="utf-8").write(out)
    return len(raw or []), bool(section), changed


def main():
    write = "--write" in sys.argv
    names = [a for a in sys.argv[1:] if not a.startswith("--")]
    if names:
        pages = [os.path.join(SIRA, n, "index.html") for n in names]
    else:
        pages = sorted(glob.glob(os.path.join(SIRA, "lesson-*", "index.html")))
    shown = 0
    for p in pages:
        if not os.path.exists(p):
            print("missing", p)
            continue
        n, has, changed = process(p, write)
        if has:
            shown += 1
        print("%s data=%d section=%s%s" % (os.path.relpath(p, ROOT), n, "yes" if has else "no",
                                           " (updated)" if changed and write else ""))
    print("pages: %d | with questions: %d | %s" % (len(pages), shown, "written" if write else "report only"))


if __name__ == "__main__":
    main()
