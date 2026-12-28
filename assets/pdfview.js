/* In-page PDF viewer for the seerah lesson pages.
   Renders the lesson PDF with pdf.js at fit-width, with page navigation and zoom,
   and leaves the download button as it is. */
(function () {
  var SRC = "/assets/pdfjs/pdf.min.js";
  var WORKER = "/assets/pdfjs/pdf.worker.min.js";

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  function loadPdfJs(cb) {
    if (window.pdfjsLib) return cb();
    var s = document.createElement("script");
    s.src = SRC;
    s.onload = cb;
    s.onerror = function () {};
    document.head.appendChild(s);
  }

  function style() {
    if (document.getElementById("pdfvStyle")) return;
    var st = document.createElement("style");
    st.id = "pdfvStyle";
    st.textContent =
      ".pdfv{margin:16px 0 6px;direction:ltr;text-align:left;border:1px solid #e3ddcd;border-radius:12px;background:#f7f5f2;overflow:hidden}" +
      ".pdfv-bar{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:8px 10px;background:#092b24;color:#faf8f1;font:14px/1.2 Arial,Helvetica,sans-serif}" +
      ".pdfv-bar .g{display:flex;align-items:center;gap:4px}" +
      ".pdfv-bar button{border:1px solid #ffffff33;background:#12483c;color:#faf8f1;border-radius:7px;min-width:34px;height:30px;font:15px/1 Arial;cursor:pointer;padding:0 8px}" +
      ".pdfv-bar button:disabled{opacity:.4;cursor:default}" +
      ".pdfv-bar .p{font:13px/1 Arial;opacity:.9;min-width:64px;text-align:center}" +
      ".pdfv-stage{background:#8a8a8a;padding:6px;max-height:78vh;overflow:auto;-webkit-overflow-scrolling:touch}" +
      ".pdfv-stage canvas{display:block;margin:0 auto;background:#fff;box-shadow:0 1px 6px #0004}" +
      ".pdfv-note{padding:6px 10px;font:12.5px/1.5 Arial;color:#4a5a54;background:#f7f5f2}" +
      /* Arabic body text needs room for its marks, or the last line looks cut */
      ".lead{line-height:2.1;padding-bottom:18px}" +
      ".pair p:not(.en-p){line-height:2.1}" +
      ".el p:not(.en-p){line-height:2.1}";
    document.head.appendChild(st);
  }

  ready(function () {
    var link = document.querySelector('.pdfline a[href*=".pdf"]');
    if (!link) return;
    var url = link.getAttribute("href");
    if (!url) return;
    style();

    var wrap = document.createElement("div");
    wrap.className = "pdfv";
    wrap.setAttribute("dir", "ltr");
    wrap.innerHTML =
      '<div class="pdfv-bar" dir="ltr">' +
        '<div class="g">' +
          '<button type="button" data-a="prev" aria-label="Previous page">&#8249;</button>' +
          '<span class="p"><b data-p>1</b> / <span data-t>–</span></span>' +
          '<button type="button" data-a="next" aria-label="Next page">&#8250;</button>' +
        '</div>' +
        '<div class="g">' +
          '<button type="button" data-a="out" aria-label="Zoom out">&#8722;</button>' +
          '<button type="button" data-a="fit" aria-label="Fit width">Fit width</button>' +
          '<button type="button" data-a="in" aria-label="Zoom in">+</button>' +
        '</div>' +
      '</div>' +
      '<div class="pdfv-stage"><canvas data-cv></canvas></div>' +
      '<div class="pdfv-note">Scroll the page to read, or use the arrows. The PDF is also on the button below.</div>';
    var pline = link.closest ? link.closest(".pdfline") : link.parentNode;
    pline.parentNode.insertBefore(wrap, pline);

    var cv = wrap.querySelector("[data-cv]");
    var ctx = cv.getContext("2d");
    var pEl = wrap.querySelector("[data-p]");
    var tEl = wrap.querySelector("[data-t]");
    var stage = wrap.querySelector(".pdfv-stage");
    var doc = null, page = 1, zoom = 1, fit = true, base = null, busy = false;

    function setFit(on) { fit = on; zoom = 1; }
    function stageW() { return Math.max(240, stage.clientWidth - 12); }

    function render() {
      if (!doc || busy) return;
      busy = true;
      doc.getPage(page).then(function (pg) {
        var vp1 = pg.getViewport({ scale: 1 });
        var scale = fit ? stageW() / vp1.width : zoom;
        var dpr = window.devicePixelRatio || 1;
        var vp = pg.getViewport({ scale: scale });
        cv.width = Math.floor(vp.width * dpr);
        cv.height = Math.floor(vp.height * dpr);
        cv.style.width = Math.floor(vp.width) + "px";
        cv.style.height = Math.floor(vp.height) + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        pg.render({ canvasContext: ctx, viewport: vp }).promise.then(function () {
          busy = false;
          pEl.textContent = page;
          wrap.querySelector('[data-a="prev"]').disabled = page <= 1;
          wrap.querySelector('[data-a="next"]').disabled = page >= doc.numPages;
        }).catch(function () { busy = false; });
      }).catch(function () { busy = false; });
    }

    loadPdfJs(function () {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = WORKER;
      window.pdfjsLib.getDocument(url).promise.then(function (d) {
        doc = d; tEl.textContent = d.numPages; render();
      }).catch(function () {
        wrap.querySelector(".pdfv-note").textContent =
          "The preview could not load here. Use the button below to open the PDF.";
      });
    });

    wrap.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (!b) return;
      var a = b.getAttribute("data-a");
      if (a === "prev" && page > 1) { page--; render(); }
      else if (a === "next" && doc && page < doc.numPages) { page++; render(); }
      else if (a === "in") { if (fit) { fit = false; zoom = cv.clientWidth / (base || cv.clientWidth); } zoom = Math.min(4, zoom * 1.25); render(); }
      else if (a === "out") { if (fit) { fit = false; zoom = 1; } zoom = Math.max(0.25, zoom / 1.25); render(); }
      else if (a === "fit") { setFit(true); render(); }
    });

    var t = null;
    window.addEventListener("resize", function () {
      if (!fit) return;
      clearTimeout(t);
      t = setTimeout(render, 180);
    });
  });
})();
