/* ELREFAEI ACADEMY service worker — offline shell for the site */
const CACHE = "ea-v7";
const PAGES = ["/", "/index.html", "/read/", "/games/", "/questions/", "/board/"];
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
  // pages and data: always try the network first so updates show immediately
  if (/\.(mp3|m4a|wav|ogg)$/i.test(url.pathname)) return; // audio stays on the network
  if (req.mode === "navigate") {
    // the five main pages: always the network copy, kept only as an offline fallback
    e.respondWith(
      fetch(req).then((res) => {
        if (res && res.redirected) return res; /* a redirect is never cached */
        if (res && res.ok && PAGES.indexOf(url.pathname) !== -1) {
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
