const CACHE_VERSION = 'axentro-v30-links-chat';
const PRECACHE_URLS = [
  '/',
  '/en/',
  '/services/',
  '/work/',
  '/en/work/',
  '/about.html',
  '/en/about.html',
  '/en/services.html',
  '/links.html',
  '/en/links.html',
  '/404.html',
  '/assets/css/site.css',
  '/assets/css/service.css',
  '/assets/js/head.js',
  '/assets/js/page.js',
  '/assets/js/main.js',
  '/assets/js/theme.js',
  '/assets/js/language.js',
  '/assets/js/particles.js',
  '/assets/js/scroll-bg.js',
  '/assets/js/ax-mascot.js',
  '/assets/js/protect.js',
  '/assets/js/ga.js',
  '/assets/js/ai-assistant.js',
  '/assets/js/contact-form.js',
  '/assets/fontawesome/webfonts/fa-solid-900-v2.woff2',
  '/assets/fontawesome/webfonts/fa-brands-400-v2.woff2',
  '/assets/images/axentro-ai-robot.webp',
  '/manifest.json',
  '/favicon.png'
];

// 1. Install: Pre-cache App Shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => {
      return Promise.allSettled(
        PRECACHE_URLS.map((url) => cache.add(url))
      ).then((results) => {
        results.forEach((r, i) => {
          if (r.status === 'rejected') console.warn('Pre-cache skipped:', PRECACHE_URLS[i]);
        });
      });
    })
  );
  self.skipWaiting();
});

// 2. Activate: Clean up old caches aggressively
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_VERSION) {
            return caches.delete(cacheName); // Delete old versions
          }
        })
      );
    })
  );
  self.clients.claim();
});

// 3. Fetch: Advanced Routing & Caching Strategies
self.addEventListener('fetch', (event) => {
  const { request } = event;
  
  // Ignore non-GET requests
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Strategy 1: Network First for HTML (Ensures fresh content)
  if (request.mode === 'navigate' || request.destination === 'document') {
    event.respondWith(
      fetch(request).then((networkResponse) => {
        const clone = networkResponse.clone();
        caches.open(CACHE_VERSION).then(cache => cache.put(request, clone));
        return networkResponse;
      }).catch(() => caches.match(request).then(cached => cached || caches.match('/404.html')))
    );
    return;
  }

  // Strategy 2: Network Only for AI Worker API (Prevent caching AI responses)
    if (url.pathname.startsWith('/api/')) {
    event.respondWith(fetch(request));
    return;
  }

  // Strategy 3: Stale While Revalidate for Cross-Origin (Fonts, Images, Analytics, CloudFront Video)
  if (url.origin !== self.location.origin) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        const fetchPromise = fetch(request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_VERSION).then(cache => cache.put(request, clone));
          }
          return networkResponse;
        }).catch(() => cachedResponse);
        return cachedResponse || fetchPromise;
      })
    );
    return;
  }

  // Strategy 4: Network First for Same-Origin JavaScript and CSS (Critical Fix)
  if (request.destination === 'script' || request.destination === 'style') {
    event.respondWith(
      fetch(request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_VERSION).then(cache => cache.put(request, clone));
        }
        return networkResponse;
      }).catch(() => caches.match(request))
    );
    return;
  }

  // Strategy 5: Cache First for Same-Origin Other Static Assets (Images, Icons, etc.)
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      return cachedResponse || fetch(request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_VERSION).then(cache => cache.put(request, clone));
        }
        return networkResponse;
      });
    })
  );
});
