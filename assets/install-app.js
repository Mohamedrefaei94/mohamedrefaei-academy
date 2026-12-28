/* Install-the-app button, shared by the board and any page that wants one. */
(function(){
  if("serviceWorker" in navigator&&!window.__eaSW){
    window.__eaSW=1;
    window.addEventListener("load",function(){
      navigator.serviceWorker.register("/sw-136.js?v=ef13ce6e",{updateViaCache:"none"}).catch(function(){});
    });
  }
  var deferred=null;
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;});
  window.addEventListener("appinstalled",function(){ markInstalled(true);
    [].forEach.call(document.querySelectorAll("[data-ea-install]"),function(b){b.style.display="none";});
  });
  var INST_KEY="ea-app-installed";
  function markInstalled(v){try{ if(v)localStorage.setItem(INST_KEY,String(Date.now())); else localStorage.removeItem(INST_KEY); }catch(e){}}
  function flagInstalled(){
    try{
      var v=localStorage.getItem(INST_KEY);
      if(!v)return false;
      if(v==="1")return true;
      var age=Date.now()-parseInt(v,10);
      if(!(age>=0)||age>5184000000){ localStorage.removeItem(INST_KEY); return false; }
      return true;
    }catch(e){ return false; }
  }
  function relatedApps(cb){
    try{
      if(navigator.getInstalledRelatedApps){
        navigator.getInstalledRelatedApps().then(function(list){
          if(list&&list.length){ markInstalled(true); cb(true); return; }
          if(flagInstalled()&&!standalone())markInstalled(false);
          cb(standalone());
        }).catch(function(){ cb(standalone()||flagInstalled()); });
        return;
      }
    }catch(e){}
    cb(standalone()||flagInstalled());
  }
  function standalone(){
    try{
      if(window.navigator.standalone)return true;
      if(window.matchMedia&&(window.matchMedia("(display-mode: standalone)").matches||window.matchMedia("(display-mode: minimal-ui)").matches))return true;
    }catch(e){}
    return false;
  }
  function iosSheet(){
    var old=document.getElementById("mhInstallSheet");if(old)old.remove();
    var ar=false;
    var wrap=document.createElement("div");
    wrap.id="mhInstallSheet";
    wrap.style.cssText="position:fixed;inset:0;background:#00000080;z-index:1200;display:flex;align-items:flex-end;justify-content:center";
    var box=document.createElement("div");
    box.style.cssText="background:#faf8f1;color:#092b24;width:100%;max-width:520px;max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;padding:20px 18px 26px;box-shadow:0 -10px 40px #0006;font:16.5px/1.75 Arial,Helvetica,sans-serif;direction:"+(ar?"rtl":"ltr")+";text-align:"+(ar?"right":"left");
    function row(icon,txt){
      return '<div style="display:flex;align-items:flex-start;gap:12px;background:#efe9d8;border-radius:12px;padding:12px 14px;margin-bottom:10px">'+
        '<span style="flex:0 0 auto;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center">'+icon+'</span>'+
        '<span style="font-size:16.5px;line-height:1.6">'+txt+'</span></div>';
    }
    var icoShare='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#092b24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
    var icoAdd='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#092b24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7"/><path d="M8.5 12h7"/></svg>';
    var icoOk='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#092b24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
    box.innerHTML=
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">'+
        '<span style="width:38px;height:38px;border-radius:10px;background:#092b24;display:inline-flex;align-items:center;justify-content:center">'+
        '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#d6ad58" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="M8 8l4-4 4 4"/><path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg></span>'+
        '<b style="font-size:21px">'+(ar?"ثبّت التطبيق":"Install the app")+'</b></div>'+
      '<div style="margin:4px 0 14px;font-size:16px;color:#4a5a54">'+(ar?"ضيف الموقع على شاشتك، وهيفتح زي أي تطبيق.":"Add the site to your home screen: it opens like an app.")+'</div>'+
      row(icoShare, ar?"١. افتح <b>mohamedrefaei.com</b> في <b>سفاري</b> (مش كروم).":"1. Open <b>mohamedrefaei.com</b> in <b>Safari</b> (not Chrome).")+
      row(icoShare, ar?"٢. دوس زرار <b>المشاركة</b> — المربع اللي فيه سهم، فوق أو تحت في سفاري.":"2. Tap the <b>Share</b> button — the square with the arrow, top or bottom of Safari.")+
      row(icoAdd, ar?"٣. انزل لتحت ودوس <b>«إضافة إلى الشاشة الرئيسية»</b>.":"3. Scroll down and tap <b>&ldquo;Add to Home Screen&rdquo;</b>.")+
      row(icoOk, ar?"٤. دوس <b>«إضافة»</b> فوق يمين — الأيقونة هتظهر على شاشتك.":"4. Tap <b>&ldquo;Add&rdquo;</b> in the top-right corner — the icon appears on your home screen.")+
      '<div style="margin:6px 0 10px;font-size:15.5px;color:#4a5a54">'+(ar?"مش تحميل من App Store: مفيش حساب ولا دفع.":"It is not an App Store download: no account and no payment.")+'</div>'+
      '<div style="margin:0 0 12px;font-size:15.5px;color:#4a5a54">'+(ar?"على أندرويد: كروم ← القائمة ← «تثبيت التطبيق».":"On Android: Chrome &rarr; &#8942; &rarr; &ldquo;Install app&rdquo;.")+'</div>'+
      '<button id="mhInstallClose" style="width:100%;border:0;border-radius:12px;background:#092b24;color:#faf8f1;font:bold 17px Arial;padding:15px;cursor:pointer">'+(ar?"تمام":"Got it")+'</button>';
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
    box.style.cssText="background:#faf8f1;color:#092b24;width:100%;max-width:520px;max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;padding:20px 18px 26px;box-shadow:0 -10px 40px #0006;font:16.5px/1.75 Arial,Helvetica,sans-serif;direction:ltr;text-align:left";
    function row(n,txt){
      return '<div style="display:flex;align-items:flex-start;gap:10px;background:#efe9d8;border-radius:10px;padding:10px 12px;margin-bottom:8px">'+
        '<span style="flex:0 0 auto;width:22px;height:22px;border-radius:6px;background:#092b24;color:#d6ad58;font:bold 12px Arial;display:flex;align-items:center;justify-content:center">'+n+'</span>'+
        '<span>'+txt+'</span></div>';
    }
    box.innerHTML=
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">'+
      '<span style="width:38px;height:38px;border-radius:10px;background:#092b24;display:inline-flex;align-items:center;justify-content:center">'+
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#d6ad58" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="M8 8l4-4 4 4"/><path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg></span>'+
      '<b style="font-size:21px">Add the app to your home screen</b></div>'+
      '<div style="margin:4px 0 14px;font-size:16px;color:#4a5a54">On Android you install it from Chrome:</div>'+
      row('1','1. Open <b>mohamedrefaei.com</b> in Chrome.')+
      row('2','2. Tap the <b>three dots</b> at the top right of Chrome.')+
      row('3','3. Tap <b>Install app</b> (on some phones: <b>Add to Home screen</b>).')+
      row('4','4. Confirm <b>Install</b>. The icon appears on your home screen and opens without the browser bar.')+
      '<div style="margin:6px 0 12px;font-size:15.5px;color:#4a5a54">If Chrome shows neither option, the app is already installed: open it from your home screen.</div>'+
      '<button id="mhInstallClose" style="width:100%;border:0;border-radius:12px;background:#092b24;color:#faf8f1;font:bold 17px Arial;padding:15px;cursor:pointer">Got it</button>';
    wrap.appendChild(box);
    document.body.appendChild(wrap);
    wrap.addEventListener("click",function(e){if(e.target===wrap)wrap.remove();});
    document.getElementById("mhInstallClose").onclick=function(){wrap.remove();};
  }
  function sheet(){
    if(isAndroid()){ androidSheet(); return; }
    iosSheet();
  }
  function footerButton(){
    if(document.querySelector("[data-ea-install]"))return;
    if(standalone())return;
    var f=document.querySelector("footer");
    var host=f||document.querySelector("main")||document.body;
    var ar=false;
    var b=document.createElement("button");
    b.type="button";b.setAttribute("data-ea-install","");
    b.style.cssText="margin:14px auto 0;display:flex;align-items:center;gap:9px;border:2px solid #d6ad58;border-radius:999px;background:transparent;color:#faf8f1;font:bold 16px Arial,Helvetica,sans-serif;padding:11px 20px;cursor:pointer";
    b.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#d6ad58" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="M8 8l4-4 4 4"/><path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg><span>'+(ar?"ثبّت التطبيق":"Install the app")+'</span>';
    b.addEventListener("click",function(){ if(standalone()||flagInstalled()){ markInstalled(true); b.style.display="none"; return; } if(deferred&&deferred.prompt){deferred.prompt();deferred=null;return;} sheet(); });
    host.appendChild(b);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",footerButton);
  else footerButton();

  window.EAInstall={
    standalone:standalone,
    sheet:sheet,
    button:function(css){
      var b=document.createElement("button");
      b.type="button";b.setAttribute("data-ea-install","");b.setAttribute("aria-label","Install the app");
      b.title="Install the app";
      b.style.cssText=css||"border:1px solid #ffffff33;border-radius:8px;background:#d6ad58;color:#092b24;width:38px;height:34px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0";
      b.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v11"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M4 17.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1.5"/></svg>';
      b.addEventListener("click",function(){
        if(standalone()||flagInstalled()){ markInstalled(true); b.style.display="none"; return; }
        if(deferred&&deferred.prompt){deferred.prompt();deferred=null;return;}
        sheet();
      });
      if(standalone())b.style.display="none";
      return b;
    }
  };
})();
