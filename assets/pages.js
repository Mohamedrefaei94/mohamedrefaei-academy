(function(){
  var KEY="ea-lang";
  function setLang(l){
    document.documentElement.lang=l;
    document.documentElement.dir=(l==="ar")?"rtl":"ltr";
    document.querySelectorAll("[data-en]").forEach(function(e){
      var v=e.getAttribute("data-"+l);
      if(v!==null)e.textContent=v;
    });
    var b=document.getElementById("langBtn");
    if(b)b.textContent=(l==="ar")?"English":"العربية";
    try{localStorage.setItem(KEY,l);}catch(e){}
  }
  window.toggleLang=function(){
    var cur=document.documentElement.lang==="ar"?"ar":"en";
    setLang(cur==="ar"?"en":"ar");
  };
  if("serviceWorker" in navigator&&!window.__eaSW){
    window.__eaSW=1;
    window.addEventListener("load",function(){
      navigator.serviceWorker.register("/sw-136.js?v=ef13ce6e",{updateViaCache:"none"}).then(function(reg){
        /* a new worker takes over at once, so an old cache never serves a stale redirect */
        try{reg.update();}catch(e){}
        if(reg.waiting){try{reg.waiting.postMessage({type:"skipWaiting"});}catch(e){}}
        navigator.serviceWorker.addEventListener("controllerchange",function(){window.__eaNewSW=1;});
      }).catch(function(){});
    });
  }
  var saved="en";
  try{saved=localStorage.getItem(KEY)||"en";}catch(e){}
  setLang(saved);
  var c=document.getElementById("onlineLine");
  if(c){
    var apiSlug=c.getAttribute("data-slug");
    fetch("/api/library").then(function(r){return r.json();}).then(function(d){
      var cat=(d.categories||[]).filter(function(x){return x.slug===apiSlug;})[0];
      var n=cat&&typeof cat.count==="number"?cat.count:0;
      if(n>0){
        c.textContent=(document.documentElement.lang==="ar"?("المتاح أونلاين دلوقتي: "+n+" درس"):(n+" lessons available online now"));
        c.hidden=false;
      }
    }).catch(function(){});
  }
  var p=document.getElementById("priceLine");
  if(p){
    fetch("/api/packages").then(function(r){return r.json();}).then(function(d){
      if(d&&d.items&&d.items.length){
        var single=d.items[0];
        var arTxt="\u0627\u0644\u062d\u0635\u0629 \u0627\u0644\u0648\u0627\u062d\u062f\u0629 "+single.amount+" "+d.currency;
        var enTxt="One lesson is "+d.currency+" "+single.amount+".";
        p.setAttribute("data-en",enTxt);p.setAttribute("data-ar",arTxt);
        p.textContent=(document.documentElement.lang==="ar")?arTxt:enTxt;
      }
    }).catch(function(){});
  }
})();
