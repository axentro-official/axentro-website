const CACHE_VERSION = 'axentro-v50-clips';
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
  '/assets/css/site.css?v=2',
  '/assets/css/service.css',
  '/assets/js/head.js',
  '/assets/js/page.js',
  '/assets/js/main.js',
  '/assets/js/theme.js',
  '/assets/js/language.js',
  '/assets/js/particles.js',
  '/assets/js/scroll-bg.js?v=2',
  '/assets/js/ax-mascot.js?v=19',
  '/assets/js/protect.js',
  '/assets/js/ga.js',
  '/assets/js/ai-assistant.js',
  '/assets/js/contact-form.js',
  '/assets/js/counter.js',
  '/assets/js/work.js',
  '/assets/fontawesome/webfonts/fa-solid-900-v2.woff2',
  '/assets/fontawesome/webfonts/fa-brands-400-v2.woff2',
  '/assets/images/axentro-ai-robot.webp',
  '/manifest.json',
  '/favicon.png'
];

const NAV_TIMEOUT_MS = 3500;
const ASSET_TIMEOUT_MS = 3000;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) =>
      Promise.allSettled(PRECACHE_URLS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => n !== CACHE_VERSION).map((n) => caches.delete(n)));
      if (self.registration.navigationPreload) {
        try { await self.registration.navigationPreload.enable(); } catch (e) {}
      }
      await self.clients.claim();
    })()
  );
});

function putInCache(request, response) {
  if (!response || response.status !== 200 || response.type === 'opaque') return;
  const copy = response.clone();
  caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(
      (v) => { clearTimeout(t); resolve(v); },
      (e) => { clearTimeout(t); reject(e); }
    );
  });
}

const OFFLINE_HTML =
  '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<title>Axentro</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0a0a0c;color:#e4e4e7;font-family:system-ui,sans-serif;text-align:center">' +
  '<div><h1 style="color:#9fff00;margin:0 0 8px">AXENTRO</h1><p>الاتصال ضعيف حاليًا، جاري إعادة المحاولة…</p>' +
  '<p><a href="" style="color:#9fff00">إعادة التحميل</a></p></div>' +
  '<script>setTimeout(function(){location.reload()},5000)</script></body></html>';

// صفحات الموقع: الشبكة أولًا بحد أقصى 3.5 ثانية، وبعدها النسخة المحفوظة فورًا
async function handleNavigation(event) {
  const request = event.request;
  const network = (async () => {
    const preload = await event.preloadResponse;
    const res = preload || (await fetch(request));
    putInCache(request, res);
    return res;
  })();
  network.catch(() => {});
  try {
    return await withTimeout(network, NAV_TIMEOUT_MS);
  } catch (e) {
    const cached =
      (await caches.match(request, { ignoreSearch: true })) ||
      (await caches.match(new URL(request.url).pathname.replace(/index\.html$/, ''), { ignoreSearch: true }));
    if (cached) {
      event.waitUntil(network.then(() => {}, () => {}));
      return cached;
    }
    try {
      return await network;
    } catch (err) {
      return new Response(OFFLINE_HTML, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
  }
}

// السكربتات والتنسيقات: الشبكة بحد أقصى 3 ثواني، وبعدها النسخة المحفوظة
async function handleCode(event) {
  const request = event.request;
  const network = fetch(request).then((res) => { putInCache(request, res); return res; });
  network.catch(() => {});
  try {
    return await withTimeout(network, ASSET_TIMEOUT_MS);
  } catch (e) {
    const cached = await caches.match(request);
    if (cached) return cached;
    // مش محفوظ: نستنى الشبكة لحد 10 ثواني بس، عشان الصفحة ما تفضلش معلقة
    try { return await withTimeout(network, 10000); } catch (err) { return new Response('', { status: 504 }); }
  }
}

// الصور والخطوط وباقي الملفات الثابتة: من الحفظ فورًا، وإلا من الشبكة
async function handleStatic(event) {
  const request = event.request;
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const res = await withTimeout(fetch(request), 15000);
    putInCache(request, res);
    return res;
  } catch (e) {
    return new Response('', { status: 504 });
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  // أي حاجة من دومين تاني (إحصائيات، خطوط خارجية) يتعامل معاها المتصفح مباشرة
  if (url.origin !== self.location.origin) return;
  // واجهات الـ API وخدمات Cloudflare الداخلية بدون تدخل
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/cdn-cgi/')) return;

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(event));
    return;
  }
  if (request.destination === 'script' || request.destination === 'style') {
    event.respondWith(handleCode(event));
    return;
  }
  event.respondWith(handleStatic(event));
});
