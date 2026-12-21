/* Service Worker · 离线缓存
   改内容后请把 VERSION 加一（例如 v1 -> v2），否则老访客会继续用缓存。 */
const VERSION = 'v3';
const CACHE = 'se-aurora-' + VERSION;

const ASSETS = [
  './',
  './index.html',
  './guide.html',
  './hokkaido/',
  './hokkaido/index.html',
  './kansai-hokkaido/',
  './kansai-hokkaido/index.html',
  './404.html',
  './assets/manifest.webmanifest',
  './assets/og-hokkaido.jpg',
  './assets/og-kansai-hokkaido.jpg',
  './assets/icon.svg',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/favicon.png',
  './assets/og-cover.jpg',
  './assets/map-national.svg',
  './assets/map-arctic.svg',
  './assets/qr.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(ASSETS.map((u) => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  // 导航：网络优先，失败回落到同 URL 缓存 / 首页
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() =>
          caches.match(req).then((hit) => hit || caches.match('./index.html').then((i) => i || caches.match('./')))
        )
    );
    return;
  }

  // 静态资源：缓存优先
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      });
    })
  );
});
