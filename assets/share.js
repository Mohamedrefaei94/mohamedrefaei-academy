/* One share button for every page that carries one.
   Uses the phone's own share sheet when the browser has it, and WhatsApp with the
   page link when it does not. A page marks its button with data-share. */
(function () {
  function pageUrl() {
    var u = location.href.split("#")[0];
    return u;
  }
  function pageTitle() {
    return (document.title || "ELREFAEI ACADEMY").trim();
  }
  function toast(msg) {
    var t = document.getElementById("shareToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "shareToast";
      t.style.cssText = "position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:#092b24;color:#faf8f1;font:700 14px Arial,sans-serif;padding:11px 18px;border-radius:999px;z-index:99999;box-shadow:0 8px 22px rgba(0,0,0,.28);opacity:0;transition:opacity .2s;direction:rtl";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = "1";
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.style.opacity = "0"; }, 2200);
  }
  function share(btn) {
    var url = (btn && btn.getAttribute("data-share-url")) || pageUrl();
    var title = (btn && btn.getAttribute("data-share-title")) || pageTitle();
    var text = (btn && btn.getAttribute("data-share-text")) || "";
    if (navigator.share) {
      navigator.share({ title: title, text: text, url: url }).catch(function (err) {
        /* the reader closed the sheet on purpose: say nothing */
        if (err && err.name === "AbortError") return;
        openWhatsApp(url, title);
      });
      return;
    }
    openWhatsApp(url, title);
  }
  function openWhatsApp(url, title) {
    var msg = title ? title + "\n" + url : url;
    var wa = "https://wa.me/?text=" + encodeURIComponent(msg);
    var w = window.open(wa, "_blank");
    if (!w) location.href = wa;
  }
  function copyLink(url) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () { toast("اتنسخ لينك الدرس"); }, function () { toast(url); });
        return true;
      }
    } catch (e) {}
    return false;
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-share]") : null;
    if (!btn) return;
    e.preventDefault();
    var mode = btn.getAttribute("data-share");
    if (mode === "copy") {
      if (!copyLink(pageUrl())) toast(pageUrl());
      return;
    }
    share(btn);
  });
  window.EAShare = { share: share, copy: copyLink };
})();
