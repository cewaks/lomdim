// מטמון לשימוש בלי אינטרנט. להעלות את המספר בכל שינוי בקבצים.
const CACHE = "lomdim-v4";
const FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png",
  "data/1-bereshit.js", "data/2-shemot.js", "data/3-vayikra.js", "data/4-bamidbar.js", "data/5-devarim.js", "data/schedule.js", "math/topics.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // רשת קודם (כדי לקבל עדכונים), ואם אין אינטרנט - מהמטמון
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && (new URL(e.request.url).origin === location.origin || /fonts\.(googleapis|gstatic)\.com/.test(e.request.url))) {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
