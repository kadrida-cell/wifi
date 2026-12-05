
const CACHE_NAME = "kadrida-cell-v2";
const APP_SHELL = [
  "/wifi/",
  "/wifi/index.html",
  "/wifi/manifest.json",
  "/wifi/icon-192.png",
  "/wifi/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(APP_SHELL);
    })
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith("kadrida-cell-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Jangan cache permintaan API dan Supabase
  if (url.origin !== self.location.origin) return;

  // Navigasi halaman: utamakan jaringan
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match("/wifi/index.html")
      )
    );
  }
});
