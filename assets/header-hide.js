/* Phone header: one line, everything else behind the menu button.
   The header also slides away while you read down and returns when you scroll up. */
(function(){
  var hd=document.querySelector("header");
  if(!hd)return;
  var nav=hd.querySelector("nav");
  var socials=hd.querySelector(".socials");
  var langBtn=nav?nav.querySelector("button"):null;

  var st=document.createElement("style");
  st.textContent=[
  "#mhPanel,#mhCore,#mhBtn,#mhLang{display:none}",
  "@media(max-width:1024px){",
  "header{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;padding:7px 10px!important;min-height:0!important;transition:transform .28s ease;will-change:transform}",
  "header.hdr-hide{transform:translateY(-105%)}",
  "header .brand-row{display:flex!important;align-items:center!important;gap:8px!important;flex:1 1 auto!important;min-width:0!important;flex-wrap:nowrap!important}",
  "header .logo-mark{width:34px!important;height:34px!important}",
  "header .logo-text{display:flex!important;flex-direction:column!important;line-height:1.06!important;min-width:0!important}",
  "header .lg-academy{font-size:12.5px!important;letter-spacing:.03em!important;white-space:nowrap!important}",
  "header .lg-name{font-size:12px!important;white-space:nowrap!important;opacity:.92}",
  "header nav{display:none!important}",
  "header .socials{display:none!important}",
  "#mhCore{display:none;align-items:center;gap:12px;margin-inline-start:auto}",
  "#mhCore a{color:#faf8f1;text-decoration:none;font-size:13px;white-space:nowrap;display:inline-flex;align-items:center;gap:5px}",
  "#mhLang{display:inline-block;border:0;border-radius:8px;background:#d6ad58;color:#092b24;font:bold 12px Arial;padding:7px 9px;min-height:34px;cursor:pointer}",
  "#mhBtn{border:1px solid #ffffff33;border-radius:8px;background:#0f3b31;color:#faf8f1;width:38px;height:34px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
  "#mhPanel{display:none;position:absolute;top:100%;left:0;right:0;background:#092b24;border-top:1px solid #ffffff1f;box-shadow:0 14px 30px #00000055;padding:12px 14px 16px;z-index:950;max-height:calc(100vh - 56px);overflow:auto}",
  "body.mh-open #mhPanel{display:block}",
  "#mhPanel .mh-soc{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}",
  "#mhPanel .mh-links{display:flex;flex-direction:column}",
  "#mhPanel .mh-links a{color:#faf8f1;text-decoration:none;font-size:16px;padding:11px 4px;border-bottom:1px solid #ffffff14;display:flex;align-items:center;gap:8px}",
  "#mhPanel .mh-links a:last-child{border-bottom:0}",
  "}",
  "@media(min-width:768px) and (max-width:1024px){#mhCore{display:flex}}",
  "@media(max-width:767px){#mhCore{display:none!important}}"
  ].join("\n");
  document.head.appendChild(st);

  var btn=document.createElement("button");
  btn.id="mhBtn";btn.type="button";btn.setAttribute("aria-label","Menu");btn.setAttribute("aria-expanded","false");
  btn.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

  var lang=document.createElement("button");
  lang.id="mhLang";lang.type="button";lang.textContent="العربية";
  lang.addEventListener("click",function(){
    if(window.toggleLanguage){window.toggleLanguage();}
    else if(window.toggleLang){window.toggleLang();}
    else if(langBtn){langBtn.click();}
    setTimeout(function(){lang.textContent=(document.documentElement.lang==="ar")?"English":"العربية";},60);
  });

  var core=document.createElement("div");
  core.id="mhCore";
  if(nav){
    ["/read","/games","/board"].forEach(function(h){
      var a=nav.querySelector('a[href="'+h+'"]');
      if(a){var c=a.cloneNode(true);c.querySelectorAll("svg").forEach(function(s){s.removeAttribute("width");s.setAttribute("width","14");s.setAttribute("height","14");});core.appendChild(c);}
    });
  }

  var panel=document.createElement("div");
  panel.id="mhPanel";
  var socRow=document.createElement("div");socRow.className="mh-soc";
  if(socials){socials.querySelectorAll("a").forEach(function(a){socRow.appendChild(a.cloneNode(true));});}
  var links=document.createElement("div");links.className="mh-links";
  if(nav){nav.querySelectorAll("a").forEach(function(a){links.appendChild(a.cloneNode(true));});}
  panel.appendChild(socRow);panel.appendChild(links);

  hd.appendChild(core);hd.appendChild(lang);hd.appendChild(btn);hd.appendChild(panel);

  function setOpen(v){
    document.body.classList.toggle("mh-open",v);
    btn.setAttribute("aria-expanded",v?"true":"false");
  }
  btn.addEventListener("click",function(e){e.stopPropagation();setOpen(!document.body.classList.contains("mh-open"));});
  panel.addEventListener("click",function(e){if(e.target.closest("a")){setOpen(false);}});
  document.addEventListener("click",function(e){if(document.body.classList.contains("mh-open")&&!hd.contains(e.target)){setOpen(false);}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")setOpen(false);});

  var mq=window.matchMedia("(max-width:1024px)");
  var last=window.pageYOffset||window.scrollY||0, tick=false;
  function apply(){
    tick=false;
    var y=window.pageYOffset||window.scrollY||0;
    if(!mq.matches){hd.classList.remove("hdr-hide");last=y;return;}
    if(y<=60){hd.classList.remove("hdr-hide");}
    else if(y>last+6){hd.classList.add("hdr-hide");setOpen(false);}
    else if(y<last-6){hd.classList.remove("hdr-hide");}
    last=y;
  }
  window.addEventListener("scroll",function(){
    if(tick)return;tick=true;
    if(window.requestAnimationFrame){requestAnimationFrame(apply);}else{setTimeout(apply,60);}
  },{passive:true});
  if(mq.addEventListener){mq.addEventListener("change",apply);}else if(mq.addListener){mq.addListener(apply);}
  apply();
})();
