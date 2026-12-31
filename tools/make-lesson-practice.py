#!/usr/bin/env python3
"""Build a religion lesson's «اقرأ واكتب» and «ألعاب» pages from one spec.

    python3 tools/make-lesson-practice.py /tmp/rw/readwrite/l01.json

The spec (from the «ما لا يسع» section) carries the lesson's words and games:

    {"lesson": 1, "title_ar": "...", "title_en": "...",
     "words": [{"ar": "عِبَادَة", "en": "worship"}],
     "games": [{"type": "fill", "q": "... ______ ...", "answer": "الْعِبَادَةُ", "answer_en": "worship"},
               {"type": "word", "q": "أَيُّ كَلِمَةٍ مَعْنَاهَا «smile»؟", "options": [...], "answer": "بِسْمَة"},
               {"type": "match", "prompt_ar": "صِلِ ...", "pairs": [["عِبَادَة", "worship"]]}]}

Writes islamic/muslim-child/lesson-NN/read-write/index.html and .../games/index.html.
The lesson's reader then shows both cards by itself.
"""
import html, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SECTION = "What a Muslim Child Must Know"

CSS = """
:root{--teal:#092b24;--gold:#d6ad58;--paper:#faf8f1;--ink:#14211d;--ink2:#4a5a54;--line:#e3ddc9;--soft:#eef3ee}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.7 Arial,Helvetica,sans-serif}
.book{max-width:900px;margin:0 auto;padding:24px 5% 70px}
.crumb{font-size:14px;color:#6b7a72;margin:0 0 10px}
.crumb a{color:#0b6b52;text-decoration:none;font-weight:bold}
h1{font-size:clamp(24px,5vw,32px);line-height:1.3;color:var(--teal);margin:0 0 2px;unicode-bidi:plaintext}
h1 .ar{display:block;font-family:"Scheherazade New",serif;font-weight:400;font-size:clamp(24px,6vw,34px);color:#0b6b52;direction:rtl;margin-top:4px}
.topic{font-size:15px;color:#5a6b62;margin:2px 0 16px;unicode-bidi:plaintext}
.topic .ar{font-family:"Scheherazade New",serif;font-size:20px;color:#0b6b52;direction:rtl}
.card{background:#fffdf6;border:2px solid var(--line);border-radius:16px;padding:16px;margin:0 0 16px}
.card h2{margin:0 0 10px;font-size:20px;color:var(--teal);unicode-bidi:plaintext}
.card h2 .ar{font-family:"Scheherazade New",serif;font-size:23px;color:var(--gold);direction:rtl;margin-inline-start:8px}
.word{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:12px 0;border-top:1px solid var(--line)}
.word:first-of-type{border-top:0}
.word .ar{font-family:"Scheherazade New",serif;font-size:clamp(28px,7vw,38px);line-height:1.6;color:var(--ink);direction:rtl;flex:0 0 auto}
.word .en{font-size:15px;color:var(--ink2);flex:0 0 auto}
.word .trace{flex:1 1 220px;min-height:64px;border:2px dashed #d8cfae;border-radius:12px;background:#fff;
  display:flex;align-items:center;justify-content:center;font-family:"Scheherazade New",serif;font-size:30px;color:#e4dcc0;direction:rtl}
.q{border-top:1px solid var(--line);padding:14px 0}
.q:first-of-type{border-top:0}
.q .qar{font-family:"Scheherazade New",serif;font-size:23px;line-height:1.9;direction:rtl;text-align:right;margin:0 0 8px}
.q .qen{font-size:14px;color:var(--ink2);margin:0 0 8px}
.ans{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.ans input{flex:1 1 220px;font-family:"Scheherazade New",serif;font-size:22px;direction:rtl;padding:8px 12px;
  border:2px solid var(--line);border-radius:10px;background:#fff}
.opt{background:#fff;border:2px solid var(--line);border-radius:10px;padding:8px 14px;font-family:"Scheherazade New",serif;
  font-size:22px;direction:rtl;cursor:pointer}
.opt:hover{border-color:var(--gold)}
.opt.ok{background:#e7f4ec;border-color:#0b6b52}
.opt.no{background:#fbeceb;border-color:#b4423a}
.btn{background:var(--teal);color:var(--gold);border:2px solid var(--teal);border-radius:10px;padding:9px 16px;
  font-size:15px;font-weight:bold;cursor:pointer}
.btn:hover{background:#0d3a36}
.fb{font-size:15px;font-weight:bold;margin:8px 0 0}
.fb.ok{color:#0b6b52}.fb.no{color:#b4423a}
.match{display:flex;gap:20px;flex-wrap:wrap}
.match ul{list-style:none;margin:0;padding:0;flex:1 1 200px}
.match li{background:#fff;border:2px solid var(--line);border-radius:10px;padding:8px 12px;margin:0 0 8px;cursor:pointer;font-size:18px}
.match li.ar{font-family:"Scheherazade New",serif;font-size:23px;direction:rtl;text-align:right}
.match li.sel{border-color:var(--gold)}
.match li.done{background:#e7f4ec;border-color:#0b6b52;cursor:default}
.hint{font-size:14px;color:#6b7a72;margin:10px 0 0}
"""

JS = """
function norm(s){
  return (s||"").replace(/[\\u064B-\\u0652\\u0670\\u0640]/g,"")
    .replace(/[\\u0623\\u0625\\u0622]/g,"\\u0627").replace(/\\u0649/g,"\\u064A").replace(/\\u0629/g,"\\u0647")
    .replace(/\\s+/g," ").trim();
}
function stripAl(s){ return norm(s).replace(/^ال/,""); }
function checkFill(btn){
  var box=btn.closest(".q"), inp=box.querySelector("input"), fb=box.querySelector(".fb");
  var want=inp.dataset.answer, ok=(norm(inp.value)===norm(want))||(stripAl(inp.value)===stripAl(want));
  fb.textContent = ok ? "أحسنت! إجابة صحيحة." : "حاول مرة أخرى.";
  fb.className = "fb " + (ok?"ok":"no");
}
function pick(btn){
  var box=btn.closest(".q"), fb=box.querySelector(".fb"), want=btn.dataset.answer;
  var ok=norm(btn.textContent)===norm(want);
  [].forEach.call(box.querySelectorAll(".opt"),function(b){ b.classList.remove("ok","no"); });
  btn.classList.add(ok?"ok":"no");
  fb.textContent = ok ? "أحسنت! إجابة صحيحة." : "الإجابة الصحيحة: " + want;
  fb.className = "fb " + (ok?"ok":"no");
}
function sel(li){
  var list=li.parentNode, box=li.closest(".q");
  if(li.classList.contains("done")) return;
  if(!li.classList.contains("sel")){
    [].forEach.call(list.querySelectorAll("li"),function(x){ if(x.dataset.side===li.dataset.side) x.classList.remove("sel"); });
    li.classList.add("sel"); return;
  }
  li.classList.remove("sel");
  var pickA=list.querySelector('li.sel[data-side="a"]'), pickB=list.querySelector('li.sel[data-side="b"]');
  if(pickA&&pickB){
    var ok = pickA.dataset.pair===pickB.dataset.pair;
    var fb=box.querySelector(".fb");
    if(ok){ pickA.classList.add("done"); pickB.classList.add("done"); pickA.classList.remove("sel"); pickB.classList.remove("sel");
      fb.textContent="صحيح."; fb.className="fb ok"; }
    else { pickA.classList.remove("sel"); pickB.classList.remove("sel"); fb.textContent="مش متطابقين، جرب تاني."; fb.className="fb no"; }
  }
}
"""


def esc(v):
    return html.escape(str(v or ""), quote=True)


def head(title, desc, canonical):
    return ('<!doctype html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '<title>%s</title>\n<meta name="description" content="%s">\n<link rel="canonical" href="%s">\n'
            '<link rel="stylesheet" href="/assets/pages.css">\n'
            '<style>@font-face{font-family:"Scheherazade New";src:url("/assets/fonts/scheherazade-new-400.woff2") format("woff2");font-weight:400;font-display:swap}\n'
            '%s</style>\n</head>\n<body>\n' % (esc(title), esc(desc), esc(canonical), CSS))


def crumb(n, en, leaf):
    return ('<p class="crumb"><a href="/islamic/">Islamic Studies</a> &rsaquo; '
            '<a href="/islamic/muslim-child/">%s</a> &rsaquo; '
            '<a href="/islamic/muslim-child/lesson-%02d/">Lesson %d</a> &rsaquo; %s</p>\n'
            % (SECTION, n, n, esc(leaf)))


def is_unit(spec):
    return "unit" in spec and "lesson" not in spec


def page(spec, kind):
    unit = is_unit(spec)
    n = int(spec.get("unit") if unit else spec["lesson"])
    title_en = spec.get("title_en", "")
    title_ar = spec.get("title_ar", "")
    if unit:
        slug = "unit-%d" % n
        canonical = "https://mohamedrefaei.com/arabic/children/%s/%s/" % (slug, kind)
    else:
        canonical = "https://mohamedrefaei.com/islamic/muslim-child/lesson-%02d/%s/" % (n, kind)
    leaf = "Read and write" if kind == "read-write" else "Games"
    out = [head("%s — Lesson %d — %s" % (title_en, n, leaf), "%s — %s" % (title_en, SECTION), canonical)]
    out.append('<main class="book">\n')
    if unit:
        out.append('<p class="crumb"><a href="/arabic/children/">Arabic for Children</a> &rsaquo; '
                   '<a href="/arabic/children/%s/">%s</a> &rsaquo; %s</p>\n'
                   % (spec.get("slug") or ("unit-%d" % n), esc(title_en), esc(leaf)))
    else:
        out.append(crumb(n, title_en, leaf))
    out.append('<h1>%s<span class="ar" lang="ar">%s</span></h1>\n' % (esc(title_en), esc(title_ar)))
    if kind == "read-write":
        out.append('<p class="topic">Read it, say it, then write it &middot; <span class="ar" lang="ar">اقْرَأْهَا وَقُلْهَا ثُمَّ اكْتُبْهَا</span></p>\n')
        out.append('<section class="card"><h2>كَلِمَاتُ الدَّرْسِ<span class="ar">The lesson\'s words</span></h2>\n')
        for w in spec.get("words", []):
            tr = ('<span class="tr">%s</span>' % esc(w.get("tr"))) if w.get("tr") else ""
            out.append('<div class="word"><span class="ar" lang="ar">%s</span>%s<span class="en">%s</span>'
                       '<span class="trace" aria-hidden="true">%s</span></div>\n'
                       % (esc(w.get("ar")), tr, esc(w.get("en")), esc(w.get("ar"))))
        out.append('</section>\n')
        out.append('<p class="hint">Write each word in the dashed box, then check it against the word beside it.</p>\n')
    else:
        out.append('<p class="topic">Games from this lesson &middot; <span class="ar" lang="ar">أَلْعَابٌ مِنْ دَرْسِكَ</span></p>\n')
        fills = [g for g in spec.get("games", []) if g.get("type") == "fill"]
        words = [g for g in spec.get("games", []) if g.get("type") == "word"]
        match = [g for g in spec.get("games", []) if g.get("type") == "match"]
        if fills:
            out.append('<section class="card"><h2>أَكْمِلِ الْفَرَاغَ<span class="ar">Fill the blank</span></h2>\n')
            for g in fills:
                out.append('<div class="q"><p class="qar" lang="ar">%s</p>'
                           '<div class="ans"><input type="text" data-answer="%s" aria-label="answer">'
                           '<button class="btn" type="button" onclick="checkFill(this)">تحقّق</button></div>'
                           '<p class="fb"></p></div>\n'
                           % (esc(g.get("q")), esc(g.get("answer"))))
            out.append('</section>\n')
        if words:
            out.append('<section class="card"><h2>اخْتَرِ الْكَلِمَةَ<span class="ar">Choose the word</span></h2>\n')
            for g in words:
                out.append('<div class="q"><p class="qar" lang="ar">%s</p><div class="ans">' % esc(g.get("q")))
                for o in g.get("options", []):
                    out.append('<button class="opt" type="button" data-answer="%s" onclick="pick(this)" lang="ar">%s</button>'
                               % (esc(g.get("answer")), esc(o)))
                out.append('</div><p class="fb"></p></div>\n')
            out.append('</section>\n')
        if match:
            out.append('<section class="card"><h2>صِلِ الْكَلِمَةَ بِمَعْنَاهَا<span class="ar">Match</span></h2>\n')
            for g in match:
                pairs = [ (p.get("ar"), p.get("en")) if isinstance(p, dict) else (p[0], p[1])
                          for p in g.get("pairs", []) ]
                out.append('<div class="q"><p class="qar" lang="ar">%s</p><div class="match"><ul>' % esc(g.get("prompt_ar")))
                for i, p in enumerate(pairs):
                    out.append('<li class="ar" data-side="a" data-pair="%d" onclick="sel(this)" lang="ar">%s</li>' % (i, esc(p[0])))
                out.append('</ul><ul>')
                for i, p in enumerate(pairs):
                    out.append('<li data-side="b" data-pair="%d" onclick="sel(this)">%s</li>' % (i, esc(p[1])))
                out.append('</ul></div><p class="fb"></p></div>\n')
            out.append('</section>\n')
    back = ("/arabic/children/%s/" % ("unit-%d" % n)) if unit \
           else ("/islamic/muslim-child/lesson-%02d/" % n)
    out.append('<p class="hint"><a href="%s">&#8592; رجوع</a></p>\n' % back)
    out.append('</main>\n<script>%s</script>\n</body></html>\n' % JS)
    return "".join(out)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    spec = json.load(open(sys.argv[1], encoding="utf-8"))
    if is_unit(spec):
        n = int(spec["unit"])
        dest = os.path.join(ROOT, "arabic", "children", "unit-%d" % n)
    else:
        n = int(spec["lesson"])
        dest = os.path.join(ROOT, "islamic", "muslim-child", "lesson-%02d" % n)
    made = []
    # the games page is its own generator now (play-first, three levels)
    import subprocess as _sp
    _sp.check_call([sys.executable, os.path.join(ROOT, "tools", "make-games-page.py"),
                    sys.argv[1], os.path.join(dest, "games")])
    for kind in ("read-write",):
        d = os.path.join(dest, kind)
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(page(spec, kind))
        made.append(kind)
    print("%s %02d: %s" % ("unit" if is_unit(spec) else "lesson", n, ", ".join(made)))


if __name__ == "__main__":
    main()
