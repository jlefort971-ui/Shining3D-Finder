const CACHE_NAME = "shining3d-finder-v11";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./app.js",
  "./manifest.webmanifest"
];

// Installation
self.addEventListener("install", event => {
  self.skipWaiting();
});

// Activation et suppression des anciens caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Chargement prioritaire depuis Internet
self.addEventListener("fetch", event => {
  const request = event.request;

  if (
    request.method !== "GET" ||
    new URL(request.url).origin !== self.location.origin
  ) {
    return;
  }

  event.respondWith(
    fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();

        event.waitUntil(
          caches.open(CACHE_NAME).then(cache =>
            cache.put(request, copy)
          )
        );
      }

      return response;
    }).catch(() => caches.match(request))
  );
});
