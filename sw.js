const cachePrefix = `sinhala-caption-studio:${self.registration.scope}:`;
const appCache = `${cachePrefix}1`;
const appFiles = [
  './index.html', './style.css', './script.js', './pwa.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable.png',
  './icons/apple-touch-icon.png',
];
const indexUrl = new URL('./index.html', self.location).href;
const assetUrls = new Set(appFiles.map(path => new URL(path, self.location).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(appCache).then(cache => cache.addAll(
    appFiles.map(path => new Request(path, { cache: 'reload' }))
  )));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter(name => name.startsWith(cachePrefix) && name !== appCache)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  const scopeUrl = self.registration.scope;
  if (request.mode === 'navigate' && (url.href === scopeUrl || url.href === indexUrl)) {
    event.respondWith((async () => {
      const cache = await caches.open(appCache);
      return (await cache.match(indexUrl)) || fetch(request);
    })());
  } else if (assetUrls.has(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(appCache);
      return (await cache.match(url.href)) || fetch(request);
    })());
  }
});
