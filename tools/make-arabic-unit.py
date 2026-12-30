#!/usr/bin/env python3
"""Render one Arabic-for-Children unit page from a JSON unit file.

    python3 tools/make-arabic-unit.py data/arabic-units/g1u1.json \
        --out arabic/children/unit-1/index.html

    # design preview (noindex, banner on top)
    python3 tools/make-arabic-unit.py data/arabic-units/g1u1.json \
        --out arabic/children/preview/unit-1/index.html --preview

The page chrome (header, footer, pages.css, fonts) is the Learn Arabic chrome,
so a unit looks like the rest of the Arabic course. Interface labels are
English; the lesson body is Arabic with a Latin transliteration and an English
line, exactly like the adult course. Every item that has an "audio" file gets
its own play button; an item without one shows no button at all.
"""

import argparse
import html
import json
import os
import sys

AUDIO_DIR = "/assets/arabic/audio/"

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title}</title>
<meta name="description" content="{description}">
{robots}<link rel="canonical" href="https://mohamedrefaei.com{canonical}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-180-v2.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="ELREFAEI">
<meta name="mobile-web-app-capable" content="yes">
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#092b24">
<link rel="stylesheet" href="/assets/pages.css">
<style>@font-face{{font-family:"Scheherazade New";src:url("/assets/fonts/scheherazade-new-400.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}}
@font-face{{font-family:"Scheherazade New";src:url("/assets/fonts/scheherazade-new-700.woff2") format("woff2");font-weight:700;font-style:normal;font-display:swap}}
</style>
<style>
main.unit{{max-width:900px;margin:0 auto;padding:26px 5% 90px}}
.crumb{{font-size:14px;color:#6b7a72;margin:0 0 10px}}
.crumb a{{color:#0b6b52;text-decoration:none;font-weight:bold}}
.u-title{{font-size:clamp(26px,5vw,38px);line-height:1.25;margin:0 0 4px}}
.u-title-ar{{display:block;font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:clamp(28px,6vw,40px);color:#0b6b52;direction:rtl;line-height:1.6;margin-top:2px}}
.u-topic{{font-size:17px;color:#5a6b62;margin:2px 0 12px;line-height:1.8}}
.u-topic .ar{{font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:22px;color:#0b6b52;direction:rtl;unicode-bidi:isolate}}
.u-intro{{background:#fffdf6;border:2px solid #e6dfc9;border-radius:14px;padding:14px 16px;margin:0 0 16px;font-size:16px;line-height:1.8;color:#3d4c45}}
.u-intro .ar{{display:block;font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:23px;color:#0b6b52;direction:rtl;text-align:right;line-height:1.9;margin-top:4px}}
.preview-note{{background:#f6efd9;border:2px solid #e0cf9c;border-radius:12px;padding:12px 14px;margin:0 0 16px;font-size:14px;line-height:1.7;color:#6d5c26}}
.chips{{display:flex;gap:8px;overflow-x:auto;padding:4px 0 12px;-webkit-overflow-scrolling:touch;scrollbar-width:thin}}
.chips a{{flex:0 0 auto;font-size:14px;font-weight:bold;color:#0b6b52;background:#eaf5ef;border:1px solid #cfe4d8;border-radius:999px;padding:7px 13px;text-decoration:none;white-space:nowrap}}
.chips a:hover{{background:#dcefe4}}
.sec{{margin:26px 0 0}}
.sec-h{{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;font-size:22px;color:#092b24;border-bottom:2px solid #e6dfc9;padding-bottom:6px;margin:0 0 4px}}
.sec-ar{{font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:26px;color:#d6ad58;direction:rtl;font-weight:400}}
.sec-intro{{font-size:15px;color:#5a6b62;margin:6px 0 12px;line-height:1.8}}
.item{{display:flex;gap:12px;align-items:flex-start;background:#fffdf6;border:2px solid #e6dfc9;border-radius:14px;padding:12px 14px;margin:0 0 10px}}
.item .body{{flex:1 1 auto;min-width:0}}
.item .ar{{font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:clamp(26px,6vw,34px);line-height:1.9;color:#092b24;direction:rtl;text-align:right;margin:0}}
.item .tl{{font-size:15px;color:#7a6a3e;font-style:italic;margin:4px 0 0;line-height:1.6}}
.item .en{{font-size:16px;color:#3d4c45;margin:2px 0 0;line-height:1.7}}
.item .who{{display:inline-block;font-size:13px;font-weight:bold;color:#0b6b52;background:#eaf5ef;border-radius:999px;padding:2px 10px;margin:0 0 4px;font-family:"Scheherazade New","Amiri",serif;direction:rtl}}
.play{{flex:0 0 48px;width:48px;height:48px;border-radius:50%;border:0;background:#092b24;color:#d6ad58;font-size:18px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;margin-top:6px}}
.play:hover{{background:#0d3a30}}
.play.on{{background:#d6ad58;color:#092b24}}
.play:focus-visible{{outline:3px solid #d6ad58;outline-offset:2px}}
.item.plain{{display:block}}
.item.plain .en{{margin-top:0}}
.ask{{background:#eef6f1;border:2px solid #cfe4d8;border-radius:14px;padding:12px 14px;margin:0 0 10px}}
.ask .ar{{font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:clamp(24px,5vw,30px);direction:rtl;text-align:right;color:#092b24;line-height:1.9;margin:0}}
.ask .en{{font-size:16px;color:#3d4c45;margin:4px 0 0}}
.ask ul{{margin:6px 0 0;padding-inline-start:22px}}
.ask li{{font-family:"Scheherazade New","Amiri",serif;font-size:22px;direction:rtl;text-align:right;line-height:1.8;color:#0b6b52}}
.empty{{color:#6b7a72;background:#fffdf6;border:2px dashed #e6dfc9;border-radius:12px;padding:14px;font-size:15px;text-align:center}}
.dl-card{{margin:30px 0 0;padding:18px 16px 16px;background:#fffdf6;border:2px solid #e6dfc9;border-radius:14px;text-align:center}}
.dl-btn{{max-width:100%;text-align:center;justify-content:center;flex-wrap:wrap}}
.dl-ico{{font-size:20px;line-height:1}}
.dl-lbl{{display:block}}
.dl-ar{{display:block;font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:22px;line-height:1.5;font-weight:400;margin-top:2px;direction:rtl}}
.dl-note{{font-size:14px;color:#6b7a72;margin:10px 0 0;line-height:1.7}}
@media(max-width:640px){{
  main.unit{{padding:18px 4% 80px}}
  .item{{padding:10px 12px;gap:10px}}
  .play{{flex:0 0 44px;width:44px;height:44px}}
}}
@media(min-width:760px){{ .chips{{flex-wrap:wrap;overflow:visible}} .item .ar{{font-size:34px}} }}
</style>
<script defer src="/assets/pages.js"></script>
<script defer src="/assets/pwa.js"></script>
<style id="rtl-fix">html{{overflow-x:hidden;background:#092b24;scrollbar-width:thin;scrollbar-color:#d6ad58 #092b24}}body{{overflow-x:hidden}}::-webkit-scrollbar{{width:10px;height:10px}}::-webkit-scrollbar-track{{background:#092b24}}::-webkit-scrollbar-thumb{{background:#d6ad58;border-radius:8px}}::-webkit-scrollbar-corner{{background:#092b24}}header,header.site{{width:100%;max-width:none}}</style></head>
<body>
<header>
  <a class="logo" href="/#home" aria-label="Imam Mohamed Refaei - home">
    <img class="logo-mark" src="/assets/logo-mark.webp" alt="" width="512" height="512">
    <span class="logo-text"><span class="lg-name">Imam Mohamed Refaei</span></span>
  </a>
  <nav>
    <a href="/#lessons" data-en="Lessons" data-ar="الدروس">Lessons</a>
    <a href="/board" data-en="Board" data-ar="السبورة">Board</a>
    <a href="/read" data-en="Learn to Read" data-ar="تعلّم القراءة">Learn to Read</a>
    <a href="/arabic" data-en="Learn Arabic" data-ar="تعلّم العربية">Learn Arabic</a>
    <a href="/games" data-en="Games" data-ar="الألعاب">Games</a>
    <a href="/questions" data-en="Questions" data-ar="الأسئلة الإسلامية">Questions</a>
    <a href="/#contact" data-en="Contact" data-ar="تواصل">Contact</a>
    <button class="lang-btn" id="langBtn" onclick="toggleLang()">العربية</button>
  </nav>
</header>
"""

FOOT = """<footer>
  <p>&copy; 2026 Imam Mohamed Refaei. All Rights Reserved.</p>
  <p>Imam Mohamed Refaei &middot; Islamic Knowledge &amp; Education</p>
  <p><a href="mailto:contact@mohamedrefaei.com">contact@mohamedrefaei.com</a></p>
</footer>
<script defer src="/assets/header-hide.js"></script>
<script src="/assets/header-nav.js" defer></script>
<script src="/assets/install-app.js" defer></script>
<script>
(function(){{
  var audio = document.getElementById("unit-audio");
  var current = null;
  function reset(){{
    if (current) {{ current.classList.remove("on"); current.setAttribute("aria-pressed","false"); current.textContent = "\\u25B6"; current = null; }}
  }}
  document.addEventListener("click", function(e){{
    var b = e.target.closest ? e.target.closest("button.play") : null;
    if (!b) return;
    e.preventDefault();
    if (b === current) {{ audio.pause(); reset(); return; }}
    var wasCurrent = current;
    reset();
    if (wasCurrent === b) return;
    audio.src = b.getAttribute("data-src");
    audio.play().then(function(){{
      current = b; b.classList.add("on"); b.setAttribute("aria-pressed","true"); b.textContent = "\\u2016";
    }}).catch(function(){{ reset(); }});
  }});
  audio.addEventListener("ended", reset);
  audio.addEventListener("pause", function(){{ if (!audio.ended) return; reset(); }});
}})();
</script>
</body>
</html>
"""


def esc(value):
    return html.escape(value or "", quote=True)


def render_item(item, audio_dir):
    kind = item.get("kind", "word")
    ar = item.get("ar", "")
    tl = item.get("tl", "")
    en = item.get("en", "")
    audio = item.get("audio")

    if kind in ("note", "write", "play"):
        body = ['<div class="item plain">']
        if ar:
            body.append('<p class="ar" lang="ar" dir="rtl">%s</p>' % esc(ar))
        if tl:
            body.append('<p class="tl" dir="ltr">%s</p>' % esc(tl))
        if en:
            body.append('<p class="en">%s</p>' % esc(en))
        body.append("</div>")
        return "".join(body)

    if kind == "ask":
        out = ['<div class="ask">']
        if ar:
            out.append('<p class="ar" lang="ar" dir="rtl">%s</p>' % esc(ar))
        if en:
            out.append('<p class="en">%s</p>' % esc(en))
        answers = item.get("answers") or []
        if answers:
            out.append("<ul>")
            for a in answers:
                out.append("<li>%s</li>" % esc(a))
            out.append("</ul>")
        out.append("</div>")
        return "".join(out)

    out = ['<div class="item">']
    if audio and (audio_dir is None or os.path.exists(os.path.join(audio_dir, audio))):
        out.append(
            '<button class="play" type="button" aria-pressed="false" aria-label="Play" data-src="%s%s">&#9654;</button>'
            % (AUDIO_DIR, esc(audio))
        )
    out.append('<div class="body">')
    who = item.get("who")
    if who:
        out.append('<span class="who" lang="ar" dir="rtl">%s</span>' % esc(who))
    if ar:
        out.append('<p class="ar" lang="ar" dir="rtl">%s</p>' % esc(ar))
    if tl:
        out.append('<p class="tl" dir="ltr">%s</p>' % esc(tl))
    if en:
        out.append('<p class="en">%s</p>' % esc(en))
    out.append("</div></div>")
    return "".join(out)


def render_pdf(unit):
    """The download card at the end of the unit: the unit's own PDF, hosted on the site."""
    pdf = unit.get("pdf") or {}
    href = pdf.get("file")
    if not href:
        return ""
    name = pdf.get("name") or "unit.pdf"
    pages = pdf.get("pages")
    ar = pdf.get("labelAr") or "\u062d\u064e\u0645\u0650\u0651\u0644\u0652 \u062f\u064e\u0631\u0652\u0633\u064e \u0627\u0644\u0648\u064e\u062d\u0652\u062f\u064e\u0629\u0650 PDF"
    note = "The whole unit in one file"
    if pages:
        note += ", %d pages" % pages
    note += "."
    return ('<div class="dl-card">'
            '<a class="btn gold dl-btn" href="%s" download="%s">'
            '<span class="dl-ico" aria-hidden="true">&#11015;</span>'
            '<span><span class="dl-lbl">Download the lesson PDF</span>'
            '<span class="dl-ar" lang="ar" dir="rtl">%s</span></span>'
            '</a>'
            '<p class="dl-note">%s</p>'
            '</div>\n' % (esc(href), esc(name), ar, esc(note)))


def render(unit, canonical, preview, audio_dir):
    number = unit.get("unit")
    title_en = unit.get("titleEn") or "Unit %s" % number
    title_ar = unit.get("titleAr", "")
    topic_en = unit.get("topicEn", "")
    topic_ar = unit.get("topicAr", "")
    page_title = "%s — Arabic for Children" % title_en
    description = (topic_en or title_en) + " — Arabic for Children, Imam Mohamed Refaei."

    parts = [HEAD.format(
        title=esc(page_title),
        description=esc(description),
        robots='<meta name="robots" content="noindex,nofollow">\n' if preview else "",
        canonical=canonical,
    )]
    parts.append('<main class="unit">\n')
    parts.append('<p class="crumb"><a href="/arabic">Learn Arabic</a> &rsaquo; '
                 '<a href="/arabic/children/">Arabic for Children</a></p>\n')
    if preview:
        parts.append('<div class="preview-note"><b>Design preview.</b> The layout and the audio player are '
                     'final; the unit content is still being written and lands here section by section. '
                     'This page is not linked and search engines are told to skip it.</div>\n')
    parts.append('<h1 class="u-title">%s%s</h1>\n' % (
        esc(title_en),
        '<span class="u-title-ar" lang="ar" dir="rtl">%s</span>' % esc(title_ar) if title_ar else "",
    ))
    if topic_en or topic_ar:
        topic = esc(topic_en)
        if topic_ar:
            topic += (' &middot; <span class="ar" lang="ar" dir="rtl">%s</span>' % esc(topic_ar)) if topic else (
                '<span class="ar" lang="ar" dir="rtl">%s</span>' % esc(topic_ar))
        parts.append('<p class="u-topic">%s</p>\n' % topic)
    intro_en = unit.get("introEn")
    intro_ar = unit.get("introAr")
    if intro_en or intro_ar:
        box = ['<div class="u-intro">']
        if intro_en:
            box.append("<div>%s</div>" % esc(intro_en))
        if intro_ar:
            box.append('<span class="ar" lang="ar" dir="rtl">%s</span>' % esc(intro_ar))
        box.append("</div>\n")
        parts.append("".join(box))

    sections = unit.get("sections") or []
    if sections:
        chips = ['<nav class="chips" aria-label="Unit sections">']
        for sec in sections:
            chips.append('<a href="#%s">%s</a>' % (esc(sec.get("key", "")), esc(sec.get("en", ""))))
        chips.append("</nav>\n")
        parts.append("".join(chips))

    for sec in sections:
        key = sec.get("key", "")
        parts.append('<section class="sec" id="%s">\n' % esc(key))
        head = esc(sec.get("en", ""))
        if sec.get("ar"):
            head += '<span class="sec-ar" lang="ar" dir="rtl">%s</span>' % esc(sec["ar"])
        parts.append('<h2 class="sec-h">%s</h2>\n' % head)
        intro = sec.get("introEn")
        if intro:
            parts.append('<p class="sec-intro">%s</p>\n' % esc(intro))
        items = sec.get("items") or []
        if items:
            for item in items:
                parts.append(render_item(item, audio_dir))
                parts.append("\n")
        else:
            parts.append('<div class="empty">This part is still being written.</div>\n')
        parts.append("</section>\n")

    parts.append(render_pdf(unit))
    parts.append('<audio id="unit-audio" preload="none"></audio>\n')
    parts.append("</main>\n")
    parts.append(FOOT)
    return "".join(parts)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("unit_json")
    ap.add_argument("--out", required=True)
    ap.add_argument("--canonical", default=None)
    ap.add_argument("--preview", action="store_true")
    ap.add_argument("--audio-dir", default=None,
                    help="Folder holding assets/arabic/audio; when given, items whose "
                         "file is missing get no play button.")
    args = ap.parse_args()

    with open(args.unit_json, encoding="utf-8") as fh:
        unit = json.load(fh)

    canonical = args.canonical
    if not canonical:
        slug = os.path.dirname(args.out).replace(os.sep, "/")
        canonical = "/" + slug.strip("/") + "/"

    page = render(unit, canonical, args.preview, args.audio_dir)
    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as fh:
        fh.write(page)
    print("wrote %s (%d bytes, %d sections, %d items)" % (
        args.out, len(page.encode("utf-8")), len(unit.get("sections") or []),
        sum(len(s.get("items") or []) for s in unit.get("sections") or [])))
    return 0


if __name__ == "__main__":
    sys.exit(main())
