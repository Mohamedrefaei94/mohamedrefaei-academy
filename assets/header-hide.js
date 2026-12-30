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
  "#mhInstall{display:none}",
  "@media(max-width:1024px){",
  "header{position:fixed!important;top:0!important;left:0!important;right:0!important;z-index:900!important;display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;padding:7px 10px!important;min-height:0!important;transition:transform .28s ease;will-change:transform}",
  "header.hdr-hide{transform:translateY(-105%)}",
  "header .brand-row{display:flex!important;align-items:center!important;gap:8px!important;flex:1 1 auto!important;min-width:0!important;flex-wrap:nowrap!important}",
  "header .logo-mark{width:34px!important;height:34px!important}",
  "header .logo-text{display:flex!important;flex-direction:column!important;line-height:1.06!important;min-width:0!important}",
  "header .lg-title{font-size:12.5px!important;letter-spacing:.03em!important;white-space:nowrap!important}",
  "header .lg-name{font-size:12px!important;white-space:nowrap!important;opacity:.92}",
  "header nav{display:none!important}",
  "header .socials{display:none!important}",
  "#mhCore{display:none;align-items:center;gap:12px;margin-inline-start:auto}",
  "#mhCore a{color:#faf8f1;text-decoration:none;font-size:13px;white-space:nowrap;display:inline-flex;align-items:center;gap:5px}",
  "#mhLang{display:inline-block;border:0;border-radius:8px;background:#d6ad58;color:#092b24;font:bold 12px Arial;padding:7px 9px;min-height:34px;cursor:pointer}",
  "#mhInstall{border:1px solid #ffffff33;border-radius:8px;background:#d6ad58;color:#092b24;width:38px;height:34px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
  "#mhInstall{margin-inline:12px}",
  "#soc-quran-top,.soc-quran-top{margin-inline-end:4px}",
  "#mhLang{margin-inline-start:9px}",
  "#mhBtn{margin-inline-start:9px}",
  "#mhCore{margin-inline-start:9px}",
  "#mhBtn{border:1px solid #ffffff33;border-radius:8px;background:#0f3b31;color:#faf8f1;width:38px;height:34px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
  "#mhPanel{display:none;position:absolute;top:100%;left:0;right:0;background:#092b24;border-top:1px solid #ffffff1f;box-shadow:0 14px 30px #00000055;padding:12px 14px 16px;z-index:950;max-height:calc(100vh - 56px);overflow:auto}",
  "body.mh-open #mhPanel{display:block}",
  "#mhPanel .mh-soc{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}",
  "#mhPanel .mh-links{display:flex;flex-direction:column}",
  "#mhPanel .mh-links a{color:#faf8f1;text-decoration:none;font-size:16px;padding:11px 4px;border-bottom:1px solid #ffffff14;display:flex;align-items:center;gap:8px}",
  "#mhPanel .mh-links a:last-child{border-bottom:0}",
  "#mhPanel .mh-grp{border-bottom:1px solid #ffffff14}",
  "#mhPanel .mh-grp:last-child{border-bottom:0}",
  "#mhPanel .mh-grpbtn{width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;background:none;border:0;color:#faf8f1;font:16px Arial;padding:11px 4px;cursor:pointer;text-align:left}",
  "#mhPanel .mh-caret{font-size:12px;opacity:.85}",
  "#mhPanel .mh-sub{display:none;padding:0 0 8px 0}",
  "#mhPanel .mh-sub.on{display:block}",
  "#mhPanel .mh-sub a{font-size:14px;padding:8px 4px 8px 18px;border-bottom:1px dashed #ffffff12;color:#e9e2d0}",
  "#mhPanel .mh-sub a:last-child{border-bottom:0}",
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
  /* The drawer shows the top level only. A menu that holds sections (Islamic
     Studies, More) is one row with a caret that opens its list underneath, so
     the phone menu stays short instead of listing every section loose. */
  function fillLinks(){
    links.innerHTML="";
    if(!nav)return;
    var LANG=(document.documentElement.lang||"en").toLowerCase();
    function group(el,label){
      var row=document.createElement("div");row.className="mh-grp";
      var head=document.createElement("button");head.type="button";head.className="mh-grpbtn";
      head.setAttribute("aria-expanded","false");
      var t=document.createElement("span");t.textContent=label;
      var c=document.createElement("span");c.className="mh-caret";c.textContent="\u25BE";
      head.appendChild(t);head.appendChild(c);
      var box=document.createElement("div");box.className="mh-sub";
      var main=el.querySelector("a");
      if(main){
        var first=document.createElement("a");
        first.href=main.getAttribute("href")||"/islamic";
        first.textContent=(LANG.indexOf("ar")===0?"\u0627\u0641\u062a\u062d ":"Open ")+label;
        box.appendChild(first);
      }
      var ul=el.querySelector("ul.nsub");
      if(ul){Array.prototype.forEach.call(ul.querySelectorAll("a"),function(a){box.appendChild(a.cloneNode(true));});}
      head.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();
        var on=box.classList.toggle("on");head.setAttribute("aria-expanded",on?"true":"false");});
      row.appendChild(head);row.appendChild(box);links.appendChild(row);
    }
    var kids=nav.children;
    for(var i=0;i<kids.length;i++){
      var el=kids[i];
      if(el.tagName==="A"){links.appendChild(el.cloneNode(true));continue;}
      if(el.classList&&el.classList.contains("ndrop")){
        var mainA=el.querySelector("a");
        var lab=mainA?((LANG.indexOf("ar")===0?(mainA.getAttribute("data-ar")||mainA.textContent):(mainA.textContent||mainA.getAttribute("data-en")))||"").trim():"";
        if(el.classList.contains("nmore"))lab=(LANG.indexOf("ar")===0?"\u0627\u0644\u0645\u0632\u064a\u062f":"More");
        if(lab)group(el,lab);
      }
    }
  }
  fillLinks();
  panel.appendChild(socRow);panel.appendChild(links);

  /* ---- install (add to home screen) ---- */
  var installBtn=document.createElement("button");
  installBtn.id="mhInstall";installBtn.type="button";
  installBtn.setAttribute("aria-label","Install the app");
  installBtn.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v11"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M4 17.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1.5"/></svg>';
  var deferredPrompt=null;
  function isStandalone(){
    try{
      if(window.navigator.standalone)return true;
      if(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)return true;
      if(window.matchMedia&&window.matchMedia("(display-mode: minimal-ui)").matches)return true;
    }catch(e){}
    return false;
  }
  function hideInstall(){if(installBtn.parentNode)installBtn.style.display="none";}
  /* is the app already on the home screen? standalone display, the appinstalled
     flag, or the browser's own list of related installed apps. */
  var INST_KEY="ea-app-installed";
  function markInstalled(v){try{ if(v)localStorage.setItem(INST_KEY,String(Date.now())); else localStorage.removeItem(INST_KEY); }catch(e){}}
  function flagInstalled(){
    try{
      var v=localStorage.getItem(INST_KEY);
      if(!v)return false;
      if(v==="1")return true;                      /* older flag */
      var age=Date.now()-parseInt(v,10);
      if(!(age>=0)||age>5184000000){ localStorage.removeItem(INST_KEY); return false; } /* 60 days */
      return true;
    }catch(e){ return false; }
  }
  function relatedApps(cb){
    try{
      if(navigator.getInstalledRelatedApps){
        navigator.getInstalledRelatedApps().then(function(list){
          if(list&&list.length){ markInstalled(true); cb(true); return; }
          if(flagInstalled()&&!isStandalone())markInstalled(false);
          cb(isStandalone());
        }).catch(function(){ cb(isStandalone()||flagInstalled()); });
        return;
      }
    }catch(e){}
    cb(isStandalone()||flagInstalled());
  }
  function isIOS(){
    var ua=navigator.userAgent||"";
    return /iPad|iPhone|iPod/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  }
  function shareSheet(){
    var old=document.getElementById("mhInstallSheet");if(old)old.remove();
    var wrap=document.createElement("div");
    wrap.id="mhInstallSheet";
    wrap.style.cssText="position:fixed;inset:0;background:#00000080;z-index:1200;display:flex;align-items:flex-end;justify-content:center";
    var ar=false;
    var box=document.createElement("div");
    box.style.cssText="background:#faf8f1;color:#092b24;width:100%;max-width:520px;border-radius:16px 16px 0 0;padding:18px 18px 84px;box-shadow:0 -10px 40px #0006;font:15px/1.7 Arial;direction:"+(ar?"rtl":"ltr");
    box.innerHTML=
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">'+
      '<span style="width:34px;height:34px;border-radius:9px;background:#092b24;display:inline-flex;align-items:center;justify-content:center">'+
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#d6ad58" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="M8 8l4-4 4 4"/><path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg></span>'+
      '<b style="font-size:17px">'+(ar?"ثبّت التطبيق على شاشتك":"Add the app to your home screen")+'</b></div>'+
      '<div style="margin-bottom:12px">'+(ar?"على الآيفون والآيباد، التثبيت بيتم من متصفح سفاري:":"On iPhone and iPad you install it from Safari:")+'</div>'+
      '<div style="display:flex;align-items:center;gap:10px;background:#efe9d8;border-radius:10px;padding:10px 12px;margin-bottom:8px">'+
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#092b24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>'+
      '<span>'+(ar?"١. دوس زرار المشاركة (المربع اللي فيه سهم طالع) في شريط سفاري.":"1. Tap the Share button (the square with the arrow) in Safari.")+'</span></div>'+
      '<div style="display:flex;align-items:center;gap:10px;background:#efe9d8;border-radius:10px;padding:10px 12px;margin-bottom:8px">'+
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#092b24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>'+
      '<span>'+(ar?"٢. اختار «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).":"2. Choose \u201cAdd to Home Screen\u201d.")+'</span></div>'+
      '<div style="display:flex;align-items:center;gap:10px;background:#efe9d8;border-radius:10px;padding:10px 12px;margin-bottom:14px">'+
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#092b24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'+
      '<span>'+(ar?"٣. دوس «إضافة»، وهتلاقي أيقونة الالموقع على الشاشة تفتح على طول من غير شريط المتصفح.":"3. Tap \u201cAdd\u201d, and the Refaei icon appears on your screen and opens without the browser bar.")+'</span></div>'+
      '<button id="mhInstallClose" style="width:100%;border:0;border-radius:10px;background:#092b24;color:#faf8f1;font:bold 16px Arial;padding:13px;cursor:pointer">'+(ar?"تمام":"Got it")+'</button>';
    wrap.appendChild(box);
    document.body.appendChild(wrap);
    wrap.addEventListener("click",function(e){if(e.target===wrap)wrap.remove();});
    document.getElementById("mhInstallClose").onclick=function(){wrap.remove();};
  }
  function isAndroid(){
    var ua=navigator.userAgent||"";
    return /Android/i.test(ua);
  }
  function androidSheet(){
    var old=document.getElementById("mhInstallSheet");if(old)old.remove();
    var wrap=document.createElement("div");
    wrap.id="mhInstallSheet";
    wrap.style.cssText="position:fixed;inset:0;background:#00000080;z-index:1200;display:flex;align-items:flex-end;justify-content:center";
    var box=document.createElement("div");
    box.style.cssText="background:#faf8f1;color:#092b24;width:100%;max-width:520px;border-radius:16px 16px 0 0;padding:18px 18px 84px;box-shadow:0 -10px 40px #0006;font:15px/1.7 Arial;direction:ltr;text-align:left";
    function row(n,txt){
      return '<div style="display:flex;align-items:flex-start;gap:10px;background:#efe9d8;border-radius:10px;padding:10px 12px;margin-bottom:8px">'+
        '<span style="flex:0 0 auto;width:22px;height:22px;border-radius:6px;background:#092b24;color:#d6ad58;font:bold 12px Arial;display:flex;align-items:center;justify-content:center">'+n+'</span>'+
        '<span>'+txt+'</span></div>';
    }
    box.innerHTML=
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">'+
      '<span style="width:34px;height:34px;border-radius:9px;background:#092b24;display:inline-flex;align-items:center;justify-content:center">'+
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#d6ad58" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="M8 8l4-4 4 4"/><path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg></span>'+
      '<b style="font-size:17px">Add the app to your home screen</b></div>'+
      '<div style="margin-bottom:12px">On Android you install it from Chrome:</div>'+
      row('1','1. Open <b>mohamedrefaei.com</b> in Chrome.')+
      row('2','2. Tap the <b>three dots</b> at the top right of Chrome.')+
      row('3','3. Tap <b>Install app</b> (on some phones: <b>Add to Home screen</b>).')+
      row('4','4. Confirm <b>Install</b>. The icon appears on your home screen and opens without the browser bar.')+
      '<div style="margin:6px 0 14px;font-size:14px;color:#4a5a54">If Chrome shows neither option, the app is already installed: open it from your home screen.</div>'+
      '<button id="mhInstallClose" style="width:100%;border:0;border-radius:10px;background:#092b24;color:#faf8f1;font:bold 16px Arial;padding:13px;cursor:pointer">Got it</button>';
    wrap.appendChild(box);
    document.body.appendChild(wrap);
    wrap.addEventListener("click",function(e){if(e.target===wrap)wrap.remove();});
    document.getElementById("mhInstallClose").onclick=function(){wrap.remove();};
  }
  /* test hook: ?sheettest=android or ?sheettest=ios renders that sheet once */
  try{
    var _st=(location.search.match(/sheettest=(android|ios)/)||[])[1];
    if(_st) window.addEventListener("load",function(){setTimeout(function(){ _st==="android"?androidSheet():shareSheet(); },700);});
  }catch(e){}
  installBtn.addEventListener("click",function(){
    if(isStandalone()||flagInstalled()){ markInstalled(true); hideInstall(); return; }
    if(deferredPrompt&&deferredPrompt.prompt){
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function(){deferredPrompt=null;}).catch(function(){});
      return;
    }
    if(isAndroid()){ androidSheet(); return; }
    shareSheet();
  });
  window.addEventListener("beforeinstallprompt",function(e){
    e.preventDefault();deferredPrompt=e;
    if(!isStandalone())installBtn.style.display="";
  });
  window.addEventListener("appinstalled",function(){ markInstalled(true); hideInstall(); });
  if(isStandalone())installBtn.style.display="none";
  try{ if(/[?&]installed=1/.test(location.search)){ markInstalled(true); hideInstall(); } }catch(e){}
  relatedApps(function(inst){ if(inst)hideInstall(); });

  hd.appendChild(core);hd.appendChild(installBtn);hd.appendChild(lang);hd.appendChild(btn);hd.appendChild(panel);

  function setOpen(v){
    document.body.classList.toggle("mh-open",v);
    btn.setAttribute("aria-expanded",v?"true":"false");
  }
  btn.addEventListener("click",function(e){e.stopPropagation();fillLinks();setOpen(!document.body.classList.contains("mh-open"));});
  panel.addEventListener("click",function(e){if(e.target.closest("a")){setOpen(false);}});
  document.addEventListener("click",function(e){if(document.body.classList.contains("mh-open")&&!hd.contains(e.target)){setOpen(false);}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")setOpen(false);});

  var mq=window.matchMedia("(max-width:1024px)");
  function layout(){
    if(!mq.matches){document.body.style.paddingTop="";document.documentElement.style.scrollPaddingTop="";return;}
    var h=Math.round(hd.getBoundingClientRect().height)||48;
    document.body.style.paddingTop=h+"px";
    document.documentElement.style.scrollPaddingTop=(h+12)+"px";
  }
  window.addEventListener("resize",layout);
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",layout);}else{layout();}
  setTimeout(layout,300);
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
  if(mq.addEventListener){mq.addEventListener("change",function(){apply();layout();});}else if(mq.addListener){mq.addListener(function(){apply();layout();});}
  apply();
})();
