self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Meneruskan semua permintaan langsung ke internet agar stok & harga voucher selalu real-time
  event.respondWith(fetch(event.request));
});