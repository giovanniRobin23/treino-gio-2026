const CACHE = "fitcasa-v16";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./fitcasa-icon.svg", "./fitcasa-logo.svg", "./icon.svg"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(async keys => {
      // Keep the current shell and the immediately previous FitCasa cache
      // for safer rollback/offline recovery; never delete unrelated app caches.
      const previous = keys
        .filter(key => /^fitcasa-v\d+$/.test(key) && key !== CACHE)
        .sort((a, b) => Number(b.match(/v(\d+)$/)[1]) - Number(a.match(/v(\d+)$/)[1]))
        .slice(1);
      await Promise.all(previous.map(key => caches.delete(key)));
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  // Always check the network first for HTML/navigation so an installed PWA
  // cannot remain stuck on an older cached screen after a deployment.
  if (event.request.mode === "navigate" ||
      new URL(event.request.url).pathname.endsWith("/index.html")) {
    event.respondWith(
      fetch(event.request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match(event.request).then(cached => cached || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match("./index.html")))
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const client of list) if ("focus" in client) return client.focus();
    if (clients.openWindow) return clients.openWindow("./");
  }));
});
