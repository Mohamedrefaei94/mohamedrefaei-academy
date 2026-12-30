/* The header menu structure. Islamic Studies is the door: its sections live in one
   list below it, so a new section is one line here, not an edit in every page. */
(function () {
  var SECTIONS = [
    { label: "Seerah", href: "/islamic/sira" },
    { label: "Creed", href: "/islamic/aqeedah" },
    { label: "Learn to Recite", href: "/islamic/quran" },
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
    + ".nmorebtn{background:none;border:0;color:inherit;font:inherit;font-size:15px;padding:6px 4px;cursor:pointer;white-space:nowrap}"
    + ".nmorebtn:hover{color:#d6ad58}"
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
      var LANG = (document.documentElement.lang || "en").toLowerCase();
      var ICON_Q = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" style="vertical-align:-3px;margin-right:6px" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.6C10.4 5.2 8.2 4.7 5 4.9v12.4c3.2-.2 5.4.3 7 1.6 1.6-1.3 3.8-1.8 7-1.6V4.9c-3.2-.2-5.4.3-7 1.7Z"/><path d="M12 6.6v12.3"/></svg>';
      var ICON_R = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" style="vertical-align:-3px;margin-right:6px" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 5.2h6.2a2.3 2.3 0 0 1 2.3 2.3v11.3a3 3 0 0 0-3-3H3.5Z"/><path d="M20.5 5.2h-6.2a2.3 2.3 0 0 0-2.3 2.3v11.3a3 3 0 0 1 3-3h5.5Z"/><path d="M6.6 8.6h2.6M6.6 11.4h2.6M14.8 8.6h2.6M14.8 11.4h2.6"/></svg>';
      var ENTRIES = [
        { href: "/quran", cls: "nav-quran", icon: ICON_Q, en: "The Quran", ar: "\u0627\u0644\u0642\u0631\u0622\u0646", ur: "\u0642\u0631\u0622\u0646" },
      ];
      var home = nav.querySelector('a[href="#home"], a[href="/#home"], a[href="/"]');
      function makeEntry(e) {
        var el = document.createElement("a");
        el.href = e.href;
        el.className = e.cls;
        var lab = LANG.indexOf("ar") === 0 ? e.ar : LANG.indexOf("ur") === 0 ? e.ur : e.en;
        el.innerHTML = e.icon + '<span data-en="' + e.en + '" data-ar="' + e.ar + '" data-ur="' + e.ur + '">' + lab + "</span>";
        return el;
      }
      function placeAfter(anchor, el) {
        if (anchor && anchor.parentNode === nav) nav.insertBefore(el, anchor.nextSibling);
        else nav.insertBefore(el, nav.firstChild);
      }
      var q = nav.querySelector('a.nav-quran') || nav.querySelector('a[href="/quran"], a[href="/quran/"]');
      if (!q) {
        q = makeEntry(ENTRIES[0]);
        placeAfter(home, q);
      } else {
        q.className = q.className ? q.className + " nav-quran" : "nav-quran";
        if (home && q.previousElementSibling !== home) placeAfter(home, q);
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
      arrange(nav, wrap);
    }
  }
  /* One short outer menu everywhere: Home, The Quran, Lessons, Islamic Studies,
     About. Every other door moves into a single More menu, so the phone drawer
     is not a wall of links. */
  var PRIM = ["home", "quran", "lessons", "about"];
  function primKey(h) {
    h = (h || "").replace(/\/+$/, "");
    if (h === "" || h === "#" || h === "#home" || h === "/#home" || h === "/index.html") return "home";
    if (h === "/quran") return "quran";
    if (h === "#lessons" || h === "/#lessons") return "lessons";
    if (h === "#about" || h === "/#about") return "about";
    return null;
  }
  function arrange(nav, drop) {
    if (nav.dataset.nshort) return;
    nav.dataset.nshort = "1";
    var LANG = (document.documentElement.lang || "en").toLowerCase();
    var kids = [], i;
    for (i = 0; i < nav.children.length; i++) kids.push(nav.children[i]);
    var keep = {}, moved = [], stay = [];
    kids.forEach(function (el) {
      if (el === drop) return;
      if (el.classList && (el.classList.contains("nsub") || el.classList.contains("ndrop"))) return;
      if (el.tagName === "A") {
        var k = primKey(el.getAttribute("href"));
        if (k && !keep[k]) { keep[k] = el; return; }
        moved.push(el);
        return;
      }
      if (el.tagName === "SPAN" && el.classList.contains("nav-break")) return;
      if (el.tagName === "BUTTON" && !keep.home && /location\.href\s*=\s*['"]\/['"]/.test(el.getAttribute("onclick") || "")) { keep.home = el; return; }
      stay.push(el);
    });
    var moreWrap = null;
    if (moved.length) {
      moreWrap = document.createElement("span");
      moreWrap.className = "ndrop nmore";
      var mbtn = document.createElement("button");
      mbtn.type = "button";
      mbtn.className = "nmorebtn";
      mbtn.setAttribute("aria-expanded", "false");
      mbtn.setAttribute("aria-label", "More pages");
      mbtn.textContent = LANG.indexOf("ar") === 0 ? "\u0627\u0644\u0645\u0632\u064a\u062f \u25be" : "More \u25be";
      var mul = document.createElement("ul");
      mul.className = "nsub";
      moved.forEach(function (a) {
        var li = document.createElement("li");
        li.appendChild(a);
        mul.appendChild(li);
      });
      moreWrap.appendChild(mbtn);
      moreWrap.appendChild(mul);
      mbtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var open = moreWrap.classList.toggle("open");
        mbtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.addEventListener("click", function (e) {
        if (!moreWrap.contains(e.target)) {
          moreWrap.classList.remove("open");
          mbtn.setAttribute("aria-expanded", "false");
        }
      });
    }
    var order = [keep.home, keep.quran, keep.lessons, drop, keep.about, moreWrap].filter(Boolean);
    stay.forEach(function (el) { if (el !== drop) order.push(el); });
    order.forEach(function (el) {
      if (el.parentNode !== nav) nav.appendChild(el);
      else nav.appendChild(el);
    });
  }
  function style() {
    if (document.getElementById("ndrop-css")) return;
    var s = document.createElement("style");
    s.id = "ndrop-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  /* The children's Arabic is its own door, not a step of the adults' course.
     It sits in the menu right after Learn Arabic, wherever that entry is, so the
     phone drawer (which copies the menu) carries it too. The religion section for
     children is the second door, and it sits right after it. */
  var DOORS = [
    { after: "/arabic", href: "/arabic/children/",
      en: "Arabic for Children", ar: "\u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0644\u0644\u0623\u0637\u0641\u0627\u0644" },
    { after: "/arabic/children/", href: "/islamic/muslim-child/",
      en: "What a Muslim Child Must Know", ar: "\u0645\u0627 \u0644\u0627 \u064a\u0633\u0639 \u0627\u0644\u0637\u0641\u0644 \u0627\u0644\u0645\u0633\u0644\u0645 \u062c\u0647\u0644\u0647" }
  ];
  function same(href, want) {
    if (!href || !want) return false;
    return href.replace(/\/+$/, "") === want.replace(/\/+$/, "");
  }
  function kids() {
    var navs = document.querySelectorAll("header nav, header.site nav");
    var LANG = (document.documentElement.lang || "en").toLowerCase();
    for (var d = 0; d < DOORS.length; d++) {
      var door = DOORS[d];
      for (var i = 0; i < navs.length; i++) {
        var nav = navs[i], links = nav.querySelectorAll("a"), j, prev = null, here = false;
        for (j = 0; j < links.length; j++) {
          var h = links[j].getAttribute("href");
          if (same(h, door.href)) here = true;
          if (!prev && same(h, door.after)) prev = links[j];
        }
        if (here || !prev) continue;
        var a = document.createElement("a");
        a.href = door.href;
        a.setAttribute("data-en", door.en);
        a.setAttribute("data-ar", door.ar);
        a.textContent = LANG.indexOf("ar") === 0 ? door.ar : door.en;
        var more = nav.querySelector(".nmore ul.nsub");
        if (more) {
          var li = document.createElement("li");
          li.appendChild(a);
          more.appendChild(li);
        } else {
          prev.parentNode.insertBefore(a, prev.nextSibling);
        }
      }
    }
  }
  style();
  function boot() { build(); kids(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
