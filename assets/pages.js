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
        var single=d.items[0],pkg=d.items[1]||d.items[0];
        var arTxt="\u062f\u0631\u0633 \u0648\u0627\u062d\u062f "+d.currency+" "+single.amount+" \u00b7 \u0628\u0627\u0642\u0627\u062a \u0645\u0646 "+d.currency+" "+pkg.amount+" \u0644\u0640"+pkg.n+" \u062d\u0635\u0635 \u0634\u0647\u0631\u064a\u064b\u0627";
        var enTxt="One lesson is "+d.currency+" "+single.amount+", and monthly packages start at "+d.currency+" "+pkg.amount+" for "+pkg.n+" lessons.";
        p.setAttribute("data-en",enTxt);p.setAttribute("data-ar",arTxt);
        p.textContent=(document.documentElement.lang==="ar")?arTxt:enTxt;
      }
    }).catch(function(){});
  }
})();
