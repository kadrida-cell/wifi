
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Semua permintaan langsung ke internet agar stok dan harga selalu real-time
  event.respondWith(fetch(event.request));
});
