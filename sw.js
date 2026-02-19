// Service Worker for AR Promo Banner
// Caches static assets for faster repeat loads

var CACHE_NAME = "ar-banner-v1";
var ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./promo.mp4",
  "./banner.fset",
  "./banner.fset3",
  "./banner.iset",
  "./manifest.json",
];

// Install — cache critical assets
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      console.log("[SW] Caching assets");
      return cache.addAll(ASSETS_TO_CACHE);
    }),
  );
  self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (k) {
            return k !== CACHE_NAME;
          })
          .map(function (k) {
            return caches.delete(k);
          }),
      );
    }),
  );
  self.clients.claim();
});

// Fetch — network first, fallback to cache
self.addEventListener("fetch", function (event) {
  // Skip non-GET and CDN requests (A-Frame, AR.js must always fetch latest)
  if (event.request.method !== "GET") return;
  var url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then(function (response) {
        // Cache successful responses
        if (response && response.status === 200) {
          var clone = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, clone);
          });
        }
        return response;
      })
      .catch(function () {
        // Network failed — try cache
        return caches.match(event.request);
      }),
  );
});
