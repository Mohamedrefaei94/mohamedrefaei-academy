#!/usr/bin/env python3
"""Put the picture-book reader of a religion lesson inside the site shell.

    python3 tools/make-lesson-reader.py islamic/muslim-child/lesson-01 \
        --title-ar "١. لِمَاذَا خَلَقَنِيَ اللَّهُ؟" --title-en "Why Did Allah Create Me?" \
        --crumb "What a Muslim Child Must Know|/islamic/muslim-child/" --lesson 1

The pages, the audio and the card boxes come from the reader package (pages/,
audio/, and the PAGES/HITS lists in its index.html). Only the shell changes:
the site's header and footer, an English bar (Previous / Next / Play the page)
and a link back to the section. The lesson content itself is untouched.
"""
import argparse, html, importlib.util, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))


def _gen():
    spec = importlib.util.spec_from_file_location("mau", os.path.join(HERE, "make-arabic-unit.py"))
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod); return mod


def esc(v): return html.escape(v or "", quote=True)


def read_package(src, source=None):
    page = open(source or os.path.join(src, "index.html"), encoding="utf-8").read()
    dec = json.JSONDecoder()
    try:
        i = page.index("const PAGES=") + len("const PAGES=")
        pages, _ = dec.raw_decode(page[i:].lstrip())
        k = page.index("HITS=", i) + len("HITS=")
        hits, _ = dec.raw_decode(page[k:].lstrip())
    except ValueError:
        sys.exit("could not find PAGES/HITS in %s/index.html" % src)
    return pages, hits


CSS = """
.bk{max-width:1000px;margin:0 auto;padding:18px 4% 60px}
.crumb{font-size:14px;color:#6b7a72;margin:0 0 10px}
.crumb .nw{white-space:nowrap}
.crumb a{color:#0b6b52;text-decoration:none;font-weight:bold}
.u-title{font-size:clamp(24px,5.4vw,34px);line-height:1.3;color:#092b24;margin:0 0 4px}
.u-title-ar{display:block;font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-weight:400;font-size:clamp(26px,6vw,36px);color:#0b6b52;direction:rtl;margin-top:4px}
.u-topic{font-size:15px;color:#5a6b62;margin:2px 0 14px;line-height:1.7}
.bar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:12px 0 0;flex-wrap:wrap}
.navbtn{flex:0 0 auto;display:inline-flex;align-items:center;gap:8px;background:#092b24;color:#d6ad58;border:2px solid #092b24;border-radius:10px;padding:12px 16px;font-size:16px;font-weight:bold;cursor:pointer;line-height:1}
.navbtn:hover:not(:disabled){background:#0d3a36}
.navbtn:disabled{background:#cbd5e0;border-color:#cbd5e0;color:#7b8b85;cursor:default}
.pcount{font-size:15px;color:#4a5a54;min-width:70px;text-align:center}
.playpage{flex:1 1 100%;background:#092b24;color:#d6ad58;border:2px solid #092b24;border-radius:12px;padding:14px 16px;font-size:17px;font-weight:bold;cursor:pointer;line-height:1.3}
.playpage:hover{background:#0d3a36}
.playpage[aria-pressed="true"]{background:#0b6b52;border-color:#0b6b52;color:#fff}
.playpage:disabled{opacity:.45;cursor:default}
.dlbtn{flex:1 1 100%;display:flex;align-items:center;justify-content:center;gap:10px;background:#d6ad58;color:#092b24;border:2px solid #d6ad58;border-radius:12px;padding:14px 16px;font-size:17px;font-weight:bold;text-decoration:none;line-height:1.3}
.dlbtn:hover{background:#e6c274}
.dlbtn .ico{font-size:20px;line-height:1}
.dlbtn .ar{font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-weight:400;font-size:20px}
.wrap{position:relative;margin:18px 0 0;background:#fffdf6;border:2px solid #e6dfc9;border-radius:14px;overflow:hidden;line-height:0;aspect-ratio:1240/1754}
@supports not (aspect-ratio:1/1){.wrap{min-height:420px}}
.load{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(255,253,246,.92);z-index:4}
.wrap.busy .load{display:flex}
.spin{width:38px;height:38px;border:3px solid #e6dfc9;border-top-color:#0b6b52;border-radius:50%;animation:sp .8s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}
.wrap img{width:100%;height:auto;display:block}
.hit{position:absolute;background:transparent;border:0;padding:0;margin:0;border-radius:14px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.hit:hover,.hit.on{background:rgba(214,173,88,.28);box-shadow:0 0 0 3px rgba(214,173,88,.55) inset}
.hint{font-size:14px;color:#5a6b62;margin:22px 0 0;line-height:1.7}
.dl-card{margin:26px 0 0;padding:22px 18px 20px;background:#fffdf6;border:2px solid #e6dfc9;border-radius:14px;text-align:center}
.dl-btn{display:flex;align-items:center;justify-content:center;gap:10px;max-width:100%;background:#d6ad58;color:#092b24;border:2px solid #d6ad58;border-radius:10px;padding:14px 18px;font-size:17px;font-weight:bold;text-decoration:none;line-height:1.3}
.dl-btn:hover{background:#e6c274}
.dl-ico{font-size:20px;line-height:1}
.dl-lbl{display:block}
.dl-ar{display:block;font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:22px;line-height:1.5;font-weight:400;margin-top:2px;direction:rtl}
.dl-note{font-size:14px;color:#6b7a72;margin:16px 0 0;line-height:1.7}
.rel-card{margin:18px 0 0;padding:22px 18px 20px;background:#092b24;border:2px solid #092b24;border-radius:14px;text-align:center}
.rel-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;max-width:100%;background:#d6ad58;color:#092b24;border:2px solid #d6ad58;border-radius:10px;padding:13px 20px;font-size:17px;font-weight:bold;line-height:1.25;text-decoration:none;text-align:center}
.rel-lbl{display:block}
.rel-title{display:block;color:#fff;font-size:18px;font-weight:bold;margin-top:10px}
.rel-ar{display:block;font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:22px;line-height:1.5;font-weight:400;margin-top:6px;direction:rtl}
.hint .ar{font-family:"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro",serif;font-size:18px;color:#0b6b52;direction:rtl;unicode-bidi:isolate}
@media(min-width:760px){.bar{flex-wrap:nowrap}.playpage{flex:0 0 auto}.dlbtn{flex:0 0 auto}}
"""

# "cards" theme: the page sits in a gold frame like a lesson card, with a green
# title band over it. Used by the Arbaeen hadith section.
CSS_CARDS = """
.bk{background:#faf8f1}
.bk .u-title{background:#0b3b30;color:#fff;border:2px solid #d6ad58;border-radius:16px;padding:16px 18px 14px;margin:6px 0 10px;box-shadow:0 4px 14px rgba(9,43,36,.10)}
.bk .u-title-ar{color:#f4e7c9}
.bk .u-topic{color:#5a6b62}
.bk .bar{background:#fffdf6;border:2px solid #e6dfc9;border-radius:14px;padding:8px 12px;margin-top:10px}
.bk .navbtn{border-radius:10px;border:2px solid #0b3b30;background:#fffdf6;color:#0b3b30;font-weight:700;padding:8px 14px}
.bk .navbtn:disabled{opacity:.45}
.bk .playpage{border-radius:10px;background:#0b3b30;color:#fff;border:2px solid #0b3b30;font-weight:700;padding:8px 16px}
.bk .pcount{font-weight:700;color:#0b3b30}
.bk .wrap{aspect-ratio:auto;border:3px solid #d6ad58;border-radius:18px;background:#fffdf6;padding:10px;box-shadow:0 8px 26px rgba(9,43,36,.10);margin-top:16px}
.bk .wrap img{border-radius:12px}
.bk .dl-card{background:#fffdf6;border:2px solid #d6ad58;border-radius:16px}
"""

JS = """
(function(){
  var PAGES=%s, HITS=%s, PAGE_AUDIO=%s, AUDIO="%s", PFX="%s", ALT="%s";
  var i=0, cur=null, aud=null, queue=[], qOn=false, probed={};
  var pg=document.getElementById("pg"), box=document.getElementById("hits"),
      wrap=document.getElementById("wrap"), num=document.getElementById("num"), prev=document.getElementById("prev"),
      next=document.getElementById("next"), all=document.getElementById("playPage");
  function setBtn(n){ if(!all) return; all.disabled=!n; all.textContent="Play the page"; all.setAttribute("aria-pressed","false"); }
  function stopAll(){ queue=[]; qOn=false; if(all) all.setAttribute("aria-pressed","false");
    if(aud){ try{ aud.pause(); }catch(e){} aud=null; }
    [].forEach.call(box.children,function(b){ b.classList.remove("on"); }); }
  function play(key,btn){
    if(aud){ try{ aud.pause(); }catch(e){} }
    aud=new Audio(AUDIO+key+".mp3");
    aud.onended=function(){ if(btn) btn.classList.remove("on"); if(queue.length){ var n=queue.shift(); play(n.key,n.btn); } else { qOn=false; if(all) all.setAttribute("aria-pressed","false"); } };
    aud.onerror=function(){ if(queue.length){ var n=queue.shift(); play(n.key,n.btn); } };
    if(btn) btn.classList.add("on");
    aud.play().catch(function(){ if(btn) btn.classList.remove("on"); qOn=false; if(all) all.setAttribute("aria-pressed","false"); });
  }
  function draw(){
    stopAll();
    var want=PAGES[i]; pg.alt=ALT+" page "+(i+1);
    if(pg.getAttribute("src")!==want){
      wrap.classList.add("busy");
      var im=new Image();
      im.onload=function(){ pg.src=want; wrap.classList.remove("busy"); };
      im.onerror=function(){ wrap.classList.remove("busy"); };
      im.src=want;
    } else if(pg.complete){ wrap.classList.remove("busy"); }
    num.textContent=(i+1)+" / "+PAGES.length;
    prev.disabled=(i===0); next.disabled=(i===PAGES.length-1);
    var pageHits=HITS[String(i+1)]||[], pageKeys=PAGE_AUDIO[String(i+1)]||[];
    setBtn(pageHits.length+pageKeys.length);
    if(!pageHits.length && !pageKeys.length && !probed[String(i+1)]){
      probed[String(i+1)]=1;
      var pk=PFX+"-p"+(i+1), pn=i;
      function tryKey(k2,next){
        fetch(AUDIO+k2+".mp3",{method:"HEAD"}).then(function(r){
          if(r&&r.ok){ PAGE_AUDIO[String(pn+1)]=[k2]; if(pn===i) setBtn(1); }
          else if(next) next();
        }).catch(function(){ if(next) next(); });
      }
      tryKey(pk,function(){ tryKey(pk+"-a"); });
    }
    box.innerHTML="";
    (HITS[String(i+1)]||[]).forEach(function(h){
      var b=document.createElement("button");
      b.type="button"; b.className="hit"; b.dataset.k=h.key;
      b.setAttribute("aria-label","Play this line");
      b.style.left=(h.x*100)+"%%"; b.style.top=(h.y*100)+"%%";
      b.style.width=(h.w*100)+"%%"; b.style.height=(h.h*100)+"%%";
      b.addEventListener("click", function(e){ e.preventDefault(); stopAll(); play(h.key,b); });
      box.appendChild(b);
    });
    if(history.replaceState) history.replaceState(null,"","?p="+(i+1));
    [i+1,i+2,i-1].forEach(function(k){ if(k>=0&&k<PAGES.length){ var pre=new Image(); pre.src=PAGES[k]; } });
  }
  prev.addEventListener("click", function(){ if(i>0){ i--; draw(); } });
  next.addEventListener("click", function(){ if(i<PAGES.length-1){ i++; draw(); } });
  if(all) all.addEventListener("click", function(){
    if(qOn){ stopAll(); return; }
    var list=HITS[String(i+1)]||[], pk=PAGE_AUDIO[String(i+1)]||[], seq=[], j;
    for(j=0;j<pk.length;j++) seq.push({key:pk[j], btn:null});
    for(j=0;j<list.length;j++) seq.push({key:list[j].key, btn:box.children[j]});
    if(!seq.length) return;
    qOn=true; all.setAttribute("aria-pressed","true");
    queue=seq.slice(1);
    play(seq[0].key, seq[0].btn);
  });
  document.addEventListener("keydown", function(e){
    if(e.key==="ArrowLeft"){ if(i<PAGES.length-1){ i++; draw(); } }
    else if(e.key==="ArrowRight"){ if(i>0){ i--; draw(); } }
  });
  var m=new URLSearchParams(location.search).get("p");
  i=Math.min(Math.max((parseInt(m,10)||1)-1,0),PAGES.length-1);
  draw();
})();
"""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("--title-ar", required=True)
    ap.add_argument("--title-en", required=True)
    ap.add_argument("--crumb", required=True, help="Label|/href of the section")
    ap.add_argument("--lesson", default="1")
    ap.add_argument("--theme", default="plain", choices=["plain", "cards"],
                    help="cards = gold-framed page in a green title band (Arbaeen section)")
    ap.add_argument("--alt-label", default=None,
                    help='Label used for the page image alt text, e.g. "Unit 7" or "Lesson 4"')
    ap.add_argument("--canonical", default=None)
    ap.add_argument("--out", default=None)
    ap.add_argument("--audio-base", default="audio/",
                    help="folder the recordings live in, relative to the page or absolute")
    ap.add_argument("--pdf", default=None,
                    help="PDF file name inside the lesson folder (default: lesson-NN.pdf); the button only appears when the file exists")
    ap.add_argument("--source", default=None,
                    help="the reader package's own index.html to read PAGES/HITS from (default: <src>/index.html)")
    args = ap.parse_args()

    pages, hits = read_package(args.src, args.source)
    prefix = ""
    for v in hits.values():
        if v:
            prefix = v[0]["key"].rsplit("-", 1)[0]
            break
    if not prefix:
        prefix = "mcb%02d" % int(args.lesson)
    page_audio = {}
    amp = os.path.join(args.src, "audio-map.json")
    if os.path.isfile(amp):
        try:
            page_audio = {str(k): list(v) for k, v in json.load(open(amp, encoding="utf-8")).get("page_audio", {}).items()}
        except Exception:
            page_audio = {}
    adir = os.path.join(args.src, "audio")
    pat = re.compile(r"^" + re.escape(prefix) + r"-p(\d+)(-[a-z]+)?\.mp3$")
    if os.path.isdir(adir):
        for name in sorted(os.listdir(adir)):
            m2 = pat.match(name)
            if m2 and name[:-4] not in page_audio.get(m2.group(1), []):
                page_audio.setdefault(m2.group(1), []).append(name[:-4])
    titles = {}
    tp = os.path.join(os.path.dirname(HERE), "data", "islamic", "muslim-child", "lessons.json")
    if os.path.isfile(tp):
        try: titles = json.load(open(tp, encoding="utf-8"))
        except Exception: titles = {}
    gen = _gen()
    label, href = args.crumb.split("|", 1)
    canonical = args.canonical or "/islamic/muslim-child/lesson-%02d/" % int(args.lesson)
    out_path = args.out or os.path.join(args.src, "index.html")

    title = "Lesson %s — %s" % (args.lesson, label)
    doc = [gen.HEAD.format(title=esc(title),
                           description=esc("%s — %s, Imam Mohamed Refaei." % (args.title_en, label)),
                           robots="", canonical=canonical).replace("</style>\n<script defer", CSS + (CSS_CARDS if args.theme == "cards" else "") + "</style>\n<script defer", 1)]
    doc.append('<main class="bk">\n')
    doc.append('<p class="crumb"><a href="/islamic/">Islamic Studies</a> &rsaquo; '
               '<a href="%s">%s</a> &rsaquo; <span class="nw">Lesson %s</span></p>\n' % (esc(href), esc(label), esc(args.lesson)))
    doc.append('<h1 class="u-title">%s<span class="u-title-ar" lang="ar" dir="rtl">%s</span></h1>\n'
               % (esc(args.title_en), esc(args.title_ar)))
    doc.append('<p class="u-topic">%d pages &middot; tap a card on the page to hear it.</p>\n' % len(pages))
    pdf_name = args.pdf or ("lesson-%02d.pdf" % int(args.lesson))
    pdf_path = os.path.join(args.src, pdf_name)
    dl_html = ''
    doc.append('<div class="bar">'
               '<button class="navbtn" id="prev" type="button" aria-label="Previous page">&#8249; Previous</button>'
               '<span class="pcount" id="num">1 / %d</span>'
               '<button class="navbtn" id="next" type="button" aria-label="Next page">Next &#8250;</button>'
               '<button class="playpage" id="playPage" type="button" aria-pressed="false">Play the page</button>'
               '%s</div>\n' % (len(pages), dl_html))
    alt_label = args.alt_label or ("Lesson %s" % args.lesson)
    doc.append('<div class="wrap" id="wrap"><img id="pg" src="%s" alt="%s page 1">'
               '<div id="hits"></div><div class="load"><div class="spin"></div></div></div>\n'
               % (esc(pages[0]), esc(alt_label)))
    cards = []
    if os.path.isfile(pdf_path):
        cards.append('<div class="dl-card"><a class="btn gold dl-btn" href="%s" download="%s">'
                     '<span class="dl-ico" aria-hidden="true">&#11015;</span>'
                     '<span><span class="dl-lbl">Download the lesson PDF</span>'
                     '<span class="dl-ar" lang="ar" dir="rtl">حَمِّلْ دَرْسَ الْكِتَابِ PDF</span></span></a>'
                     '<p class="dl-note">The whole lesson in one file, %d pages.</p></div>'
                     % (esc(pdf_name), esc(pdf_name), len(pages)))
    # read-and-write and games: the same two cards every Arabic unit has, shown
    # as soon as their pages exist in the lesson folder
    for slug, label_en, label_ar, note in (
            ("read-write", "Read and write", "اقْرَأْ وَاكْتَبْ",
             "The lesson's words, with a writing practice for each."),
            ("games", "Games", "أَلْعَابٌ", "Games made from this lesson's own questions.")):
        page = os.path.join(os.path.dirname(os.path.abspath(out_path)), slug, "index.html")
        if not os.path.isfile(page):
            page = os.path.join(args.src, slug, "index.html")
        if os.path.isfile(page):
            cards.append('<div class="dl-card"><a class="btn gold dl-btn" href="%s/index.html">'
                         '<span class="dl-ico" aria-hidden="true">&#9654;</span>'
                         '<span><span class="dl-lbl">%s</span>'
                         '<span class="dl-ar" lang="ar" dir="rtl">%s</span></span></a>'
                         '<p class="dl-note">%s</p></div>'
                         % (slug, esc(label_en), esc(label_ar), esc(note)))
    nxt = str(int(args.lesson) + 1)
    sib = os.path.join(os.path.dirname(os.path.abspath(args.src)), "lesson-%02d" % int(nxt), "index.html")
    if titles.get(nxt) and os.path.isfile(sib):
        t2 = titles[nxt]
        cards.append('<div class="rel-card"><a class="rel-btn" href="/islamic/muslim-child/lesson-%02d/">'
                     '<span><span class="rel-lbl">Next: Lesson %s in this series '
                     '<span aria-hidden="true">&#8594;</span></span>'
                     '<span class="rel-title">%s</span>'
                     '<span class="rel-ar" lang="ar" dir="rtl">%s</span></span></a></div>'
                     % (int(nxt), esc(nxt), esc(t2.get("titleEn", "")), esc(t2.get("titleAr", ""))))
    doc.extend(c + "\n" for c in cards)
    doc.append('<p class="hint">Tap a card to hear it. '
               '<span class="ar" lang="ar" dir="rtl">اِضْغَطْ عَلَى الْبِطَاقَةِ لِتَسْمَعَهَا.</span></p>\n')
    doc.append('</main>\n')
    doc.append(gen.FOOT)
    doc.append('<script>%s</script>\n' % (JS % (json.dumps(pages), json.dumps(hits, ensure_ascii=False),
                                                  json.dumps(page_audio, ensure_ascii=False),
                                                  esc(args.audio_base), prefix, esc(alt_label))))
    doc.append('<script defer src="/assets/header-nav.js"></script>\n</body></html>\n')
    open(out_path, "w", encoding="utf-8").write("".join(doc))
    print("wrote %s (%d pages, %d cards)" % (out_path, len(pages), sum(len(v) for v in hits.values())))


if __name__ == "__main__":
    main()
