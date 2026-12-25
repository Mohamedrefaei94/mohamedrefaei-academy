#!/usr/bin/env python3
"""Build a designed A4 PDF for one Arabic lesson.

The PDF is generated from the same lesson JSON the lesson page renders:
  python3 tools/build-lesson-pdf.py a1-01 [more ids...]
  python3 tools/build-lesson-pdf.py --all

Output: assets/arabic/pdf/<id>.pdf
"""
import json, os, sys, html, subprocess, time, base64, urllib.request, re, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AR = os.path.join(ROOT, "assets", "arabic")
OUT = os.path.join(AR, "pdf")
FONTS = os.path.join(ROOT, "assets", "fonts")

NAVY = "#1b2a6b"
GREEN = "#12793c"
GOLD = "#e0a63c"
PINK = "#e85d9b"
BLUE = "#2e5fa3"
PAPER = "#fdfae6"
TEAL = "#d9f0ec"
CREAM = "#fbeecb"

SERIES_AR = "تَعَلُّمُ اللُّغَةِ العَرَبِيَّةِ"
SERIES_EN = "Learn Arabic"
SITE = "mohamedrefaei.com"
LINKTREE = "linktr.ee/Imammohamedrefaei"
WHATSAPP = "https://wa.me/201111941145"
SHARE_EN = "Sharing is caring. Feel free to pass this file on."
DUA_AR = "نَسْأَلُ اللَّهَ أَنْ يَنْفَعَ بِهِ"
DUA_EN = "May Allah make it of benefit."


def esc(s):
    return html.escape(s or "", quote=True)


def font_css():
    def b64(name):
        with open(os.path.join(FONTS, name), "rb") as fh:
            return base64.b64encode(fh.read()).decode()
    return """
@font-face{font-family:'Scheherazade';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:400}
@font-face{font-family:'Scheherazade';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:700}
@font-face{font-family:'AmiriQuran';src:url(data:font/woff2;base64,%s) format('woff2')}
""" % (b64("scheherazade-new-400.woff2"), b64("scheherazade-new-700.woff2"), b64("amiri-quran-400.woff2"))


def load_levels():
    idx = json.load(open(os.path.join(AR, "index.json"), encoding="utf-8"))
    out = []
    for lvl in idx["levels"]:
        data = json.load(open(os.path.join(AR, lvl["file"]), encoding="utf-8"))
        out.append((lvl, data))
    return out


def word_count(lesson):
    """Words taught in this lesson: its vocabulary cards (both lists)."""
    return len(lesson.get("vocab") or []) + len(lesson.get("extra_vocab") or [])


def running_total(levels, lesson_id):
    total = 0
    for lvl, data in levels:
        for ls in data["lessons"]:
            total += word_count(ls)
            if ls["id"] == lesson_id:
                return total
    return total


def bi(ar, en, cls=""):
    s = '<div class="bi %s">' % cls
    if ar:
        s += '<div class="ar-line">%s</div>' % esc(ar)
    if en:
        s += '<div class="en-line">%s</div>' % esc(en)
    return s + "</div>"


def source_line(item):
    """Small «المصدر · Source» line that is itself a clickable link to the exact page."""
    src = (item or {}).get("source")
    if isinstance(src, str) and src.strip():
        src = {"url": src.strip()}
    if not isinstance(src, dict):
        return ""
    url = (src.get("url") or "").strip()
    if not url:
        return ""
    ar = src.get("ar") or "المصدر"
    en = src.get("en") or "Source"
    return '<div class="src"><a href="%s">%s · %s</a></div>' % (esc(url), esc(ar), esc(en))


def pick(o, key):
    if not o:
        return ""
    if isinstance(o, str):
        return o
    if isinstance(o, dict):
        return o.get(key) or ""
    return ""


def words_grid(items):
    """Two cards per row, each row kept whole so a row never splits across pages."""
    out = ['<div class="wgrid">']
    for i in range(0, len(items), 2):
        out.append('<div class="wrow">')
        for w in items[i:i + 2]:
            out.append('<div class="wcard"><div class="w-ar">%s</div>%s<div class="w-en">%s</div></div>' % (
                esc(w.get("ar")), ('<div class="w-pr">%s</div>' % esc(w.get("pron"))) if w.get("pron") else "",
                esc(w.get("en"))))
        out.append("</div>")
    out.append("</div>")
    return "".join(out)


def lines_block(lines):
    out = ['<div class="lines">']
    for l in lines or []:
        out.append(bi(pick(l, "ar"), pick(l, "en")))
        if isinstance(l, dict) and l.get("source"):
            out.append(source_line(l))
    out.append("</div>")
    return "".join(out)


def read_block(item, lines_key):
    out = ['<div class="card">']
    if item.get("title"):
        out.append('<div class="card-title">%s</div>' % esc(pick(item["title"], "ar") or pick(item["title"], "en")))
        if isinstance(item["title"], dict) and item["title"].get("en") and item["title"].get("ar"):
            out.append('<div class="card-sub">%s</div>' % esc(item["title"]["en"]))
    out.append(lines_block(item.get(lines_key) or item.get("text") or []))
    out.append(source_line(item))
    if item.get("takeaway"):
        out.append('<div class="takeaway">%s</div>' % bi(pick(item["takeaway"], "ar"), pick(item["takeaway"], "en")))
    out.append("</div>")
    return "".join(out)


def exercise_block(x, i):
    out = ['<div class="qbox">']
    p = x.get("prompt")
    out.append('<div class="qnum">%d</div>' % (i + 1))
    out.append('<div class="qbody">')
    out.append(bi(pick(p, "ar"), pick(p, "en"), "prompt"))
    opts = x.get("options") or []
    if opts:
        out.append('<div class="opts">')
        for o in opts:
            out.append('<div class="opt">%s</div>' % esc(o))
        out.append("</div>")
    pairs = x.get("pairs") or []
    if pairs:
        out.append('<div class="pairs">')
        for pr in pairs:
            out.append('<div class="pair"><span class="p-ar">%s</span><span class="p-en">%s</span></div>' % (esc(pr.get("ar", "")), esc(pr.get("en", ""))))
        out.append('</div>')
    ans = x.get("answer")
    ans_txt = ans if isinstance(ans, str) else pick(ans, "ar")
    if ans_txt:
        out.append('<div class="answer"><span class="alabel">Answer</span> <span class="aval">%s</span></div>' % esc(ans_txt))
    out.append("</div></div>")
    return "".join(out)


def practice_block(p, i):
    out = ['<div class="qbox">']
    out.append('<div class="qnum">%d</div>' % (i + 1))
    out.append('<div class="qbody">')
    pr = p.get("task") or p.get("prompt") or p
    out.append(bi(pick(pr, "ar"), pick(pr, "en"), "prompt"))
    ans = p.get("answer") or p.get("model") or p.get("modelAnswer")
    if ans:
        out.append('<div class="answer"><span class="alabel">Answer</span> <span class="aval">%s</span></div>' % esc(pick(ans, "ar") if isinstance(ans, dict) else ans))
    out.append("</div></div>")
    return "".join(out)


def mistake_block(m):
    out = ['<div class="mistake">']
    if m.get("wrong"):
        out.append('<div class="m-wrong">✕ %s</div>' % esc(m["wrong"]))
    if m.get("right"):
        out.append('<div class="m-right">✓ %s</div>' % esc(m["right"]))
    note = m.get("note") or m.get("why") or m.get("reason")
    if note:
        out.append(bi(pick(note, "ar"), pick(note, "en"), "m-note"))
    out.append("</div>")
    return "".join(out)


def section(num, ar, en, body, sid):
    return """
<section class="sec" id="%(sid)s">
  <div class="sec-head"><span class="sec-en">%(en)s</span><span class="sec-ar">%(ar)s</span></div>
  %(body)s
</section>""" % dict(num=num, ar=esc(ar), en=esc(en), body=body, sid=sid)


def build_html(lesson, level, total_words, lesson_words, lesson_no, photo=None):
    T = lesson.get("title") or {}
    title_ar, title_en = T.get("ar", ""), T.get("en", "")
    goal = lesson.get("goal") or {}
    lvl_ar = (level.get("title") or {}).get("ar", lesson.get("level", ""))
    lvl_en = (level.get("title") or {}).get("en", lesson.get("level", ""))
    lvl_code = lesson.get("level", "")

    core, addon = [], []

    if lesson.get("vocab"):
        core.append(section("1", "الكلمات", "Words", words_grid(lesson["vocab"]), "words"))
    al = lesson.get("alphabet")
    if al and al.get("items"):
        rows = "".join('<div class="al-cell"><span class="al-h">%s</span><span class="al-n">%s</span></div>' % (esc(i.get("ar")), esc(i.get("pron") or i.get("name") or "")) for i in al["items"])
        body = '<div class="alphabet">%s</div>' % rows
        if al.get("note"):
            body += bi(pick(al["note"], "ar"), pick(al["note"], "en"), "note")
        core.append(section("2", "الحروف", "The letters", body, "letters"))
    if lesson.get("context"):
        core.append(section("3", "الكلمات في جُمل", "The words in sentences", lines_block(lesson["context"]), "context"))
    rule = lesson.get("rule") or {}
    if rule:
        body = ""
        if rule.get("title"):
            body += '<div class="rule-title">%s</div>' % esc(pick(rule["title"], "ar"))
            if isinstance(rule["title"], dict) and rule["title"].get("en"):
                body += '<div class="rule-sub">%s</div>' % esc(rule["title"]["en"])
        if rule.get("explanation"):
            body += bi(pick(rule["explanation"], "ar"), pick(rule["explanation"], "en"))
        if rule.get("examples"):
            body += lines_block(rule["examples"])
        core.append(section("4", "القاعدة", "The rule", body, "rule"))
    if lesson.get("dialogue"):
        core.append(section("5", "حوارات", "Dialogues", "".join(read_block(d, "lines") for d in lesson["dialogue"]), "dialogues"))
    if lesson.get("reading"):
        core.append(section("6", "قراءة", "Reading", "".join(read_block(d, "text") for d in lesson["reading"]), "reading"))
    if lesson.get("sayOutLoud"):
        core.append(section("7", "قولها بصوت عالٍ", "Say it out loud", lines_block(lesson["sayOutLoud"]), "say"))
    if lesson.get("exercises"):
        core.append(section("8", "تمرين", "Practise", "".join(exercise_block(x, i) for i, x in enumerate(lesson["exercises"])), "exercises"))
    rw = (lesson.get("review") or {}).get("words") or []
    if rw:
        core.append(section("9", "مراجعة", "Review", words_grid(rw), "review"))
    q = lesson.get("quran") or {}
    if q.get("ar"):
        cap = (q.get("surah") or "") + (" · " + q["ref"] if q.get("ref") else "")
        core.append(section("10", "من القرآن", "From the Quran",
                            '<div class="ayah"><div class="ayah-txt">﴿ %s ﴾</div><div class="ayah-cap">%s</div>%s</div>' % (
                                esc(q["ar"]), esc(cap), bi("", q.get("en", "")) + source_line(q)), "ayah"))

    rel = lesson.get("religious") or {}
    if rel:
        rel_words = rel.get("vocab") or rel.get("words") or rel.get("memorise") or []
        if rel_words:
            core.append(section("11", "مفردات للحفظ", "Words to memorise", words_grid(rel_words), "rel-vocab"))
        rel_body = rel.get("lesson") or rel.get("text") or rel.get("body") or rel.get("explanation")
        if rel_body:
            if isinstance(rel_body, list):
                body_html = lines_block(rel_body)
            elif isinstance(rel_body, dict):
                body_html = bi(pick(rel_body, "ar"), pick(rel_body, "en"))
            else:
                body_html = '<div class="bi"><div class="ar-line">%s</div></div>' % esc(str(rel_body))
            _rt = rel.get("title") or {}
            core.append(section("12", _rt.get("ar") or "الدرس الديني", _rt.get("en") or "The religious lesson", body_html + source_line(rel), "rel-lesson"))
        rel_q = rel.get("questions") or []
        if rel_q:
            core.append(section("13", "أسئلة الدرس الديني", "Religious lesson questions",
                                "".join(exercise_block(x, i) for i, x in enumerate(rel_q)), "rel-questions"))

    if lesson.get("stories"):
        addon.append(section("", "قصص", "Stories", "".join(read_block(d, "lines") for d in lesson["stories"]), "stories"))
    if lesson.get("extra_vocab"):
        addon.append(section("", "كلمات إضافية", "More words", words_grid(lesson["extra_vocab"]), "extra"))
    if lesson.get("practice"):
        addon.append(section("", "تطبيق", "Practice", "".join(practice_block(p, i) for i, p in enumerate(lesson["practice"])), "practice"))
    if lesson.get("mistakes"):
        addon.append(section("", "أخطاء شائعة", "Common mistakes", "".join(mistake_block(m) for m in lesson["mistakes"]), "mistakes"))

    have = "".join(core) + "".join(addon)
    index_items = []
    for sid, ar, en in (("words", "الكلمات", "Words"), ("letters", "الحروف", "The letters"),
                        ("context", "الكلمات في جُمل", "The words in sentences"), ("rule", "القاعدة", "The rule"),
                        ("dialogues", "حوارات", "Dialogues"), ("reading", "قراءة", "Reading"),
                        ("say", "قولها بصوت عالٍ", "Say it out loud"), ("exercises", "تمرين", "Practise"),
                        ("review", "مراجعة", "Review"), ("ayah", "من القرآن", "From the Quran"),
                        ("stories", "قصص", "Stories"), ("extra", "كلمات إضافية", "More words"),
                        ("practice", "تطبيق", "Practice"), ("mistakes", "أخطاء شائعة", "Common mistakes"),
                        ("rel-vocab", "مفردات للحفظ", "Words to memorise"),
                        ("rel-lesson", "الدرس الديني", "The religious lesson"),
                        ("rel-questions", "أسئلة الدرس الديني", "Religious lesson questions")):
        if ('id="%s"' % sid) in have:
            index_items.append('<li><a href="#%s"><span class="ix-ar">%s</span><span class="ix-en">%s</span><span class="ix-dots"></span><span class="ix-pg"></span></a></li>' % (sid, esc(ar), esc(en)))

    n_ix = len(index_items)
    per = n_ix if n_ix <= 10 else 10
    chunks = [index_items[i:i + per] for i in range(0, n_ix, per)] or [[]]
    idx_sheets = ""
    for ci, ch in enumerate(chunks):
        idx_sheets += '''
<div class="sheet">
  <div class="sh-top"><div class="tag">%(series_ar)s <span class="sep">\u00b7</span> %(series_en)s</div><div class="line"></div></div>
  <div class="sh-body index"><h2>Index \u00b7 \u0627\u0644\u0641\u0647\u0631\u0633</h2><ul>%(items)s</ul></div>
  <div class="sh-bot"><div class="line"></div><div class="pnum"></div></div>
</div>''' % dict(series_ar=esc(SERIES_AR), series_en=esc(SERIES_EN), items="".join(ch))
    photo_html = '<img class="photo" src="%s" alt="Imam Mohamed Refaei">' % photo if photo else '<div class="photo placeholder"></div>'
    covers = pick(goal, "en") or ""
    if not covers:
        lg = (level.get("goal") or {})
        covers = pick(lg, "en") or ""
    covers_ar = pick(goal, "ar") or ""

    doc = """<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>%(title_ar)s</title>
<style>%(fonts)s
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;background:%(paper)s;color:#22303a;font-family:Carlito,Arial,sans-serif}
.index{padding-top:10mm}
.anchor{display:block;height:0;margin:0;padding:0}
.sheet{width:210mm;height:296.6mm;position:relative;background:%(paper)s;display:flex;flex-direction:column;page-break-after:always;break-after:page;overflow:hidden}
.sheet:last-child{page-break-after:auto;break-after:auto}
.sh-top{height:20mm;flex:0 0 20mm;position:relative}
.sh-top .tag{position:absolute;top:0;right:15mm;background:%(green)s;color:#fff;padding:2.4mm 7mm;border-radius:0 0 0 3mm;font-size:11pt;font-weight:bold;direction:rtl}
.sh-top .line{position:absolute;left:0;right:0;bottom:0;height:1.6mm;background:%(pink)s}
.sh-body{flex:1 1 auto;min-height:0;padding:4mm 15mm 3mm;overflow:hidden;position:relative}
.sh-bot{height:18mm;flex:0 0 18mm;position:relative}
.sh-bot .line{position:absolute;top:1mm;left:15mm;right:15mm;height:.7mm;background:%(gold)s}
.sh-bot .pnum{position:absolute;top:6mm;left:50%%;margin-left:-4mm;width:8mm;height:8mm;border-radius:50%%;background:%(navy)s;color:#fff;font-size:9pt;line-height:8mm;text-align:center;font-family:Arial}
.sh-top .tag .sep{opacity:.75;font-weight:normal}
.ar,.ar-line,.sec-ar,.w-ar,.al-h,.ayah-txt,.rule-title,.card-title,.t-ar,.frame-ar{font-family:'Scheherazade',serif;direction:rtl}
.cover .sh-body{display:flex;flex-direction:column;align-items:center;padding-top:6mm}
.cframe{position:relative;width:100%%;border:1.1mm solid %(navy)s;border-radius:2mm;padding:9mm 11mm 8mm;display:flex;flex-direction:column;align-items:center;height:100%%}
.corner{position:absolute;width:6mm;height:6mm;background:%(pink)s;transform:rotate(45deg)}
.c1{top:-3mm;right:-3mm}.c2{top:-3mm;left:-3mm}.c3{bottom:-3mm;right:-3mm}.c4{bottom:-3mm;left:-3mm}
.series-ar{font-family:'Scheherazade',serif;font-size:36pt;color:%(navy)s;line-height:1.4;margin-top:4mm;text-align:center}
.series-en{font-size:13.5pt;font-weight:bold;letter-spacing:.16em;color:%(gold)s;margin:3mm 0 0}
.pill-lesson{background:%(pink)s;color:#fff;border-radius:3mm;padding:2.2mm 14mm;font-size:13pt;font-weight:bold;letter-spacing:.08em;margin:10mm 0 0}
.title-box{border:1mm solid %(gold)s;background:%(cream)s;border-radius:4mm;padding:5mm 10mm;margin:7mm 0 0;max-width:150mm;text-align:center}
.title-box .t-ar{font-size:34pt;color:%(navy)s;line-height:1.5}
.pill-en{background:%(blue)s;color:#fff;border-radius:3mm;padding:2.4mm 12mm;font-size:12pt;font-weight:bold;letter-spacing:.1em;margin:7mm 0 0;text-align:center}
.section-box{border:.9mm solid %(green)s;background:%(teal)s;border-radius:4mm;padding:3mm 10mm;margin:9mm 0 0;text-align:center;color:%(green)s;font-weight:bold;font-size:12pt;letter-spacing:.06em}
.section-box .ar{font-size:15pt;letter-spacing:0}
.cname{font-size:20pt;font-weight:bold;color:%(navy)s;margin:8mm 0 0}
.info{width:100%%;margin-top:7mm;border-top:.6mm solid %(gold)s;padding-top:5mm}
.info h3{font-size:12pt;color:%(green)s;margin:0 0 3mm;text-align:center;letter-spacing:.05em}
.info table{width:100%%;border-collapse:collapse;font-size:11.5pt}
.info td{padding:1.4mm 2mm;vertical-align:top;border-bottom:.3mm solid #efe6c8}
.info td.k{color:#6a6a5a;width:34%%}
.info td.v{color:%(navy)s;font-weight:bold}
.share{margin-top:auto;padding-top:5mm;color:#9a9a8c;font-size:11pt;text-align:center;direction:ltr}
.rule-gold{height:.8mm;background:%(gold)s;margin-top:6mm;width:100%%}
h2{font-size:20pt;color:%(navy)s;margin:0 0 4mm}
.index ul{list-style:none;padding:0;margin:0}
.index li{margin:0 0 2mm}
.index a{display:flex;align-items:baseline;gap:4mm;text-decoration:none;color:%(navy)s;font-size:12.5pt;padding:1.4mm 0;border-bottom:.3mm dotted #d8cfa8}
.ix-ar{font-family:'Scheherazade',serif;font-size:16pt;color:%(navy)s;min-width:60mm}
.ix-en{color:#6a6a5a;font-size:11.5pt}
.ix-dots{flex:1;border-bottom:.3mm dotted #d8cfa8;margin-bottom:1.4mm}
.ix-pg{color:#6a6a5a;font-size:11.5pt;min-width:8mm;text-align:left}
.sec{margin:0 0 7mm}
.sec-head{display:flex;align-items:center;justify-content:space-between;gap:6mm;background:%(navy)s;color:#fff;border-radius:3mm;padding:2.6mm 7mm;margin:0 0 4mm;page-break-after:avoid}
.sec-num{background:%(navy)s;color:#fff;border-radius:50%%;width:7mm;height:7mm;display:inline-flex;align-items:center;justify-content:center;font-size:10pt;flex:0 0 7mm}
.sec-ar{font-family:'Scheherazade',serif;font-size:19pt;color:#fff}
.sec-en{font-size:11.5pt;color:#fff;font-weight:bold;letter-spacing:.1em}
.wgrid{display:block}
.wrow{display:block;margin-bottom:4mm;break-inside:avoid;page-break-inside:avoid}
.wcard{border:.4mm solid #e6dcbb;border-radius:4mm;padding:3mm 4mm;width:calc(50%% - 2mm);display:inline-block;vertical-align:top;page-break-inside:avoid;break-inside:avoid;background:#fffdf3;margin-left:2mm}
.w-ar{font-size:26pt;color:%(navy)s;line-height:1.5}
.w-pr{font-size:10.5pt;color:#8a7a4e;direction:ltr;text-align:right;unicode-bidi:isolate}
.w-en{font-size:13pt;color:#22303a;direction:ltr;text-align:right;unicode-bidi:isolate}
.src{margin:1mm 0 0;text-align:left;direction:ltr}
.src a{color:#8a7a4e;font-size:9.5pt;text-decoration:none;border-bottom:.2mm dotted #c8b98a}
.bi{margin:0 0 2mm;padding-bottom:2mm;border-bottom:.25mm solid #e9dfbd;page-break-inside:avoid;break-inside:avoid}
.ar-line{font-size:23pt;color:#16233f;line-height:1.8}
.en-line{font-size:13.5pt;color:#4d5a55;margin-top:.4mm;direction:ltr;text-align:left}
.alphabet{display:block;margin-bottom:3mm}
.al-cell{border:.4mm solid #e6dcbb;border-radius:3mm;padding:2mm 3mm;min-width:22mm;text-align:center;background:#fffdf3;display:inline-block;vertical-align:top;margin:0 0 2.5mm 2.5mm;page-break-inside:avoid;break-inside:avoid}
.al-h{font-size:22pt;color:%(navy)s;display:block;line-height:1.4}
.al-n{font-size:9.5pt;color:#8a7a4e}
.card{border:.4mm solid #e6dcbb;border-radius:4mm;padding:4mm;margin-bottom:4mm;background:#fffdf3;page-break-inside:avoid;break-inside:avoid}
.card-title{font-size:20pt;color:%(navy)s}
.card-sub{font-size:11pt;color:#8a7a4e;margin-bottom:2mm}
.takeaway{background:%(teal)s;border-radius:3mm;padding:3mm;margin-top:2mm}
.rule-title{font-size:22pt;color:%(navy)s}
.rule-sub{font-size:12pt;color:#8a7a4e;margin-bottom:2mm}
.qbox{display:block;border:.4mm solid #e6dcbb;border-radius:4mm;padding:3.5mm;margin-bottom:4mm;page-break-inside:avoid;break-inside:avoid;background:#fffdf3}
.qnum{background:%(gold)s;color:#fff;border-radius:50%%;width:7mm;height:7mm;float:right;margin-left:3mm;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:10.5pt}
.qbody{display:block}
.prompt .ar-line{font-size:20pt}
.opts{margin:2mm 0;page-break-inside:avoid;break-inside:avoid}
.pairs{margin:2mm 0;display:block;page-break-inside:avoid;break-inside:avoid}
.pair{display:flex;justify-content:space-between;gap:6mm;border-bottom:.25mm dotted #d8cfa8;padding:1.4mm 0}
.p-ar{font-family:'Scheherazade',serif;font-size:19pt;color:%(navy)s}
.p-en{font-size:12pt;color:#4d5a55;direction:ltr}
.opt{display:inline-block;margin:0 0 2mm 2.5mm;border:.4mm solid #d8cfa8;border-radius:3mm;padding:1.6mm 3mm;font-family:'Scheherazade',serif;font-size:17pt;color:%(navy)s}
.answer{background:%(teal)s;border-radius:3mm;padding:2mm 3mm;font-size:12pt;margin-top:2mm;page-break-inside:avoid;break-inside:avoid}
.alabel{color:#3c6b58;font-size:10pt;font-weight:bold;letter-spacing:.05em;text-transform:uppercase}
.aval{font-family:'Scheherazade',serif;font-size:18pt;color:%(green)s}
.ayah{border:.8mm solid %(gold)s;border-radius:4mm;padding:5mm;text-align:center;background:%(cream)s;page-break-inside:avoid;break-inside:avoid}
.ayah-txt{font-family:'AmiriQuran',serif;font-size:26pt;line-height:2.1;color:#16233f}
.ayah-cap{font-size:11pt;color:#8a7a4e;margin-top:2mm}
.addon-break{page-break-before:always}
.addon-head{font-family:'Scheherazade',serif;font-size:26pt;color:%(green)s;margin:0 0 5mm;text-align:center}
.addon-head .en{display:block;font-family:Carlito,sans-serif;font-size:11.5pt;color:%(gold)s;letter-spacing:.1em;font-weight:bold}
.mistake{border:.4mm solid #e6dcbb;border-radius:4mm;padding:3.5mm;margin-bottom:3.5mm;page-break-inside:avoid;break-inside:avoid}
.m-wrong{color:#a33;font-family:'Scheherazade',serif;font-size:19pt}
.m-right{color:%(green)s;font-family:'Scheherazade',serif;font-size:19pt}
.m-note .ar-line{font-size:18pt}
.contact .sh-body{display:flex;flex-direction:column;align-items:center;padding-top:8mm}
.cbanner{width:100%%;background:%(green)s;color:#fff;border-radius:3mm;padding:4mm 8mm;display:flex;justify-content:space-between;align-items:center;font-size:15pt;font-weight:bold}
.cbanner .ar{font-family:'Scheherazade',serif;font-size:19pt}
.photo{width:46mm;height:46mm;border-radius:50%%;object-fit:cover;border:1.1mm solid %(gold)s;margin:10mm 0 5mm}
.photo.placeholder{background:#e8e0c9}
.contact .cname{font-size:21pt;margin:2mm 0 7mm}
.ccard{text-decoration:none;width:100%%;border:.8mm solid %(green)s;border-radius:4mm;padding:4mm;text-align:center;margin-bottom:5mm;background:#fffdf3}
.ccard.navy{border-color:%(navy)s}.ccard.purple{border-color:#6b4b9b}
.ccard .lbl{font-size:13.5pt;font-weight:bold;color:%(navy)s;text-decoration:none}
.ccard .ar{font-family:'Scheherazade',serif;font-size:16pt;color:#22303a;margin:1mm 0}

.cdua{margin-top:auto;text-align:center}
.cdua .ar{font-family:'Scheherazade',serif;font-size:18pt;color:%(navy)s}
.cdua .en{font-size:12pt;font-weight:bold;color:%(navy)s;margin-top:1mm}
.cfoot{height:.8mm;background:%(gold)s;width:100%%;margin-top:8mm}
.pagenum{width:8mm;height:8mm;border-radius:50%%;background:%(navy)s;color:#fff;font-size:9pt;display:flex;align-items:center;justify-content:center;margin:4mm auto 0}
</style></head><body>
<div class="sheet cover">
  <div class="sh-top"><div class="tag">%(series_ar)s <span class="sep">·</span> %(series_en)s</div><div class="line"></div></div>
  <div class="sh-body">
  <div class="cframe">
    <div class="corner c1"></div><div class="corner c2"></div><div class="corner c3"></div><div class="corner c4"></div>
    <div class="series-ar">%(series_ar)s</div>
    <div class="series-en">%(series_en_upper)s</div>
    <div class="pill-lesson">LESSON %(lesson_no)s</div>
    <div class="title-box"><div class="t-ar">%(title_ar)s</div></div>
    <div class="pill-en">%(title_en)s</div>
    <div class="section-box"><div>%(lvl_code)s · %(lvl_en_short)s</div><div class="ar">%(lvl_ar)s</div></div>
    <div class="cname">Imam Mohamed Refaei</div>
    <div class="info">
      <h3>معلومات الدرس · Lesson information</h3>
      <table>
        <tr><td class="k">Level</td><td class="v"><span dir="ltr">%(lvl_code)s — %(lvl_en)s</span></td></tr>
        <tr><td class="k">Lesson</td><td class="v"><span dir="ltr">%(lesson_no)s — %(title_en)s</span></td></tr>
        <tr><td class="k">What it covers</td><td class="v"><span dir="ltr">%(covers)s</span></td></tr>
        <tr><td class="k">Words in this lesson</td><td class="v">%(words)s</td></tr>
        <tr><td class="k">Words so far</td><td class="v">%(total)s</td></tr>
      </table>
    </div>
    <div class="share">%(share_en)s</div>
    <div class="rule-gold"></div>
  </div>
  </div>
  <div class="sh-bot"><div class="line"></div></div>
</div>

%(idx_sheets)s

<div id="flow" data-tag="%(series_ar)s <span class=&quot;sep&quot;>·</span> %(series_en)s">%(core)s%(addon_html)s</div>

<div class="sheet contact">
  <div class="sh-top"><div class="tag">%(series_ar)s <span class="sep">·</span> %(series_en)s</div><div class="line"></div></div>
  <div class="sh-body">
  <div class="cbanner"><span>Contact the Sheikh</span><span class="ar">تَوَاصَلْ مَعَ الشَّيْخ</span></div>
  %(photo)s
  <div class="cname">Imam Mohamed Refaei</div>
  <a class="ccard" href="https://wa.me/201111941145"><div class="lbl">WhatsApp: +20 111 194 1145</div><div class="ar">وَاتْسَاب</div></a>
  <a class="ccard navy" href="https://mohamedrefaei.com"><div class="lbl">Website and lesson booking</div><div class="ar">الْمَوْقِعُ وَحَجْزُ الدُّرُوس</div></a>
  <a class="ccard purple" href="https://linktr.ee/Imammohamedrefaei"><div class="lbl">All my pages</div><div class="ar">كُلُّ صَفَحَاتِي</div></a>
  <div class="cdua"><div class="ar">%(dua_ar)s</div><div class="en" dir="ltr">%(dua_en)s</div></div>
  <div class="cfoot"></div>
  </div>
  <div class="sh-bot"><div class="line"></div><div class="pnum"></div></div>
</div>
</body></html>""" % dict(
        fonts=font_css(), paper=PAPER, navy=NAVY, green=GREEN, gold=GOLD, pink=PINK, blue=BLUE, teal=TEAL, cream=CREAM,
        title_ar=esc(title_ar), title_en=esc(title_en.upper()),
        series_ar=esc(SERIES_AR), series_en=esc(SERIES_EN), series_en_upper=esc(SERIES_EN.upper()),
        lvl_ar=esc(lvl_ar), lvl_en=esc(lvl_en), lvl_en_short=esc(lvl_en.split(":")[-1].strip() if ":" in lvl_en else lvl_en),
        lvl_code=esc(lvl_code), lesson_no=str(lesson_no), covers=esc(covers), words=str(lesson_words), total=str(total_words),
        share_en=esc(SHARE_EN), dua_ar=esc(DUA_AR), dua_en=esc(DUA_EN),
        index="".join(index_items), idx_sheets=idx_sheets, core="".join(core),
        addon_html=('<div class="addon-break"><div class="addon-head">زيادة لمن أراد<span class="en">More, for those who wish</span></div>%s</div>' % "".join(addon)) if addon else "",
        photo=photo_html)
    return doc


PAGINATE_JS = r"""
(function(){
  var ATOMIC = ['sec-head','wrow','card','qbox','bi','alphabet','ayah','addon-head','mistake','takeaway','rule-title','rule-sub','note','src','pairs','pair'];
  function isAtom(el){
    for (var i=0;i<ATOMIC.length;i++) if (el.classList.contains(ATOMIC[i])) return true;
    return false;
  }
  var flow = document.getElementById('flow');
  if (!flow) return 'no flow';
  var tag = flow.getAttribute('data-tag') || '';
  var atoms = [];
  (function walk(node){
    Array.prototype.forEach.call(node.children, function(c){
      if (c.classList.contains('addon-break')) { atoms.push({el:document.createElement('span'), force:true}); walk(c); return; }
      if (isAtom(c)) { atoms.push({el:c}); return; }
      if (c.id) { var an = document.createElement('span'); an.className = 'anchor'; an.id = c.id; atoms.push({el:an}); }
      walk(c);
    });
  })(flow);

  var holder = document.createElement('div');
  flow.parentNode.insertBefore(holder, flow);
  function newSheet(){
    var s = document.createElement('div');
    s.className = 'sheet';
    s.innerHTML = '<div class="sh-top"><div class="tag">' + tag + '</div><div class="line"></div></div>'
                + '<div class="sh-body"></div>'
                + '<div class="sh-bot"><div class="line"></div><div class="pnum"></div></div>';
    holder.appendChild(s);
    return s;
  }
  function bodyOf(sh){ return sh.querySelector('.sh-body'); }
  function over(b){ return b.scrollHeight > b.clientHeight + 1; }
  function sheets(){ return Array.prototype.slice.call(document.querySelectorAll('.sheet')); }
  function bodyAfter(i){
    var list = sheets();
    var nxt = list[i+1];
    if (!nxt || nxt.classList.contains('contact')) { nxt = newSheet(); }
    return bodyOf(nxt);
  }

  var cur = newSheet();
  var bodyH = bodyOf(cur).clientHeight;

  // split any block taller than a page body into its children, before packing
  function flatten(list){
    var out = [];
    list.forEach(function(a){
      if (a.force) { out.push(a); return; }
      var b = bodyOf(cur);
      b.appendChild(a.el);
      var h = a.el.offsetHeight;
      b.removeChild(a.el);
      if (h > bodyH - 4 && a.el.children.length) {
        Array.prototype.forEach.call(a.el.children, function(c){ out.push({el:c}); });
      } else { out.push(a); }
    });
    return out;
  }
  atoms = flatten(atoms);
  atoms = flatten(atoms);

  atoms.forEach(function(a){
    if (a.force) { cur = newSheet(); return; }
    var b = bodyOf(cur);
    b.appendChild(a.el);
    if (over(b)) {
      b.removeChild(a.el);
      var orphan = b.lastElementChild;
      cur = newSheet();
      var nb = bodyOf(cur);
      if (orphan && orphan.classList.contains('sec-head')) nb.appendChild(orphan);
      nb.appendChild(a.el);
      if (over(nb) && orphan && orphan.classList.contains('sec-head')) {
        nb.removeChild(orphan);
        cur = newSheet();
        bodyOf(cur).appendChild(a.el);
      }
    }
  });

  // settle: push overflowing blocks forward, split a lone block that cannot fit
  for (var pass = 0; pass < 400; pass++) {
    var list = sheets(), changed = false;
    for (var i = 0; i < list.length; i++) {
      if (list[i].classList.contains('cover') || list[i].classList.contains('contact')) continue;
      var b = bodyOf(list[i]);
      if (!b) continue;
      var guard2 = 0;
      while (over(b) && b.children.length > 1 && guard2++ < 400) {
        var el = b.lastElementChild;
        var nb = bodyAfter(i);
        nb.insertBefore(el, nb.firstChild);
        changed = true;
      }
      guard2 = 0;
      while (over(b) && b.children.length === 1 && b.firstElementChild.children.length && guard2++ < 40) {
        var big = b.firstElementChild;
        Array.prototype.forEach.call(Array.prototype.slice.call(big.children), function(k){ b.insertBefore(k, big); });
        b.removeChild(big);
        changed = true;
      }
    }
    if (!changed) break;
  }

  // cover and contact are fixed pages: shrink them to fit instead of splitting
  ['.cover .sh-body', '.contact .sh-body'].forEach(function(sel){
    var b = document.querySelector(sel);
    if (!b) return;
    var z = 1, g = 0;
    while (over(b) && g++ < 15) { z -= 0.02; b.style.zoom = z; }
  });

  if (flow.parentNode) flow.parentNode.removeChild(flow);
  holder.style.pageBreakAfter = 'always';
  holder.style.breakAfter = 'page';

  holder.style.breakAfter = 'page';

  var all = sheets();
  all.forEach(function(sh, i){
    var p = sh.querySelector('.pnum');
    if (p) p.textContent = String(i + 1);
  });
  var idxBodies = Array.prototype.slice.call(document.querySelectorAll('.sh-body.index'));
  try {
  if (idxBodies.length) {
    var lists = idxBodies.map(function(b){ return b.querySelector('ul'); }).filter(function(u){ return !!u; });
    if (!lists.length) { lists = []; }
    var items = [];
    lists.forEach(function(ul){ Array.prototype.forEach.call(ul.children, function(li){ items.push(li); }); });
    items.forEach(function(li, n){
      li.setAttribute('data-order', String(n));
      var a = li.querySelector('a[href^="#"]');
      var pg = li.querySelector('.ix-pg');
      var num = 999;
      if (a && pg) {
        var t = document.getElementById(a.getAttribute('href').slice(1));
        var host = t;
        while (host && !host.classList.contains('sheet')) host = host.parentNode;
        var i = all.indexOf(host);
        if (i >= 0) { num = i + 1; pg.textContent = String(num); }
      }
      li.setAttribute('data-page', String(num));
    });
    items.sort(function(x, y){
      var px = +x.getAttribute('data-page'), py = +y.getAttribute('data-page');
      if (px !== py) return px - py;
      return (+x.getAttribute('data-order')) - (+y.getAttribute('data-order'));
    });
    var per = Math.ceil(items.length / lists.length);
    lists.forEach(function(ul){ ul.innerHTML = ''; });
    if (lists.length) {
      items.forEach(function(li, n){
        lists[Math.min(lists.length - 1, Math.floor(n / per))].appendChild(li);
      });
    }
  }
  } catch (e) { /* the index never breaks the document */ }
  var bad = [];
  all.forEach(function(sh, i){
    var b = sh.querySelector('.sh-body');
    if (b && over(b)) bad.push((i+1) + ':' + (b.scrollHeight - b.clientHeight));
  });
  return all.length + (bad.length ? ' OVERFLOW ' + bad.join(',') : '');
})();
"""


_SESS = {}


def _session():
    """One headless Chrome for the whole run; reused for every lesson."""
    if _SESS.get("cmd"):
        return _SESS["cmd"]
    port = 9700 + int(time.time()) % 200
    prof = tempfile.mkdtemp(prefix="pdfprof")
    chrome = subprocess.Popen(["google-chrome", "--headless=new", "--remote-debugging-port=%d" % port,
                               "--user-data-dir=" + prof, "--no-sandbox", "--disable-gpu",
                               "--font-render-hinting=none", "--hide-scrollbars", "about:blank"],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    ws_url = None
    for _ in range(120):
        try:
            d = json.load(urllib.request.urlopen("http://127.0.0.1:%d/json/list" % port))
            t = [x for x in d if x["type"] == "page"]
            if t:
                ws_url = t[0]["webSocketDebuggerUrl"]
                break
        except Exception:
            pass
        time.sleep(0.25)
    import websocket
    ws = websocket.create_connection(ws_url, timeout=300)
    mid = [0]

    def cmd(m, p=None):
        mid[0] += 1
        ws.send(json.dumps({"id": mid[0], "method": m, "params": p or {}}))
        while True:
            r = json.loads(ws.recv())
            if r.get("id") == mid[0]:
                return r.get("result", {})

    cmd("Page.enable")
    _SESS.update(chrome=chrome, ws=ws, cmd=cmd)
    return cmd


def close_session():
    if _SESS.get("ws"):
        try:
            _SESS["ws"].close()
        except Exception:
            pass
    if _SESS.get("chrome"):
        _SESS["chrome"].terminate()
    _SESS.clear()


def print_pdf(html_path, pdf_path, quiet=False):
    cmd = _session()
    cmd("Page.navigate", {"url": "file://" + html_path})
    time.sleep(1.2)
    cmd("Runtime.evaluate", {"expression": "document.fonts.ready.then(()=>1)", "awaitPromise": True})
    pg = cmd("Runtime.evaluate", {"expression": PAGINATE_JS, "returnByValue": True})
    val = pg.get("result", {}).get("value")
    if pg.get("exceptionDetails"):
        print("PAGINATE ERROR", json.dumps(pg["exceptionDetails"])[:300])
    elif not quiet:
        print("sheets:", val)
    if isinstance(val, str) and "OVERFLOW" in val:
        print("  !! overflow", val)
    res = cmd("Page.printToPDF", {
        "printBackground": True, "paperWidth": 8.27, "paperHeight": 11.69,
        "marginTop": 0, "marginBottom": 0, "marginLeft": 0, "marginRight": 0,
        "displayHeaderFooter": False, "preferCSSPageSize": True})
    with open(pdf_path, "wb") as fh:
        fh.write(base64.b64decode(res["data"]))


BATCH = False


def build(lesson_id, levels):
    for lvl, data in levels:
        for ls in data["lessons"]:
            if ls["id"] == lesson_id:
                photo = None
                p = os.path.join(AR, "pdf-photo.jpg")
                if os.path.exists(p):
                    photo = "file://" + p
                doc = build_html(ls, lvl, running_total(levels, lesson_id), word_count(ls), ls.get("order") or 0, photo)
                os.makedirs(OUT, exist_ok=True)
                tmp = "/tmp/pdf-%s.html" % lesson_id
                open(tmp, "w", encoding="utf-8").write(doc)
                out = os.path.join(OUT, lesson_id + ".pdf")
                if BATCH and os.path.exists(out) and "--force" not in sys.argv:
                    print("skip", lesson_id, flush=True)
                    return True
                print_pdf(tmp, out, quiet=BATCH)
                print(("built " if not BATCH else "ok ") + lesson_id, os.path.getsize(out), flush=True)
                return True
    print("no such lesson:", lesson_id)
    return False


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("-")]
    levels = load_levels()
    global BATCH
    if "--all" in sys.argv:
        BATCH = True
        ids = [ls["id"] for _, d in levels for ls in d["lessons"] if ls.get("status") == "ready"]
    else:
        ids = args
    print("lessons:", len(ids), flush=True)
    try:
        for n, i in enumerate(ids, 1):
            try:
                build(i, levels)
            except Exception as e:
                print("FAILED", i, repr(e)[:200], flush=True)
    finally:
        close_session()


if __name__ == "__main__":
    main()
