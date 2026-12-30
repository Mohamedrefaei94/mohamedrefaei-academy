#!/usr/bin/env python3
"""Render one Arabic-for-Children unit as the book itself, page by page.

    python3 tools/make-arabic-book.py data/arabic-units/g1u1.json \
        --out arabic/children/unit-1/index.html

The unit page is the student book: every page of the PDF is shown as the book's
own page image, unchanged (the JPEGs that sit inside the PDF, extracted with
pdfimages -j). The student turns the pages; the audio plays from inside the
page, from invisible hit areas laid exactly over the book's own printed speaker
icons (and, on the conversation pages, over each speech bubble). Nothing is
redrawn and no new art is added.

Page images live at /assets/arabic/units/<slug>/pNN.jpg and the PDF of the same
book at /assets/arabic/units/<slug>.pdf, which the download card at the end of
the page serves.

Hit areas come from the unit's -pages.json file:
    {"pages": {"8": [{"x":0.07,"y":0.24,"w":0.08,"h":0.05,"audio":"g1u1-w01.mp3"}, ...]}}
with x/y/w/h as fractions of the page image.
"""

import argparse
import html
import importlib.util
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def _load_text_renderer():
    spec = importlib.util.spec_from_file_location("unitgen", os.path.join(HERE, "make-arabic-unit.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


BOOK_CSS = """
main.book{max-width:900px;margin:0 auto;padding:22px 4% 90px}
.crumb{font-size:14px;color:#6b7a72;margin:0 0 10px}
.crumb a{color:#0b6b52;text-decoration:none;font-weight:bold}
.u-title{font-size:clamp(24px,4.6vw,34px);line-height:1.25;margin:0 0 2px}
.u-title-ar{display:block;font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:clamp(26px,5.4vw,36px);color:#0b6b52;direction:rtl;line-height:1.6;margin-top:0}
.u-topic{font-size:15px;color:#5a6b62;margin:2px 0 14px;line-height:1.7}
.u-topic .ar{font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:20px;color:#0b6b52;direction:rtl;unicode-bidi:isolate}
.reader{margin:0 0 6px}
.viewer{position:relative}
.viewer.zoom{max-height:80vh;overflow:auto;-webkit-overflow-scrolling:touch;border-radius:14px}
.viewer.zoom .page-wrap{width:205%;max-width:none}
.zoomctl{display:flex;gap:8px;justify-content:center;margin:12px 0 0;flex-wrap:wrap}
.zoomctl button{flex:0 0 auto;background:#fffdf6;color:#0b6b52;border:2px solid #cfe4d8;border-radius:999px;padding:10px 16px;font-size:15px;font-weight:bold;cursor:pointer;line-height:1}
.zoomctl button[aria-pressed="true"]{background:#092b24;color:#d6ad58;border-color:#092b24}
.zoomctl button:hover{border-color:#0b6b52}
.page-wrap{position:relative;background:#fffdf6;border:2px solid #e6dfc9;border-radius:14px;overflow:hidden;line-height:0;touch-action:pan-y}
.page-wrap img{display:block;width:100%;height:auto;user-select:none;-webkit-user-drag:none}
.hits{position:absolute;inset:0}
.hit{position:absolute;background:transparent;border:0;padding:0;margin:0;border-radius:10px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.hit:focus-visible{outline:3px solid #d6ad58;outline-offset:2px}
.hit.on{background:rgba(214,173,88,.28);box-shadow:0 0 0 3px rgba(214,173,88,.55) inset}
.bar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:12px 0 0}
.navbtn{flex:0 0 auto;display:inline-flex;align-items:center;gap:8px;background:#092b24;color:#d6ad58;border:2px solid #092b24;border-radius:10px;padding:12px 16px;font-size:16px;font-weight:bold;cursor:pointer;line-height:1}
.navbtn:hover:not(:disabled){background:#0d3a30}
.navbtn:disabled{opacity:.35;cursor:default}
.pcount{font-size:16px;font-weight:bold;color:#0b6b52;white-space:nowrap}
.hint{font-size:14px;color:#6b7a72;margin:22px 0 0;line-height:1.7;text-align:center}
.hint .ar{font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:19px;color:#0b6b52;direction:rtl;unicode-bidi:isolate}
.dl-card{margin:26px 0 0;padding:22px 18px 20px;background:#fffdf6;border:2px solid #e6dfc9;border-radius:14px;text-align:center}
.dl-btn{max-width:100%;text-align:center;justify-content:center;flex-wrap:wrap}
.dl-ico{font-size:20px;line-height:1}
.dl-lbl{display:block}
.dl-ar{display:block;font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:22px;line-height:1.5;font-weight:400;margin-top:2px;direction:rtl}
.dl-note{font-size:14px;color:#6b7a72;margin:16px 0 0;line-height:1.7}
.also-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.also-row .dl-btn{flex:1 1 220px}
.playpage{display:block;width:100%;margin:12px 0 0;background:#092b24;color:#d6ad58;border:2px solid #092b24;border-radius:12px;padding:14px 16px;font-size:17px;font-weight:bold;cursor:pointer;line-height:1.3}
.playpage:hover{background:#0d3a52;background:#0d3a36}
.playpage .ar{display:block;font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-weight:400;font-size:20px;margin-top:2px}
.playpage[aria-pressed="true"]{background:#0b6b52;border-color:#0b6b52;color:#fff}
.rel-card{margin:18px 0 0;padding:22px 18px 20px;background:#092b24;border:2px solid #092b24;border-radius:14px;text-align:center}
.rel-btn{display:inline-flex;align-items:center;gap:10px;max-width:100%;text-align:center;justify-content:center;flex-wrap:wrap;background:#d6ad58;color:#092b24;border:2px solid #d6ad58;border-radius:10px;padding:13px 20px;font-size:17px;font-weight:bold;line-height:1.25;text-decoration:none}
.rel-btn .rel-lbl{display:block}
.rel-btn .rel-ar{display:block;font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:22px;line-height:1.5;font-weight:400;margin-top:6px;direction:rtl}
.rel-btn[aria-disabled="true"]{background:#3f5b52;border-color:#3f5b52;color:#cfe4d8;cursor:default}
.rel-title{display:block;color:#ffffff;font-size:18px;font-weight:bold;line-height:1.35;margin-top:10px}
.rel-series{display:block;color:#5c4715;font-size:13px;line-height:1.6;margin-top:6px;font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;direction:rtl}
.rel-note{font-size:14px;color:#cfe4d8;margin:10px 0 0;line-height:1.7}
.rel-note .ar{font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:18px;color:#eaf5ef;direction:rtl;unicode-bidi:isolate;display:inline-block;line-height:1.7}
@media(min-width:760px){ .page-wrap{border-radius:16px} }
"""

REL_NOTE_SOON = ("The lesson is coming soon. For now this opens the section. "
                  '<span class="ar" lang="ar" dir="rtl">'
                  'الدَّرْسُ قَرِيبًا، وَهَذَا يَفْتَحُ الْقِسْمَ الْآنَ.</span>')
REL_NOTE_LIVE = ("After the Arabic lesson, one short lesson in your religion. "
                  '<span class="ar" lang="ar" dir="rtl">'
                  'بَعْدَ دَرْسِ الْعَرَبِيَّةِ: دَرْسٌ قَصِيرٌ فِي دِينِكَ.</span>')

REL_JS = """
(function(){
  var btn = document.getElementById("relBtn");
  if (!btn) return;
  var url = btn.getAttribute("data-religion");
  if (!url) return;
  var note = document.getElementById("relNote");
  var NOTE_LIVE = %s;
  function live(){
    btn.setAttribute("href", url);
    if (note) note.innerHTML = NOTE_LIVE;
  }
  function probe(){
    try {
      fetch(url, {method:"HEAD", cache:"no-store"}).then(function(r){
        if (r && r.ok) live();
      }).catch(function(){});
    } catch(e) {}
  }
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function(es){
      for (var i = 0; i < es.length; i++) {
        if (es[i].isIntersecting) { io.disconnect(); probe(); return; }
      }
    }, {rootMargin:"250px"});
    io.observe(btn);
  } else { probe(); }
})();
""" % repr(REL_NOTE_LIVE).replace("\\", "\\\\")

BOOK_JS = """
(function(){
  var pages = window.UNIT_PAGES, total = pages.total, base = pages.base, AUDIO = pages.audio, UNIT_LABEL = pages.label || pages.titleEn || "Unit";
  var img = document.getElementById("pageImg");
  var hits = document.getElementById("hits");
  var pnum = document.getElementById("pnum");
  var prev = document.getElementById("prev"), next = document.getElementById("next");
  var audio = document.getElementById("unit-audio");
  var cur = 1, playing = null;
  var viewer = document.getElementById("viewer");
  var zfit = document.getElementById("zfit"), zbig = document.getElementById("zbig");

  function centre(){
    // start where the page's speaker column and the word itself are both in view
    viewer.scrollTop = 0;
    viewer.scrollLeft = Math.round(viewer.scrollWidth * 0.08);
  }
  function setZoom(big){
    viewer.classList.toggle("zoom", big);
    zfit.setAttribute("aria-pressed", big ? "false" : "true");
    zbig.setAttribute("aria-pressed", big ? "true" : "false");
    centre();
    requestAnimationFrame(centre);
  }
  zfit.addEventListener("click", function(){ setZoom(false); });
  zbig.addEventListener("click", function(){ setZoom(true); });

  function src(n){ return base + "p" + (n<10 ? "0"+n : n) + ".jpg"; }

  var marks = {};
  function keepMarks(){
    if (!window.__expSave) return;
    try { marks[cur] = window.__expSave(); } catch(e) {}
  }
  function loadMarks(){
    if (!window.__expLoad) return;
    try { window.__expLoad(marks[cur] || null); } catch(e) {}
  }
  function draw(){
    img.src = src(cur);
    img.alt = UNIT_LABEL + ", page " + cur;
    pnum.textContent = cur;
    prev.disabled = cur === 1;
    next.disabled = cur === total;
    hits.innerHTML = "";
    (pages.hits[String(cur)] || []).forEach(function(h){
      var b = document.createElement("button");
      b.type = "button"; b.className = "hit";
      b.setAttribute("aria-label", "Play this line");
      b.setAttribute("data-src", AUDIO + h.audio);
      b.style.left = (h.x*100) + "%";
      b.style.top = (h.y*100) + "%";
      b.style.width = (h.w*100) + "%";
      b.style.height = (h.h*100) + "%";
      hits.appendChild(b);
    });
    loadMarks();
    if (viewer.classList.contains("zoom")) { centre(); img.addEventListener("load", centre, {once:true}); }
    var pre = new Image(); if (cur < total) pre.src = src(cur+1);
    if (history.replaceState) history.replaceState(null, "", "#p" + cur);
  }

  function go(n){
    if (n < 1 || n > total || n === cur) return;
    keepMarks(); cur = n; stop(); draw();
    document.getElementById("reader").scrollIntoView({block:"start", behavior:"smooth"});
  }

  function stop(){
    audio.pause(); audio.removeAttribute("src");
    if (playing) { playing.classList.remove("on"); playing = null; }
  }

  hits.addEventListener("click", function(e){
    var b = e.target.closest(".hit"); if (!b) return;
    e.preventDefault();
    if (b === playing) { stop(); return; }
    stop();
    audio.src = b.getAttribute("data-src");
    audio.play().then(function(){ playing = b; b.classList.add("on"); }).catch(function(){ stop(); });
  });

  prev.addEventListener("click", function(){ go(cur-1); });
  next.addEventListener("click", function(){ go(cur+1); });
  audio.addEventListener("ended", stop);

  /* play the whole page: every clip on it, in page order */
  var queue = [];
  function ppBtn(){ return document.getElementById("playPage"); }
  function queueDone(){ queue = []; var q = ppBtn(); if (q) q.setAttribute("aria-pressed", "false"); }
  function queueNext(){
    if (!queue.length) { queueDone(); return; }
    var b = queue.shift();
    stop();
    audio.src = b.getAttribute("data-src");
    audio.play().then(function(){ playing = b; b.classList.add("on"); }).catch(function(){ stop(); queueDone(); });
  }
  document.addEventListener("click", function(e){
    var q = e.target && e.target.closest ? e.target.closest("#playPage") : null;
    if (!q) return;
    e.preventDefault();
    if (queue.length || !audio.paused) { queue = []; stop(); queueDone(); return; }
    queue = [].slice.call(hits.querySelectorAll(".hit"));
    if (!queue.length) return;
    q.setAttribute("aria-pressed", "true");
    queueNext();
  });
  audio.addEventListener("ended", function(){ if (queue.length) queueNext(); });
  document.addEventListener("keydown", function(e){
    if (e.key === "ArrowRight") { go(cur+1); }
    else if (e.key === "ArrowLeft") { go(cur-1); }
  });

  var sx = null, sy = null;
  var wrap = document.querySelector(".page-wrap");
  wrap.addEventListener("touchstart", function(e){
    if (e.touches.length !== 1) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, {passive:true});
  wrap.addEventListener("touchend", function(e){
    if (sx === null) return;
    var t = e.changedTouches[0];
    var dx = t.clientX - sx, dy = t.clientY - sy;
    sx = null; sy = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)*1.4) { go(dx < 0 ? cur+1 : cur-1); }
  }, {passive:true});

  setZoom(window.innerWidth < 700);
  var m = /#p(\\d+)/.exec(location.hash);
  if (m) { var n = parseInt(m[1], 10); if (n >= 1 && n <= total) cur = n; }
  draw();
})();
"""


def esc(v):
    return html.escape(v or "", quote=True)


def render(unit, pages, canonical, base, total):
    gen = _load_text_renderer()
    number = unit.get("unit")
    title_en = unit.get("titleEn") or "Unit %s" % number
    title_ar = unit.get("titleAr", "")
    topic_en = unit.get("topicEn", "")
    topic_ar = unit.get("topicAr", "")
    kind = unit.get("kind") or "unit"
    sec = unit.get("section") or {}
    sec_en = sec.get("titleEn") or "Arabic for Children"
    sec_href = sec.get("href") or "/arabic/children/"
    sec_tail = sec.get("tail") or ("Unit %s" % unit.get("unit", 1))
    page_title = "%s — %s" % (title_en, sec_en)
    description = (topic_en or title_en) + " — %s, Imam Mohamed Refaei." % sec_en

    out = [gen.HEAD.format(
        title=esc(page_title),
        description=esc(description),
        robots="",
        canonical=canonical,
    ).replace("</style>\n<script defer", BOOK_CSS + "</style>\n<script defer", 1)]

    out.append('<main class="book">\n')
    out.append('<p class="crumb"><a href="%s">%s</a> &rsaquo; %s</p>\n'
               % (esc(sec_href), esc(sec_en), esc(sec_tail)))
    out.append('<h1 class="u-title">%s%s</h1>\n' % (
        esc(title_en),
        '<span class="u-title-ar" lang="ar" dir="rtl">%s</span>' % esc(title_ar) if title_ar else ""))
    if topic_en or topic_ar:
        topic = esc(topic_en)
        if topic_ar:
            topic += (' &middot; <span class="ar" lang="ar" dir="rtl">%s</span>' % esc(topic_ar))
        out.append('<p class="u-topic">%s</p>\n' % topic)

    out.append('<div class="zoomctl" role="group" aria-label="Page size">'
               '<button type="button" id="zfit" aria-pressed="false">Fit the page</button>'
               '<button type="button" id="zbig" aria-pressed="false">Read larger</button>'
               '</div>\n')
    out.append('<div class="reader" id="reader">\n<div class="viewer" id="viewer"><div class="page-wrap">'
               '<img id="pageImg" src="%sp01.jpg" alt="%s, page 1" width="1240" height="1754">'
               '<div class="hits" id="hits"></div></div></div>\n' % (base, esc(title_en)))
    if unit.get("playPage"):
        out.append('<button class="playpage" id="playPage" type="button" aria-pressed="false">'
                   'Play the page<span class="ar" lang="ar" dir="rtl">شَغِّلِ الصَّفْحَةَ</span></button>\n')
    out.append('<div class="bar">'
               '<button class="navbtn" id="prev" type="button" aria-label="Previous page">&#8249; Previous</button>'
               '<span class="pcount"><span id="pnum">1</span> / %d</span>'
               '<button class="navbtn" id="next" type="button" aria-label="Next page">Next &#8250;</button>'
               '</div>\n' % total)
    out.append('<p class="hint">Turn the page to go through the book. Tap a speaker in the page to hear the line. On a phone the page opens larger: drag it to move around, or press Fit the page to see it whole. '
               '<span class="ar" lang="ar" dir="rtl">اقْلِبِ الصَّفْحَةَ، وَاضْغَطْ عَلَى السَّمَّاعَةِ لِتَسْمَعَ.</span></p>\n')
    out.append('</div>\n')

    pdf = unit.get("pdf") or {}
    if pdf.get("file"):
        note = "The whole unit in one file"
        if pdf.get("pages"):
            note += ", %d pages" % pdf["pages"]
        note += "."
        out.append('<div class="dl-card">'
                   '<a class="btn gold dl-btn" href="%s" download="%s">'
                   '<span class="dl-ico" aria-hidden="true">&#11015;</span>'
                   '<span><span class="dl-lbl">Download the lesson PDF</span>'
                   '<span class="dl-ar" lang="ar" dir="rtl">%s</span></span>'
                   '</a><p class="dl-note">%s</p></div>\n'
                   % (esc(pdf["file"]), esc(pdf.get("name") or "unit.pdf"),
                      esc(pdf.get("labelAr") or "حَمِّلْ دَرْسَ الْوَحْدَةِ PDF"), esc(note)))

    # every unit carries its own two extra pages: read-and-write and games
    slug_u = unit.get("slug") or ("unit-%s" % unit.get("unit"))
    also = (unit.get("alsoInUnit") or [
        {"href": "/arabic/children/%s/sections/" % slug_u, "en": "Read and write", "ar": "اِقْرَأْ وَاكْتُبْ"},
        {"href": "/arabic/children/%s/games/" % slug_u, "en": "Games", "ar": "أَلْعَاب"},
    ]) if kind == "unit" else []
    if also:
        out.append('<div class="dl-card"><div class="also-row">')
        for a in also:
            out.append('<a class="btn gold dl-btn" href="%s">'
                       '<span><span class="dl-lbl">%s</span>'
                       '<span class="dl-ar" lang="ar" dir="rtl">%s</span></span></a>'
                       % (esc(a["href"]), esc(a["en"]), esc(a["ar"])))
        out.append('</div><p class="dl-note">%s</p></div>\n'
                   % esc("Same unit, on its own page."))

    # after the Arabic lesson: the matching lesson in the religion section.
    # One to one: Arabic unit N -> lesson N. The button stays inert (no href, so
    # no dead link) until that lesson page answers, then the probe gives it its href.
    religion = {} if kind == "lesson" else (unit.get("religion") or {})
    lesson_no = None if kind == "lesson" else (religion.get("lesson") or unit.get("unit"))
    if lesson_no:
        section = religion.get("section") or "muslim-child"
        rel_url = "/islamic/%s/lesson-%02d/" % (section, int(lesson_no))
        rel_section = "/islamic/%s/" % section
        series_ar = religion.get("titleAr") or "مَا لَا يَسَعُ الطِّفْلَ الْمُسْلِمَ جَهْلُهُ"
        # the card names the lesson the student is going to, not just the series
        titles = {}
        tp = os.path.join(os.path.dirname(HERE), "data", "islamic", "muslim-child", "lessons.json")
        if os.path.isfile(tp):
            try: titles = json.load(open(tp, encoding="utf-8"))
            except Exception: titles = {}
        t = titles.get(str(int(lesson_no))) or {}
        title_en = t.get("titleEn") or ""
        title_ar = t.get("titleAr") or ""
        inner = ('<span class="rel-lbl">Next: Lesson %d in your religion'
                 ' <span aria-hidden="true">&#8594;</span></span>' % int(lesson_no))
        if title_en: inner += '<span class="rel-title">%s</span>' % esc(title_en)
        inner += '<span class="rel-ar" lang="ar" dir="rtl">%s</span>' % esc(title_ar or series_ar)
        if title_ar: inner += '<span class="rel-series" lang="ar" dir="rtl">%s</span>' % esc(series_ar)
        out.append('<div class="rel-card">'
                   '<a class="rel-btn" id="relBtn" href="%s" data-religion="%s">'
                   '<span>%s</span>'
                   '</a><p class="rel-note" id="relNote">%s</p></div>\n'
                   % (esc(rel_section), esc(rel_url), inner, REL_NOTE_SOON))

    out.append('<audio id="unit-audio" preload="none"></audio>\n</main>\n')

    data = {"total": total, "base": base, "audio": "/assets/arabic/audio/",
            "label": unit.get("titleEn") or "Unit",
            "hits": {str(p): pages[p] for p in sorted(pages)}}
    foot = gen.FOOT.format()
    # the text renderer's own item player is not used on the book page
    start = foot.find('<script>\n(function(){\n  var audio = document.getElementById("unit-audio");')
    if start != -1:
        end = foot.find("</script>", start) + len("</script>\n")
        foot = foot[:start] + foot[end:]
    layer_path = os.path.join(HERE, "arabic-explain-layer.html")
    if os.path.exists(layer_path):
        foot = foot.replace("</body>", open(layer_path, encoding="utf-8").read() + "\n</body>", 1)
    foot = foot.replace('<script defer src="/assets/header-hide.js"></script>',
                        '<script>window.UNIT_PAGES=%s;</script>\n<script>%s</script>\n<script>%s</script>\n'
                        '<script defer src="/assets/header-hide.js"></script>'
                        % (json.dumps(data, ensure_ascii=False), BOOK_JS, REL_JS), 1)
    out.append(foot)
    return "".join(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("unit_json")
    ap.add_argument("--out", required=True)
    ap.add_argument("--canonical", default=None)
    ap.add_argument("--pages-json", default=None,
                    help="Hit-area map (default: <unit_json without .json>-pages.json)")
    args = ap.parse_args()

    unit = json.load(open(args.unit_json, encoding="utf-8"))
    pj = args.pages_json or (os.path.splitext(args.unit_json)[0] + "-pages.json")
    pages_data = json.load(open(pj, encoding="utf-8"))
    pages = {int(k): v for k, v in pages_data["pages"].items()}

    canonical = args.canonical or "/" + os.path.dirname(args.out).replace(os.sep, "/").strip("/") + "/"
    slug = (unit.get("pdf") or {}).get("file", "")
    base = unit.get("pagesBase") or ((os.path.splitext(slug)[0] + "/") if slug else "/assets/arabic/units/unit/")
    if not base.startswith("/"):
        base = "/" + base
    if not base.endswith("/"):
        base += "/"

    total = int(pages_data.get("total") or max(pages) if pages else 0)
    page = render(unit, pages, canonical, base, total)
    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    open(args.out, "w", encoding="utf-8").write(page)
    print("wrote %s (%d bytes, %d pages, %d hit areas)" % (
        args.out, len(page.encode("utf-8")), total, sum(len(v) for v in pages.values())))
    return 0


if __name__ == "__main__":
    sys.exit(main())
