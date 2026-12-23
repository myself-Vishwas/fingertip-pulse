// Save the app on the phone so it opens without internet
const FILES = ["./", "index.html", "manifest.json"];
self.addEventListener("install", e =>
  e.waitUntil(caches.open("pulse-v1").then(c => c.addAll(FILES))));
self.addEventListener("fetch", e =>
  e.respondWith(caches.match(e.request).then(saved => saved || fetch(e.request))));
