/* The header menu structure. Islamic Studies is the door: its sections live in one
   list below it, so a new section is one line here, not an edit in every page. */
(function () {
  var SECTIONS = [
    { label: "Seerah", href: "/islamic/sira" },
    { label: "Creed", href: "/islamic/aqeedah" },
    { label: "How to Read the Quran", href: "/islamic/quran" },
    { label: "Tafsir", href: "/islamic/tafsir" },
    { label: "Stories of the Prophets", href: "/islamic/prophets" },
    { label: "Stories of the Followers", href: "/islamic/followers" },
    { label: "Lives of the Companions", href: "/islamic/companions" },
    { label: "Islamic History", href: "/islamic/history" },
    { label: "Hadith", href: "/islamic/hadith" },
    { label: "Manners and Morals", href: "/islamic/adab" },
    { label: "Duas and Adhkar", href: "/islamic/duas" },
    { label: "The Beautiful Names", href: "/islamic/names" },
    { label: "Practical Worship", href: "/islamic/fiqh" },
    { label: "Fiqh for Kids", href: "/islamic/fiqh-kids" },
    { label: "Tajweed", href: "/islamic/tajweed" },
    { label: "Quran Memorization", href: "/islamic/memorization" },
    { label: "Festivals and Seasons", href: "/islamic/seasons" },
    { label: "Stories of the Quran", href: "/islamic/quran-stories" }
  ];
  var CSS = ""
    + "header.site nav{direction:ltr}"
    + ".ndrop{position:relative;display:inline-flex;align-items:center;gap:2px}"
    + ".ndrop>a{display:inline-block}"
    + ".ncaret{background:none;border:0;color:inherit;font:inherit;font-size:12px;line-height:1;padding:6px 4px;cursor:pointer;opacity:.85}"
    + ".ncaret:hover{opacity:1}"
    + ".nsub{display:none;list-style:none;margin:0;padding:8px 0;position:absolute;top:100%;left:0;min-width:250px;background:#092b24;border:1px solid rgba(214,173,88,.45);border-radius:12px;box-shadow:0 14px 34px rgba(0,0,0,.35);z-index:50;direction:ltr;text-align:left}"
    + ".nsub li{margin:0}"
    + ".nsub a{display:block;padding:8px 16px;color:#faf8f1;text-decoration:none;font-size:15px;white-space:nowrap;text-align:left;direction:ltr}"
    + ".nsub a:hover{color:#d6ad58;background:rgba(214,173,88,.10)}"
    + ".ndrop.open>.nsub{display:block}"
    + "@media(max-width:900px){"
    + "  .ndrop{display:block;width:100%;text-align:center}"
    + "  .nsub{position:static;display:none;min-width:0;border:0;border-radius:0;box-shadow:none;background:none;padding:2px 0 6px}"
    + "  .ndrop.open>.nsub{display:block}"
    + "  .nsub a{font-size:13px;padding:5px 10px;color:#e9e2d0;opacity:.9}"
    + "}";

  function build() {
    var navs = document.querySelectorAll("header nav, header.site nav, nav");
    for (var i = 0; i < navs.length; i++) {
      var nav = navs[i];
      if (nav.dataset.ndropDone) continue;
      var link = null, links = nav.querySelectorAll("a");
      for (var j = 0; j < links.length; j++) {
        if (links[j].getAttribute("href") === "/islamic") { link = links[j]; break; }
      }
      if (!link) continue;
      nav.dataset.ndropDone = "1";
      if (!nav.querySelector('a[href="/quran"]')) {
        var q = document.createElement("a");
        q.href = "/quran";
        q.className = "nav-quran";
        q.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false" style="vertical-align:-2px;margin-right:5px"><path fill="currentColor" d="M4.5 3.4h6.2a2 2 0 0 1 1.3.5 2 2 0 0 1 1.3-.5h6.2a1 1 0 0 1 1 1v13.3a1 1 0 0 1-1 1h-6.2a1.3 1.3 0 0 0-1.3 1.3 1.3 1.3 0 0 0-1.3-1.3H4.5a1 1 0 0 1-1-1V4.4a1 1 0 0 1 1-1Zm1.2 2v11.1h4.5c.5 0 .9.1 1.3.3V5.4Zm11.6 11.1V5.4h-4.5c-.5 0-.9.1-1.3.3v10.8c.4-.2.8-.3 1.3-.3Z"/></svg><span>Quran</span>';
        var first = nav.firstChild;
        if (first) nav.insertBefore(q, first); else nav.appendChild(q);
      }
      var wrap = document.createElement("span");
      wrap.className = "ndrop";
      link.parentNode.insertBefore(wrap, link);
      wrap.appendChild(link);
      var caret = document.createElement("button");
      caret.type = "button";
      caret.className = "ncaret";
      caret.setAttribute("aria-label", "Islamic Studies sections");
      caret.setAttribute("aria-expanded", "false");
      caret.textContent = "\u25BE";
      wrap.appendChild(caret);
      var ul = document.createElement("ul");
      ul.className = "nsub";
      SECTIONS.forEach(function (s) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = s.href;
        a.textContent = s.label;
        li.appendChild(a);
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
      caret.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var open = wrap.classList.toggle("open");
        caret.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.addEventListener("click", function (e) {
        if (!wrap.contains(e.target)) {
          wrap.classList.remove("open");
          caret.setAttribute("aria-expanded", "false");
        }
      });
    }
  }
  function style() {
    if (document.getElementById("ndrop-css")) return;
    var s = document.createElement("style");
    s.id = "ndrop-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  style();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
