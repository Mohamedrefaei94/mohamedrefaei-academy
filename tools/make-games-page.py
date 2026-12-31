#!/usr/bin/env python3
"""Build a play-first games page from one spec file (Arabic units or religion lessons).

    python3 tools/make-games-page.py <spec.json> <out-dir> [--series unit|lesson] [--back URL]

Every game type is its own game, with three levels that unlock in turn, a round of
six questions each, stars, and no punishment: a wrong answer shows the right one and
moves on. No timer. Content comes only from the spec.
"""
import json, os, sys, html, random, re

LABELS = {
    "fill":   ("أَكْمِلِ الْفَرَاغَ", "Fill the blank"),
    "word":   ("اخْتَرِ الْكَلِمَةَ", "Choose the word"),
    "match":  ("صِلِ الْكَلِمَةَ بِمَعْنَاهَا", "Match"),
    "order":  ("رَتِّبِ الْجُمْلَةَ", "Put it in order"),
    "letters": ("الْحَرْفُ النَّاقِصُ", "The missing letter"),
    "odd":    ("الْكَلِمَةُ الدَّخِيلَةُ", "The odd one out"),
    "tf":     ("صَحّ أَمْ خَطَأ", "True or false"),
    "listen": ("اسْتَمِعْ وَاخْتَرْ", "Listen and choose"),
}
ORDER = ["fill", "word", "match", "order", "letters", "odd", "tf", "listen"]
LEVELS = ["سَهْل", "مُتَوَسِّط", "صَعِيب"]
CHARACTERS = ["محمد", "مريم", "الجد", "الجدة"]

CSS = """
:root{--teal:#092b24;--gold:#d6ad58;--paper:#faf8f1;--ink:#14211d;--ink2:#4a5a54;--line:#e3ddc9;--ok:#0b6b52;--no:#b4423a}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.7 Arial,Helvetica,sans-serif}
.book{max-width:900px;margin:0 auto;padding:20px 4% 70px}
.crumb{font-size:14px;color:#6b7a72;margin:0 0 10px}
.crumb a{color:var(--ok);text-decoration:none;font-weight:bold}
h1{font-size:clamp(23px,5vw,30px);color:var(--teal);margin:0 0 2px;unicode-bidi:plaintext}
h1 .ar{display:block;font-family:"Scheherazade New",serif;font-size:clamp(24px,6vw,32px);color:var(--ok);direction:rtl}
.hud{display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:#fffdf6;border:2px solid var(--line);
  border-radius:14px;padding:10px 14px;margin:14px 0}
.hud .star{color:var(--gold);font-size:20px}
.hud .pt{font-weight:bold;color:var(--teal)}
.hud .badge{margin-inline-start:auto;background:var(--teal);color:var(--gold);border-radius:999px;padding:4px 14px;font-size:14px;font-weight:bold}
.hud .badge[hidden]{display:none}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}
.tile{background:#fff;border:2px solid var(--line);border-radius:16px;padding:14px;cursor:pointer;text-align:right}
.tile:hover{border-color:var(--gold)}
.tile .nm{font-family:"Scheherazade New",serif;font-size:23px;color:var(--teal);direction:rtl;line-height:1.5}
.tile .en{font-size:13px;color:var(--ink2)}
.pips{display:flex;gap:6px;margin-top:8px}
.pip{width:26px;height:8px;border-radius:999px;background:#e6dfc9}
.pip.on{background:var(--ok)}
.pip.now{background:var(--gold)}
.round{display:none}
.round.on{display:block}
.topbar{display:flex;align-items:center;gap:10px;margin:0 0 10px;flex-wrap:wrap}
.back{background:#fff;border:2px solid var(--line);border-radius:10px;padding:6px 12px;cursor:pointer;font-size:15px;color:var(--teal);font-weight:bold}
.dots{display:flex;gap:5px;margin-inline-start:auto}
.dot{width:10px;height:10px;border-radius:50%;background:#e6dfc9}
.dot.ok{background:var(--ok)}.dot.now{background:var(--gold)}
.bubble{display:flex;gap:10px;align-items:flex-start;background:#eef3ee;border-radius:14px;padding:10px 14px;margin:0 0 14px}
.bubble b{color:var(--teal)}
.bubble .say{font-size:15px}
.card{background:#fffdf6;border:2px solid var(--line);border-radius:16px;padding:16px}
.qar{font-family:"Scheherazade New",serif;font-size:clamp(21px,5vw,26px);line-height:1.9;direction:rtl;text-align:right;margin:0 0 12px}
input[type=text]{width:100%;font-family:"Scheherazade New",serif;font-size:22px;direction:rtl;padding:10px 12px;
  border:2px solid var(--line);border-radius:10px;background:#fff;margin:0 0 10px}
.opts{display:flex;flex-direction:column;gap:8px}
.opt{background:#fff;border:2px solid var(--line);border-radius:12px;padding:10px 14px;cursor:pointer;
  font-family:"Scheherazade New",serif;font-size:22px;direction:rtl;text-align:right}
.opt:hover{border-color:var(--gold)}
.opt.ok{background:#e7f4ec;border-color:var(--ok)}
.opt.no{background:#fbeceb;border-color:var(--no)}
.btn{background:var(--teal);color:var(--gold);border:2px solid var(--teal);border-radius:12px;padding:10px 18px;font-size:16px;font-weight:bold;cursor:pointer}
.btn.ghost{background:#fff;color:var(--teal)}
.fb{font-size:16px;font-weight:bold;margin:10px 0 0}
.fb.ok{color:var(--ok)}.fb.no{color:var(--no)}
.fb .en{display:block;font-size:14px;font-weight:normal;color:var(--ink2);margin-top:2px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}
.pict{font-size:46px;line-height:1;text-align:center;margin:0 0 6px}
.qen{font-size:14px;color:#5f6b64;margin:-6px 0 12px;direction:ltr;text-align:right;font-family:system-ui,sans-serif}
.opt .en{display:block;font-size:12px;color:#6b7a72;direction:ltr;text-align:right}
.pict{font-size:46px;line-height:1;text-align:center;margin:0 0 6px}
.chip{background:#fff;border:2px solid var(--line);border-radius:10px;padding:8px 12px;cursor:pointer;font-family:"Scheherazade New",serif;font-size:20px}
.chip.used{opacity:.35}
.build{min-height:52px;border:2px dashed #d8cfae;border-radius:12px;padding:8px 12px;margin:0 0 10px;
  font-family:"Scheherazade New",serif;font-size:22px;direction:rtl;text-align:right;background:#fff}
.match{display:flex;gap:16px;flex-wrap:wrap}
.match ul{list-style:none;margin:0;padding:0;flex:1 1 180px}
.match li{background:#fff;border:2px solid var(--line);border-radius:10px;padding:8px 12px;margin:0 0 8px;cursor:pointer;font-size:18px}
.match li.ar{font-family:"Scheherazade New",serif;font-size:22px;direction:rtl;text-align:right}
.match li.sel{border-color:var(--gold)}
.match li.done{background:#e7f4ec;border-color:var(--ok);cursor:default}
.pop{position:fixed;inset:0;background:rgba(9,43,36,.55);display:none;align-items:center;justify-content:center;padding:20px}
.pop.on{display:flex}
.pop .box{background:#fffdf6;border-radius:20px;padding:26px;text-align:center;max-width:420px}
.pop h3{margin:0 0 6px;color:var(--teal);font-size:22px}
.pop .big{font-size:40px;color:var(--gold)}
"""

JS = r"""
(function(){
  var D=window.GAME_DATA;
  var root=document.getElementById("games"), roundBox=document.getElementById("round");
  var starsEl=document.getElementById("stars"), ptEl=document.getElementById("pts"), badgeEl=document.getElementById("badge");
  var state={stars:0,pts:0,done:{}}, cur=null;
  var LV={easy:"سَهْل", hard:"أَصْعَب"};
  var PICT={"worship":"\uD83D\uDD4C","created":"\uD83C\uDF0D","purpose":"\uD83C\uDFAF","intention":"\uD83D\uDCAD","heart":"\u2764\uFE0F","tongue":"\uD83D\uDC45","limbs":"\uD83D\uDD90","smile":"\uD83D\uDE0A","lord":"\uD83E\uDD32","creator":"\u2728"};
  function norm(s){return (s||"").toString().toLowerCase().replace(/[\u064B-\u0652\u0670\u0640]/g,"")
    .replace(/[\u0623\u0625\u0622]/g,"\u0627").replace(/\u0649/g,"\u064A").replace(/\u0629/g,"\u0647")
    .replace(/[\u060C\u061B\u061F.,!?:]/g,"").replace(/\s+/g," ").trim();}
  function bare(s){return (s||"").replace(/[\u064B-\u0652\u0670\u0640]/g,"");}
  function stripAl(s){return norm(s).replace(/^ال/,"");}
  function same(a,b){return norm(a)===norm(b)||stripAl(a)===stripAl(b);}
  function right(a,q){return same(a,q.answer)||(q.ans_en&&norm(a)===norm(q.ans_en));}
  function say(who,txt){document.getElementById("say").innerHTML="<b>"+who+"</b> يقول: "+txt;}
  function upd(){
    starsEl.textContent=state.stars; ptEl.textContent=state.pts;
    var total=0, got=0;
    D.games.forEach(function(g){total+=keysOf(g).length; got+=Object.keys(state.done[g.type]||{}).length;});
    if(total&&got>=total){badgeEl.hidden=false; badgeEl.textContent="أتممت كل الألعاب";}
  }
  function shuffled(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function glossOf(w){var k=bare(w||""); return D.gloss[k]||D.gloss[k.replace(/^ال/,"")]||"";}
  function pict(q){var s=(q||"");for(var k in PICT){if(new RegExp("\\b"+k+"\\b","i").test(s))return PICT[k];}return "";}
  function poolOf(g,k){return g.items.filter(function(it){return (it.level||"easy")===k;});}
  function keysOf(g){var ks=[];["easy","hard"].forEach(function(k){if(poolOf(g,k).length)ks.push(k);});return ks;}
  function round6(l){var r=shuffled(l);while(r.length<6)r=r.concat(shuffled(l));return r.slice(0,6);}
  function choices(q,n){
    var ans=q.answer, pool=(q.options||[]).filter(function(o){return norm(o)!==norm(ans);});
    if(!pool.length) pool=(D.words||[]).filter(function(w){return norm(w)!==norm(ans);});
    pool=shuffled(pool).slice(0,Math.max(0,n-1));
    return shuffled([ans].concat(pool));
  }
  function optBtn(o){var g=glossOf(o);return '<button class="opt">'+o+(g?'<span class="en">'+g+'</span>':'')+'</button>';}
  function tile(g){
    var ks=keysOf(g), done=state.done[g.type]||{}, pips="";
    for(var l=0;l<ks.length;l++){pips+='<span class="pip '+(done[ks[l]]?"on":"")+'"></span>';}
    var lab=D.labels[g.type];
    var el=document.createElement("div");
    el.className="tile";
    el.innerHTML='<div class="nm">'+lab[0]+'</div><div class="en">'+lab[1]+'</div><div class="pips">'+pips+'</div>';
    el.onclick=function(){ start(g,0); };
    return el;
  }
  function grid(){
    root.innerHTML=""; roundBox.className="round"; root.style.display="";
    D.games.forEach(function(g){ root.appendChild(tile(g)); });
    say("مريم","اختَرْ لُعْبَةً وَنَلْعَبْ مَعًا.");
  }
  function start(g,idx){
    var ks=keysOf(g); if(!ks.length) return;
    idx=Math.min(idx,ks.length-1); var key=ks[idx];
    cur={g:g,idx:idx,key:key,easy:(key==="easy"),keys:ks,i:0,qs:round6(poolOf(g,key)),typing:false};
    root.style.display="none"; roundBox.className="round on";
    document.getElementById("rname").textContent=D.labels[g.type][0]+" · "+LV[key];
    draw();
  }
  function dots(){
    var d=document.getElementById("dots"); d.innerHTML="";
    cur.qs.forEach(function(_,i){var s=document.createElement("span");
      s.className="dot "+(i<cur.i?"ok":(i===cur.i?"now":""));d.appendChild(s);});
  }
  function draw(){
    dots();
    var box=document.getElementById("qbox");
    if(cur.i>=cur.qs.length){ finish(); return; }
    var q=cur.qs[cur.i], t=cur.g.type, h="", pic=cur.easy?pict(q.q):"";
    var qen=q.q_en?'<p class="qen">'+q.q_en+'</p>':"";
    if(t==="fill"){
      h=(pic?'<div class="pict">'+pic+'</div>':"")+'<p class="qar">'+(q.q||"")+'</p>'+qen;
      if(cur.typing){
        h+='<input id="ans" type="text" autocomplete="off" aria-label="answer">'+
           '<button class="btn" id="go">تَحَقَّقْ</button> <button class="btn ghost" id="hint">تَلْميح</button>';
      } else {
        h+='<div class="opts">';
        choices(q,cur.easy?3:4).forEach(function(o){h+=optBtn(o);});
        h+='</div>';
        if(!cur.easy) h+='<p style="margin:12px 0 0"><button class="btn ghost" id="typemode">اُكْتُبِ الإِجَابَةَ بِنَفْسِكَ</button></p>';
      }
    } else if(t==="letters"){
      h=(pic?'<div class="pict">'+pic+'</div>':"")+'<p class="qar">'+(q.q||"")+'</p>'+qen;
      var lans=q.answer, lo=shuffled(cur.g.items.map(function(i){return i.answer;}).filter(function(x){return norm(x)!==norm(lans);}));
      var lo2=shuffled([lans].concat(lo.slice(0,cur.easy?2:3)));
      h+='<div class="opts">'; lo2.forEach(function(o){h+='<button class="opt">'+o+'</button>';}); h+='</div>';
    } else if(t==="word"||t==="odd"||t==="listen"){
      h=(pic?'<div class="pict">'+pic+'</div>':"")+'<p class="qar">'+(q.q||"")+'</p>'+qen;
      if(t==="listen"){h+='<button class="btn ghost" id="play">شَغِّلِ الصَّوْت</button><div style="height:10px"></div>';}
      var os=(t==="listen")?(q.options||[]):choices(q,cur.easy?3:4);
      h+='<div class="opts">'; os.forEach(function(o){h+=optBtn(o);}); h+='</div>';
    } else if(t==="tf"){
      h=(pic?'<div class="pict">'+pic+'</div>':"")+'<p class="qar">'+(q.q||"")+'</p>'+qen+
        '<div class="opts"><button class="opt" data-v="صح">صَحّ<span class="en">true</span></button>'+
        '<button class="opt" data-v="خطأ">خَطَأ<span class="en">false</span></button></div>';
    } else if(t==="order"){
      var instr=(q.q||""), cut=instr.indexOf(":"), head="", tail=instr;
      if(cut>0){ head=instr.slice(0,cut+1); tail=instr.slice(cut+1); }
      var words=(tail.indexOf("/")>=0)? tail.split("/").map(function(w){return w.trim();}).filter(Boolean)
                                       : (q.answer||"").split(/\s+/).filter(Boolean);
      h=(head?'<p class="qar">'+head+'</p>':'')+qen+'<div class="build" id="build"></div><div class="chips">';
      shuffled(words).forEach(function(w){h+='<span class="chip" data-w="'+w+'">'+w+'</span>';});
      h+='</div>';
    } else if(t==="match"){
      var pairs=(q.pairs||[]).slice();
      if(cur.easy) pairs=pairs.slice(0,3);
      h='<p class="qar">'+(q.prompt_ar||"صِلِ الْكَلِمَةَ بِمَعْنَاهَا")+'</p>'+(q.q_en?'<p class="qen">'+q.q_en+'</p>':'')+'<div class="match"><ul>';
      pairs.forEach(function(p,i){h+='<li class="ar" data-side="a" data-pair="'+i+'">'+p[0]+'</li>';});
      h+='</ul><ul>';
      shuffled(pairs.map(function(p,i){return {en:p[1],i:i};})).forEach(function(p){h+='<li data-side="b" data-pair="'+p.i+'">'+p.en+'</li>';});
      h+='</ul></div>';
    }
    h+='<p class="fb" id="fb"></p>';
    box.innerHTML=h;
    bind(q,t);
    say(D.chars[cur.i%D.chars.length],"");
  }
  function good(msg,en){
    var fb=document.getElementById("fb");
    fb.className="fb ok"; fb.innerHTML="ما شاء الله! "+(msg||"")+(en?'<span class="en">'+en+'</span>':"");
    state.stars++; state.pts+=10; upd();
    setTimeout(next,1100);
  }
  function bad(right2,en){
    var fb=document.getElementById("fb");
    fb.className="fb no"; fb.innerHTML="الصَّوَاب: "+right2+(en?'<span class="en">'+en+'</span>':"");
    setTimeout(next,1900);
  }
  function next(){ cur.i++; draw(); }
  function bind(q,t){
    var go=document.getElementById("go");
    if(go) go.onclick=function(){
      var v=document.getElementById("ans").value;
      right(v,q)?good(q.answer,q.ans_en):bad(q.answer,q.ans_en);
    };
    var hint=document.getElementById("hint");
    if(hint) hint.onclick=function(){ say("الجد","أَوَّلُ حَرْفٍ: "+bare(q.answer).charAt(0)); };
    var tm=document.getElementById("typemode");
    if(tm) tm.onclick=function(){ cur.typing=true; draw(); };
    var play=document.getElementById("play");
    if(play) play.onclick=function(){ if(!q.audio){say("الجد","الصوت لسه ما اتسجلش.");return;}
      var a=new Audio(D.audio+q.audio); a.play().catch(function(){say("الجد","الصوت لسه ما اتسجلش.");}); };
    [].forEach.call(document.querySelectorAll(".opt"),function(b){
      b.onclick=function(){
        if(b.classList.contains("done")) return;
        var v=b.dataset.v||b.textContent;
        if(t==="tf"){ same(v,q.answer)?good(q.answer,q.ans_en):bad(q.answer,q.ans_en); return; }
        right(v,q)?good(q.answer,q.ans_en):bad(q.answer,q.ans_en);
      };
    });
    var build=document.getElementById("build");
    var total=(q.answer||"").split(/\s+/).filter(Boolean).length;
    [].forEach.call(document.querySelectorAll(".chip"),function(c){
      c.onclick=function(){ if(c.classList.contains("used"))return; c.classList.add("used");
        build.textContent=(build.textContent+" "+c.dataset.w).trim();
        if(build.textContent.split(/\s+/).filter(Boolean).length>=total){
          setTimeout(function(){ same(build.textContent,q.answer)?good(q.answer,q.ans_en):bad(q.answer,q.ans_en); },150);
        }
      };
    });
    var selA=null, selB=null;
    [].forEach.call(document.querySelectorAll(".match li"),function(li){
      li.onclick=function(){
        if(li.classList.contains("done"))return;
        if(!li.classList.contains("sel")){ li.classList.add("sel");
          if(li.dataset.side==="a"){ if(selA)selA.classList.remove("sel"); selA=li; } else { if(selB)selB.classList.remove("sel"); selB=li; }
        } else { li.classList.remove("sel"); if(li.dataset.side==="a")selA=null; else selB=null; return; }
        if(selA&&selB){
          if(selA.dataset.pair===selB.dataset.pair){ selA.classList.add("done"); selB.classList.add("done");
            selA.classList.remove("sel"); selB.classList.remove("sel"); selA=null; selB=null;
            if(document.querySelectorAll(".match li:not(.done)").length===0) good("",""); }
          else { selA.classList.remove("sel"); selB.classList.remove("sel"); selA=null; selB=null;
            var fb=document.getElementById("fb"); fb.className="fb no"; fb.textContent="مش متطابقين، جَرِّبْ تاني."; }
        }
      };
    });
  }
  function finish(){
    var key=cur.g.type; state.done[key]=state.done[key]||{}; state.done[key][cur.key]=1;
    upd();
    var box=document.getElementById("qbox");
    box.innerHTML='<p class="qar">أَحْسَنْت! خَلَّصْتَ الْمُسْتَوَى.</p>'+
      '<button class="btn" id="again">اِلْعَبْ تاني</button> <button class="btn ghost" id="back">كُلُّ الأَلْعَاب</button>';
    document.getElementById("again").onclick=function(){ start(cur.g,cur.idx); };
    document.getElementById("back").onclick=grid;
    if(cur.idx+1<cur.keys.length){ box.innerHTML+='<p class="fb ok">فَتَحْتَ مُسْتَوًى جَدِيدًا: '+LV[cur.keys[cur.idx+1]]+'</p>'; }
    say("محمد","ما شاء الله! ");
  }
  document.getElementById("rback").onclick=grid;
  grid(); upd();
})();
"""


def esc(v):
    return html.escape(str(v or ""), quote=True)


def _bare(s):
    return re.sub(r"[\u064B-\u0652\u0670\u0640]", "", s or "")


def enrich(spec):
    gloss = {}
    for w in spec.get("words", []):
        if w.get("ar"):
            gloss[_bare(w["ar"])] = w.get("en") or w.get("word_en") or ""
    tr = spec.get("tr", {}) or {}
    trq, tra = tr.get("q", {}), tr.get("a", {})
    items = []
    for g in spec.get("games", []):
        g = dict(g)
        t, ans = g.get("type"), g.get("answer") or ""
        en = g.get("answer_en") or gloss.get(_bare(ans)) or ""
        if t == "word":
            g["ans_en"] = en
            if not g.get("q_en"):
                g["q_en"] = "Which word means \u00ab%s\u00bb?" % en
        elif t == "odd":
            g["ans_en"] = en
            g.setdefault("q_en", "Which word is not from this lesson?")
        elif t == "tf":
            g["ans_en"] = "true" if _bare(ans).startswith("\u0635\u062d") else "false"
            g.setdefault("q_en", "Is this meaning correct?")
        elif t == "letters":
            m = re.search(r"\(([^)]+)\)", g.get("q", ""))
            g["ans_en"] = ""
            g.setdefault("q_en", "Which letter is missing?" + ((" " + m.group(1)) if m else ""))
        elif t == "match":
            g.setdefault("q_en", "Match the word with its meaning.")
        elif t == "fill":
            g["ans_en"] = g.get("answer_en") or gloss.get(_bare(ans)) or ""
            if not g.get("q_en"):
                g["q_en"] = trq.get(g.get("q", ""), "")
        elif t == "order":
            g["ans_en"] = g.get("answer_en") or tra.get(ans, "")
            g.setdefault("q_en", "Put the words in order to make a sentence.")
        items.append(g)
    mirror = []
    for g in items:
        if g.get("type") != "word" or g.get("dir") == "ar2en":
            continue
        en = gloss.get(_bare(g.get("answer", "")), "")
        opts = [gloss.get(_bare(o), "") for o in g.get("options", [])]
        opts = [o for o in opts if o]
        if en and len(opts) >= 3:
            mirror.append({"type": "word", "level": g.get("level", "easy"), "dir": "ar2en",
                           "q": "\u0645\u064e\u0627 \u0645\u064e\u0639\u0652\u0646\u064e\u0649 \u00ab%s\u00bb\u061f" % g["answer"],
                           "q_en": "What is the meaning of \u00ab%s\u00bb?" % g["answer"],
                           "options": opts, "answer": en, "ans_en": en})
    return items + mirror, gloss


def build(spec, back, series):
    games, labels = [], {}
    items, gloss = enrich(spec)
    for t in ORDER:
        group = [g for g in items if g.get("type") == t]
        if not group:
            continue
        games.append({"type": t, "items": group})
        labels[t] = LABELS[t]
    title_en = spec.get("title_en", "")
    title_ar = spec.get("title_ar", "")
    data = {"games": games, "labels": labels, "levels": LEVELS, "chars": CHARACTERS,
            "words": [w.get("ar", "") for w in spec.get("words", []) if w.get("ar")],
            "gloss": gloss, "audio": "/assets/arabic/audio/"}
    crumb = ('<p class="crumb"><a href="/arabic/children/">Arabic for Children</a> &rsaquo; '
             '<a href="%s">%s</a> &rsaquo; Games</p>' % (back, esc(title_en))) if series == "unit" else \
            ('<p class="crumb"><a href="/islamic/muslim-child/">What a Muslim Child Must Know</a> &rsaquo; '
             '<a href="%s">%s</a> &rsaquo; Games</p>' % (back, esc(title_en)))
    return ('<!doctype html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '<title>%s — Games</title>\n<link rel="stylesheet" href="/assets/pages.css">\n'
            '<style>@font-face{font-family:"Scheherazade New";src:url("/assets/fonts/scheherazade-new-400.woff2") format("woff2");font-weight:400;font-display:swap}\n%s</style>\n'
            '</head>\n<body>\n<main class="book">\n%s\n'
            '<h1>%s<span class="ar">أَلْعَابٌ</span></h1>\n'
            '<div class="hud"><span class="star">★</span><span class="pt" id="stars">0</span>'
            '<span>نجمة</span><span class="pt" id="pts">0</span><span>نقطة</span>'
            '<span class="badge" id="badge" hidden></span></div>\n'
            '<div class="bubble"><span>💬</span><span class="say" id="say"></span></div>\n'
            '<div class="grid" id="games"></div>\n'
            '<div class="round" id="round"><div class="topbar">'
            '<button class="back" id="rback">&#8592; كُلُّ الأَلْعَاب</button>'
            '<span id="rname"></span><span class="dots" id="dots"></span></div>'
            '<div class="card" id="qbox"></div></div>\n'
            '<p class="crumb"><a href="%s">&#8592; رجوع</a></p>\n'
            '</main>\n<script>window.GAME_DATA=%s;</script>\n<script>%s</script>\n</body></html>\n'
            % (esc(title_en), CSS, crumb, esc(title_en), back,
               json.dumps(data, ensure_ascii=False), JS))


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    spec = json.load(open(sys.argv[1], encoding="utf-8"))
    out_dir = sys.argv[2]
    series = "unit" if "unit" in spec and "lesson" not in spec else "lesson"
    n = int(spec.get("unit") if series == "unit" else spec["lesson"])
    back = ("/arabic/children/unit-%d/" % n) if series == "unit" else ("/islamic/muslim-child/lesson-%02d/" % n)
    os.makedirs(out_dir, exist_ok=True)
    open(os.path.join(out_dir, "index.html"), "w", encoding="utf-8").write(build(spec, back, series))
    print("games -> %s" % out_dir)


if __name__ == "__main__":
    main()
