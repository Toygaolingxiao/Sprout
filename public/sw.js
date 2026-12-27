/**
 * Sprout service worker.
 *
 * Cache-name policy: bump VERSION whenever the shell list or caching
 * strategy changes; activate deletes every older sprout-* cache. Runtime
 * caches are entry-capped (oldest first out) so hashed _next/static chunks
 * and visited pages cannot grow without bound between bumps.
 *
 * - Navigations: network-first, HTML cached so visited checklists stay
 *   readable offline (progress itself lives in localStorage), falling back
 *   to the trilingual offline page.
 * - /_next/static/* and shell assets: cache-first (content-hashed or
 *   versioned by the cache name).
 * - /illustrations/*: stale-while-revalidate, so cached pages keep their
 *   illustrations offline but a replaced illustration refreshes in the
 *   background.
 */
const VERSION = 'v5';
const SHELL_CACHE = `sprout-shell-${VERSION}`;
const PAGE_CACHE = `sprout-pages-${VERSION}`;
const STATIC_CACHE = `sprout-static-${VERSION}`;
const ILLUSTRATION_CACHE = `sprout-illustrations-${VERSION}`;
const CURRENT_CACHES = [SHELL_CACHE, PAGE_CACHE, STATIC_CACHE, ILLUSTRATION_CACHE];
const SHELL = ['/offline.html', '/manifest.json', '/favicon.svg', '/icons/icon-192.png', '/icons/icon-512.png'];
const CACHE_CAPS = {
  [PAGE_CACHE]: 60,
  [STATIC_CACHE]: 160,
  [ILLUSTRATION_CACHE]: 80,
};

/** Drop oldest entries (insertion order) until the cache fits its cap. */
async function trimCache(cacheName) {
  const cap = CACHE_CAPS[cacheName];
  if (!cap) return;
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - cap)).map((key) => cache.delete(key)));
}

async function putAndTrim(cacheName, request, response) {
  const cache = await caches.open(cacheName);
  await cache.put(request, response);
  await trimCache(cacheName);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('sprout-') && !CURRENT_CACHES.includes(key))
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => Promise.all(Object.keys(CACHE_CAPS).map(trimCache)))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            void putAndTrim(PAGE_CACHE, request, response.clone());
          }
          return response;
        })
        .catch(
          async () =>
            (await caches.match(request)) ||
            (await caches.match('/offline.html')) ||
            Response.error(),
        ),
    );
    return;
  }

  if (url.pathname.startsWith('/illustrations/')) {
    event.respondWith(
      caches.open(ILLUSTRATION_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const network = fetch(request)
          .then((response) => {
            if (response.ok) void putAndTrim(ILLUSTRATION_CACHE, request, response.clone());
            return response;
          })
          .catch(() => cached || Response.error());
        return cached || network;
      }),
    );
    return;
  }

  const isShellAsset = SHELL.includes(url.pathname) || url.pathname.startsWith('/icons/');
  const isStaticAsset = url.pathname.startsWith('/_next/static/');
  if (!isShellAsset && !isStaticAsset) return;

  const cacheName = isShellAsset ? SHELL_CACHE : STATIC_CACHE;
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok) void putAndTrim(cacheName, request, response.clone());
        return response;
      });
    }),
  );
});
