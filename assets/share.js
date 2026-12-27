/* One share button for every page that carries one.
   Uses the phone's own share sheet when the browser has it, and WhatsApp with the
   page link when it does not. A page marks its button with data-share. */
(function () {
  function pageUrl() {
    var u = location.href.split("#")[0];
    return u;
  }
  function pageTitle() {
    return (document.title || "Imam Mohamed Refaei").trim();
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
  function cardPath(btn) {
    if (!btn) return null;
    var c = btn.getAttribute("data-share-card");
    if (c) return c;
    var card = btn.closest ? btn.closest("[data-share-card]") : null;
    return card ? card.getAttribute("data-share-card") : null;
  }
  function isJpeg(path) { return /\.jpe?g(\?|$)/i.test(path || ""); }
  function fileName(path, title) {
    var base = (title || "card").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
    return (base || "card") + (isJpeg(path) ? ".jpg" : ".png");
  }
  function shareImage(btn, path) {
    var url = new URL(path, location.href).href;
    var title = (btn && btn.getAttribute("data-share-title")) || pageTitle();
    var text = (btn && btn.getAttribute("data-share-text")) || "";
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error("card " + r.status);
      return r.blob();
    }).then(function (blob) {
      var file = new File([blob], fileName(path, title), { type: isJpeg(path) ? "image/jpeg" : "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
        return navigator.share({ files: [file], title: title, text: text }).catch(function (err) {
          if (err && err.name === "AbortError") return;
          shareLink(btn, title, text);
        });
      }
      shareLink(btn, title, text);
    }).catch(function () {
      toast("The image is not ready yet. Use Copy link for now.");
    });
  }
  function shareLink(btn, title, text) {
    var url = (btn && btn.getAttribute("data-share-url")) || pageUrl();
    if (navigator.share) {
      return navigator.share({ title: title, text: text, url: url }).catch(function (err) {
        if (err && err.name === "AbortError") return;
        openWhatsApp(url, title);
      });
    }
    openWhatsApp(url, title);
  }
  function downloadImage(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    toast("Image saved to your device. Attach it in WhatsApp.");
  }
  function share(btn) {
    var card = cardPath(btn);
    if (card) { shareImage(btn, card); return; }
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
        navigator.clipboard.writeText(url).then(function () { toast("Lesson link copied"); }, function () { toast(url); });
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
      var cu = btn.getAttribute("data-share-url") || pageUrl();
      if (!copyLink(cu)) toast(cu);
      return;
    }
    share(btn);
  });
  window.EAShare = { share: share, copy: copyLink };
})();
