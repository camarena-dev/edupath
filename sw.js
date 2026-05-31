// ── EduPath Service Worker ────────────────────────────────────────────────
const CACHE_NAME = 'edupath-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/src/assets/styles.css',
  '/src/db/database.js',
  '/src/api/quotes.js',
  '/src/components/router.js',
  '/src/pages/splash.js',
  '/src/pages/home.js',
  '/src/pages/explore.js',
  '/src/pages/lessons.js',
  '/src/pages/progress.js',
  '/src/pages/profile.js',
  '/src/app.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  // Network-first for API, cache-first for assets
  if (e.request.url.includes('quotable.io')) {
    e.respondWith(
      fetch(e.request).catch(() => new Response(
        JSON.stringify({ content: 'El conocimiento es poder.', author: 'Francis Bacon' }),
        { headers: { 'Content-Type': 'application/json' } }
      ))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone));
        return res;
      });
    })
  );
});
