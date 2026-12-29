/* TapCard (تَپ‌کارت) v3.5 — PWA service worker.
   All precache paths are relative so the app works at any sub-path
   (e.g. /bento-shortcuts/). When you edit app files, bump CACHE_VERSION. */
const CACHE_VERSION = 'tapcard-v3.5.0';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=3.5.0',
  './api.js?v=3.5.0',
  './motion.js?v=3.5.0',
  './app.js?v=3.5.0',
  './manifest.json',
  './icon-192.png?v=3.5.0',
  './icon-512.png?v=3.5.0',
  './favicon.png?v=3.5.0',
  './apple-touch-icon.png?v=3.5.0',
  './fonts/vazirmatn-arabic.woff2',
  './fonts/vazirmatn-latin.woff2',
  './fonts/vazirmatn-latin-ext.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Third-party origins are never answered from the app cache.
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put('./index.html', copy)).catch(() => {});
          return response;
        })
        .catch(() => caches.match('./index.html').then((cached) => cached || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => cached);
    })
  );
});
