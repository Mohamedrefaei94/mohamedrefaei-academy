/* the site as an app: registers the offline worker and offers a quiet install link
   only while the site is not already running from the home screen */
(function(){
  var deferred=null, chip=null;
  function standalone(){
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone===true || document.referrer.indexOf("android-app://")===0;
  }
  function isAr(){ return (document.documentElement.lang||"en").toLowerCase().indexOf("ar")===0; }
  function label(){ return isAr()?"ثبّت التطبيق":"Install the app"; }
  function hint(){
    return isAr()?"من زر المشاركة فوق ← إضافة إلى الشاشة الرئيسية"
                  :"Tap Share, then Add to Home Screen";
  }
  function make(){
    if(chip) return chip;
    chip=document.createElement("a");
    chip.id="pwaInstall"; chip.href="#"; chip.rel="nofollow";
    chip.textContent=label();
    /* in the reader the chip lives inside the top bar itself, never over the page */
    var inReader=!!document.getElementById("top");
    if(inReader){
      chip.style.cssText="display:none;flex:0 0 auto;background:#d6ad58;color:#092b24;font:700 12px Arial,sans-serif;padding:7px 11px;border-radius:999px;text-decoration:none;white-space:nowrap";
      document.getElementById("top").appendChild(chip);
    } else {
      chip.style.cssText="display:none;position:fixed;left:14px;"+(document.getElementById("bar")?"bottom:80px":"bottom:14px")+";z-index:8900;background:#d6ad58;color:#092b24;font:700 13px Arial,sans-serif;padding:9px 14px;border-radius:999px;text-decoration:none;box-shadow:0 6px 18px rgba(9,43,36,.28)";
      document.body.appendChild(chip);
    }
    chip.addEventListener("click",function(e){
      e.preventDefault();
      if(deferred){ try{ deferred.prompt(); }catch(err){} deferred=null; hide(); }
      else { try{ alert(hint()); }catch(err){} }
    });
    if(!inReader) document.body.appendChild(chip);
    return chip;
  }
  function show(){ if(standalone()) return; make().style.display="inline-block"; }
  function hide(){ if(chip) chip.style.display="none"; }
  window.addEventListener("beforeinstallprompt",function(e){ e.preventDefault(); deferred=e; show(); });
  window.addEventListener("appinstalled",function(){ hide(); });
  function boot(){
    if("serviceWorker" in navigator){ navigator.serviceWorker.register("/sw-136.js?v=ef13ce6e").catch(function(){}); }
    if(standalone()) return;
    var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
    if(ios) show();            /* iOS has no install prompt of its own */
    else make();               /* Chrome/Android: shown when the browser offers the install */
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot); else boot();
})();
