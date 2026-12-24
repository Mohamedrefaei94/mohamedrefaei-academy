window.BOARD_I18N={"تحديد وتحريك العناصر (V)": "Select and move items (V)", "تحريك اللوحة (H أو مسافة+سحب)": "Pan the board (H or space+drag)", "قلم حبر": "Ink pen", "رصاص": "Pencil", "تمييز": "Highlighter", "فرشاة": "Brush", "ماركر عريض": "Broad marker", "طباشير": "Chalk", "بخاخ": "Spray", "ممحاة": "Eraser", "ممحاة العناصر: تمسح الشكل كله بضغطة": "Object eraser: tap to delete a whole shape", "قلم خط عربي": "Arabic calligraphy pen", "قلم سحري (يختفي)": "Magic pen (fades away)", "تعرّف تلقائي على الأشكال": "Auto shape recognition", "برجل — اضغط للمركز واسحب للفتحة": "Compass: tap the centre, drag the opening", "خط": "Line", "مستطيل": "Rectangle", "دايرة": "Circle", "سهم": "Arrow", "ملاحظة لاصقة": "Sticky note", "طوابع ورموز": "Stamps and symbols", "مثلث": "Triangle", "نجمة": "Star", "مستطيل ممصّت": "Filled rectangle", "دايرة ممصّتة": "Filled circle", "كتابة نص": "Write text", "ليزر مؤقت": "Temporary laser", "كشاف": "Spotlight", "ستارة": "Curtain", "مسطرة": "Ruler", "مثلث هندسي (اضغط الرأس للتدوير)": "Set square (tap the corner to rotate)", "منقلة": "Protractor", "آلة حاسبة": "Calculator", "نرد": "Dice", "مؤقت": "Timer", "تراجع": "Undo", "إعادة": "Redo", "مسح الصفحة": "Clear page", "السابقة": "Previous", "التالية": "Next", "صفحة جديدة": "New page", "حذف الصفحة": "Delete page", "تسجيل الحلقة": "Record the lesson", "مؤثرات صوتية": "Sound effects", "ألعاب تعليمية": "Educational games", "الأسئلة الإسلامية": "Islamic questions", "فيديو يوتيوب على السبورة": "YouTube video on the board", "عجلة الحظ": "Spin wheel", "سادة": "Plain", "مسطر": "Ruled", "منقّط": "Dotted", "أيزومتري": "Isometric", "مربعات": "Grid", "بياني": "Graph", "حفظ": "Save", "فتح محفوظ": "Open saved", "تصدير PDF": "Export PDF", "فتح PDF والكتابة فوقه": "Open a PDF and write over it", "إدراج صورة": "Insert image", "عدسة مكبّرة": "Magnifier", "الاختصارات": "Keyboard shortcuts", "لوحة الحروف والحركات": "Letters and harakat palette", "عدّاد الأخطاء": "Mistake counter", "قوالب الحصة": "Lesson templates", "تصدير صورة": "Export image", "رابط مشاركة": "Share link", "أزرار التشجيع": "Encouragement buttons", "وضع ليلي": "Night mode", "وضع العرض: إخفاء الأدوات": "Presentation mode: hide the tools", "أدوات أكتر": "More tools", "تصغير": "Zoom out", "تكبير": "Zoom in", "ملاءمة السبورة للشاشة": "Fit the board to the screen", "حذف": "Delete", "نسخ": "Duplicate", "السبورة التفاعلية": "Interactive board", "لون": "Color", "شفافية": "Opacity", "حجم": "Size", "صفحة": "Page", "خلفية": "Background", "الأقلام والتحديد": "Pens and selection", "الألوان": "Colors", "حجم القلم": "Pen size", "النص والأشكال": "Text and shapes", "الليزر والكشاف": "Laser and spotlight", "تراجع وإعادة": "Undo and redo", "الصفحات": "Pages", "التسجيل": "Recording", "الخلفيات": "Backgrounds", "حفظ وفتح": "Save and open", "اختار أداة وإبدأ الكتابة — بيشتغل باللمس والماوس، وكبّر بالعجلة أو الصباعين": "Pick a tool and start writing — works with touch and mouse, zoom with the wheel or two fingers", "كل الأدوات": "All tools", "تم": "Done", "إلغاء": "Cancel", "إضافة": "Add", "إغلاق": "Close", "موافق": "OK", "اكتب هنا...": "Type here...", "ابدأ بالكاميرا والصوت": "Start with camera and mic", "ابدأ بالصوت بس": "Start with mic only", "التسجيل خلص": "Recording finished", "حمّل الفيديو على جهازي": "Download the video to my device", "الحجم": "Size", "الصيغة": "Format", "جاري التسجيل": "Recording", "الشفافية": "Opacity", "الصفحة": "Page", "الخلفية": "Background", "الأقلام": "Pens", "اللون": "Color", "أدوات": "Tools", "لون القلم": "Pen color"};

(function(){
  function tr(s){
    if(!s) return s;
    if(window.__blang==="ar") return s;
    var out=s;
    if(!window.__keys){window.__keys=Object.keys(window.BOARD_I18N).sort(function(a,b){return b.length-a.length;});}
    for(var i=0;i<window.__keys.length;i++){var k=window.__keys[i];if(out.indexOf(k)>=0)out=out.split(k).join(window.BOARD_I18N[k]);}
    return out;
  }
  window.__tr=tr;
  window.__panelDir=function(){var c=document.querySelector(".tpcard");if(c)c.setAttribute("dir",(window.__blang==="ar")?"rtl":"ltr");};
  function applyTitles(){
    document.querySelectorAll("[title]").forEach(function(el){
      if(!el.getAttribute("data-ar-title")) el.setAttribute("data-ar-title",el.getAttribute("title"));
      var ar=el.getAttribute("data-ar-title");
      el.setAttribute("title",window.__blang==="ar"?ar:tr(ar));
    });
    document.querySelectorAll(".lbl").forEach(function(el){
      if(!el.getAttribute("data-ar-lbl")) el.setAttribute("data-ar-lbl",el.textContent);
      el.textContent=window.__blang==="ar"?el.getAttribute("data-ar-lbl"):tr(el.getAttribute("data-ar-lbl"));
    });
    var h=document.getElementById("hint");
    if(h){
      if(!h.getAttribute("data-ar-hint")) h.setAttribute("data-ar-hint",h.textContent||"");
      var ar=h.getAttribute("data-ar-hint");
      if(!ar||!/[\u0600-\u06FF]/.test(ar)) h.setAttribute("data-ar-hint",ar);
      h.textContent=(window.__blang==="ar")?ar:"Pick a tool and start writing — works with touch and mouse, zoom with the wheel or two fingers";
    }
  }
  window.__applyBoardLang=function(){applyTitles();if(window.__panelDir)window.__panelDir();};
  // wrap toast + openSheet so every sheet and message is translated in English mode
  if(typeof window.toast==="function"&&!window.__toastWrapped){
    window.__toastWrapped=1; var _t=window.toast;
    window.toast=function(m){return _t(window.__blang==="ar"?m:tr(m));};
  }
  if(typeof window.openSheet==="function"&&!window.__sheetWrapped){
    window.__sheetWrapped=1; var _o=window.openSheet;
    window.openSheet=function(h){return _o(window.__blang==="ar"?h:tr(h));};
  }
  setTimeout(applyTitles,300);
})();

(function(){
  var busy=false;
  function trTextNodes(root){
    if(window.__blang==="ar")return;
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      if(!n.nodeValue||!/[\u0600-\u06FF]/.test(n.nodeValue))return NodeFilter.FILTER_REJECT;
      var p=n.parentElement;if(!p)return NodeFilter.FILTER_REJECT;
      var tag=p.tagName;if(tag==="SCRIPT"||tag==="STYLE"||tag==="TEXTAREA"||tag==="INPUT"||tag==="CANVAS")return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;}});
    var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
    nodes.forEach(function(n){var t=window.__tr(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t;});
  }
  window.__trTree=trTextNodes;
  var mo=new MutationObserver(function(muts){
    if(busy||window.__blang==="ar")return;
    busy=true;
    muts.forEach(function(m){
      if(m.type==="childList"){[].forEach.call(m.addedNodes,function(n){
        if(n.nodeType===1)trTextNodes(n); else if(n.nodeType===3&&/[\u0600-\u06FF]/.test(n.nodeValue||"")){var t=window.__tr(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t;}
      });}
      else if(m.type==="characterData"&&m.target.nodeType===3){var t=window.__tr(m.target.nodeValue);if(t!==m.target.nodeValue)m.target.nodeValue=t;}
    });
    setTimeout(function(){busy=false;},0);
  });
  function start(){mo.observe(document.body,{childList:true,subtree:true,characterData:true});}
  if(document.body)start(); else document.addEventListener("DOMContentLoaded",start);
  setTimeout(function(){trTextNodes(document.body);},400);
})();
