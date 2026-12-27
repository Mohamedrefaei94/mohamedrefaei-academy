/* Imam Mohamed Refaei service worker — offline shell for the site */
const CACHE = "ea-v134";
const PAGES = ["/", "/index.html", "/read/", "/games/", "/questions/", "/board/", "/arabic/", "/arabic/lesson/", "/arabic-lesson/", "/library/", "/faq.html", "/series/"];
const SHELL = ["/", "/index.html", "/assets/pages.css", "/assets/pages.js", "/manifest.json", "/icons/ios-180.png", "/assets/icon-192.png", "/assets/icon-512-v2.png", "/assets/icon-512-maskable-v2.png", "/assets/apple-touch-180-v2.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.startsWith("/api/")) return;
  // the mushaf's page data changes with the reader: a cached page is why the
  // printed layout looked unchanged after it had been fixed
  if (url.pathname.indexOf("/quran/data/") === 0) {
    e.respondWith(fetch(req, { cache: "no-store" }).catch(() => caches.match(req)));
    return;
  }
  // the quran reader's own code must never be served stale: a cached script is
  // how a fixed microphone or player stayed broken for the reader
  if (/^\/quran\/assets\/[^/]+\.(js|css)$/i.test(url.pathname)) {
    e.respondWith(fetch(req, { cache: "no-store" }).catch(() => caches.match(req)));
    return;
  }
  // the site chrome (header menu, nav, pwa) is edited on every publish; a cached
  // copy is why a removed menu entry kept showing up for the reader
  if (/^\/assets\/(header-nav|header-hide|pwa|share|install-app)\.js$/i.test(url.pathname)) {
    e.respondWith(fetch(req, { cache: "no-store" }).catch(() => caches.match(req)));
    return;
  }
  // pages and data: always try the network first so updates show immediately
  if (/\.(mp3|m4a|wav|ogg)$/i.test(url.pathname)) return; // audio stays on the network
  // data that changes with every publish: network first, cache only as an offline fallback.
  // a stale lesson JSON, index or section is worse than a slow one: it shows yesterday's numbers.
  const isData = /\/assets\/arabic\/[^/]*\.json$/i.test(url.pathname)
    || /\/assets\/islamic\/[^/]*\.js$/i.test(url.pathname)
    || url.pathname.indexOf("/assets/islamic/sections/") === 0
    || url.pathname === "/assets/games/questions.js"
    || url.pathname === "/assets/games/data.js"
    || /\/assets\/arabic\/index\.json$/i.test(url.pathname);
  if (isData) {
    e.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok && !res.redirected) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }
  if (req.mode === "navigate") {
    // every page: always the network copy, kept only as an offline fallback
    e.respondWith(
      fetch(req).then((res) => {
        if (res && res.redirected) return res; /* a redirect is never cached */
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(url.pathname, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(url.pathname).then((hit) => hit || caches.match("/index.html")))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) {
        fetch(req).then((res) => { if (res && res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone())); }).catch(() => {});
        return hit;
      }
      return fetch(req).then((res) => {
        if (res && (res.redirected || res.type === "opaqueredirect")) return res; /* never store a redirect */
        if (res && res.ok && (req.destination === "document" || /\.(css|js|png|webp|woff2|ico|svg)$/.test(url.pathname))) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match("/index.html"));
    })
  );
});

self.addEventListener("message",(e)=>{if(e.data&&e.data.type==="skipWaiting")self.skipWaiting();});
