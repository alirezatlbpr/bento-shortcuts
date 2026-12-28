/* TapCard (تَپ‌کارت) PWA service worker (v2.2.1).
   All precache paths are relative so the app works at any sub-path
   (e.g. /bento-shortcuts/ or /tapcard/ after a repo rename).
   When you edit the app files, bump CACHE_VERSION so installed copies update. */
const CACHE_VERSION = 'tapcard-v2.2.1';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=2.2.1',
  './app.js?v=2.2.1',
  './qrcode.min.js?v=2.2.1',
  './manifest.json',
  './icon-192.png?v=2.2.1',
  './icon-512.png?v=2.2.1',
  './favicon.png?v=2.2.1',
  './apple-touch-icon.png?v=2.2.1',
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

  // Webhook POSTs and other changing requests must never be answered from cache.
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Direct webhook fetches go to third-party origins; leave them to the browser.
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

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('./index.html');
      return undefined;
    })
  );
});
