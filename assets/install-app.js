/* Install-the-app button, shared by the board and any page that wants one. */
(function(){
  if("serviceWorker" in navigator&&!window.__eaSW){
    window.__eaSW=1;
    window.addEventListener("load",function(){
      navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).catch(function(){});
    });
  }
  var deferred=null;
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;});
  window.addEventListener("appinstalled",function(){
    [].forEach.call(document.querySelectorAll("[data-ea-install]"),function(b){b.style.display="none";});
  });
  function standalone(){
    try{
      if(window.navigator.standalone)return true;
      if(window.matchMedia&&(window.matchMedia("(display-mode: standalone)").matches||window.matchMedia("(display-mode: minimal-ui)").matches))return true;
    }catch(e){}
    return false;
  }
  function sheet(){
    var old=document.getElementById("mhInstallSheet");if(old)old.remove();
    var ar=document.documentElement.lang==="ar";
    var wrap=document.createElement("div");
    wrap.id="mhInstallSheet";
    wrap.style.cssText="position:fixed;inset:0;background:#00000080;z-index:1200;display:flex;align-items:flex-end;justify-content:center";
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
      '<span>'+(ar?"١. دوس زرار المشاركة في شريط سفاري.":"1. Tap the Share button in Safari.")+'</span></div>'+
      '<div style="display:flex;align-items:center;gap:10px;background:#efe9d8;border-radius:10px;padding:10px 12px;margin-bottom:8px">'+
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#092b24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>'+
      '<span>'+(ar?"٢. اختار «إضافة إلى الشاشة الرئيسية».":"2. Choose \\u201cAdd to Home Screen\\u201d.")+'</span></div>'+
      '<div style="display:flex;align-items:center;gap:10px;background:#efe9d8;border-radius:10px;padding:10px 12px;margin-bottom:14px">'+
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#092b24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'+
      '<span>'+(ar?"٣. دوس «إضافة»، والأيقونة هتظهر على شاشتك وتفتح من غير شريط المتصفح.":"3. Tap \\u201cAdd\\u201d and the icon opens without the browser bar.")+'</span></div>'+
      '<button id="mhInstallClose" style="width:100%;border:0;border-radius:10px;background:#092b24;color:#faf8f1;font:bold 16px Arial;padding:13px;cursor:pointer">'+(ar?"تمام":"Got it")+'</button>';
    wrap.appendChild(box);
    document.body.appendChild(wrap);
    wrap.addEventListener("click",function(e){if(e.target===wrap)wrap.remove();});
    document.getElementById("mhInstallClose").onclick=function(){wrap.remove();};
  }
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
        if(deferred&&deferred.prompt){deferred.prompt();deferred=null;return;}
        sheet();
      });
      if(standalone())b.style.display="none";
      return b;
    }
  };
})();
