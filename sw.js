/* Sheno FC — Service Worker for Offline & Add-to-Home-Screen Support */
const CACHE = 'sheno-fc-v2';
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './css/fir-game.css',
  './css/players.css',
  './js/data.js',
  './js/storage.js',
  './js/app.js',
  './js/fir-game.js',
  './js/studio.js',
  './js/extras.js',
  './js/lookbook.js',
  './js/players.js',
  './js/matchday.js',
  './js/owner.js',
  './js/init.js',
  './img/badge.jpg'
];

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', ev => {
  ev.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', ev => {
  if (ev.request.method !== 'GET') return;
  ev.respondWith(
    caches.match(ev.request).then(cached => cached || fetch(ev.request).then(res => {
      if (res && res.status === 200 && res.type === 'basic') {
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(ev.request, clone)).catch(() => {});
      }
      return res;
    }).catch(() => cached))
  );
});
