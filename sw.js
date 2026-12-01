const version = 'ngo-geng-kiu-v1.9.0';
const files = ['./', './index.html', './style.css?v=1.9.0', './game.js?v=1.9.0', './street.webp',
  './icon-192.png', './icon-512.png', './manifest.webmanifest'];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(version).then((cache) => cache.addAll(files)));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys
    .filter((key) => key.startsWith('ngo-geng-kiu-') && key !== version)
    .map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.open(version).then((cache) => cache.match('./index.html'))));
    return;
  }
  if (files.some((file) => new URL(file, self.registration.scope).href === event.request.url)) {
    event.respondWith(caches.open(version).then(async (cache) =>
      (await cache.match(event.request)) || fetch(event.request)));
  }
});
