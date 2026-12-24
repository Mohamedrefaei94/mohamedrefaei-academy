/* On a phone the site header slides away while you read down the page,
   and comes back as soon as you scroll up. Desktop keeps it fixed. */
(function(){
  var hd=document.querySelector("header");
  if(!hd)return;
  var st=document.createElement("style");
  st.textContent="@media(max-width:900px){header{transition:transform .28s ease;will-change:transform}header.hdr-hide{transform:translateY(-105%)}}";
  document.head.appendChild(st);
  var mq=window.matchMedia("(max-width:900px)");
  var last=window.pageYOffset||window.scrollY||0, tick=false;
  function apply(){
    tick=false;
    var y=window.pageYOffset||window.scrollY||0;
    if(!mq.matches){hd.classList.remove("hdr-hide");last=y;return;}
    if(y<=60){hd.classList.remove("hdr-hide");}
    else if(y>last+6){hd.classList.add("hdr-hide");}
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
