const CACHE_NAME = 'otter-odds-v1';
const FILES = [
  './',
  './index.html',
  './manifest.json',
  './small-icon.png',
  './icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(FILES)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});