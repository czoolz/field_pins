// Offline support: keep the app's own files on the phone so it opens without internet.
// Your pins live in the phone's storage, not here. Map images still need a signal.
// Bump VERSION when files change.
const VERSION = "v12";
const FILES = ["./", "index.html", "leaflet.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Network first (so updates arrive when online), falling back to the saved copy offline.
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;  // map servers: straight to the network
  if (url.pathname.endsWith("version.json")) return;  // update checks always go to the site
  e.respondWith(
    fetch(e.request.url, {cache: "no-cache", credentials: "same-origin"}).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match("index.html")))
  );
});
