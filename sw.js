// Pica Boricua — service worker v16 (cache-first, caché versionada)
const CACHE_NAME = "pica-boricua-v20"; // v16 rehecha (decisión E1, 2026-12-18): salto de caché limpio desde v19 — el contenido cambió bajo el mismo nombre y ningún aparato debe quedarse con la copia anterior
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  // v15: el logo y los sonidos salieron del HTML incrustado en base64
  // a archivos del repo; se precargan para que el juego offline los
  // tenga desde la primera instalación.
  "./logo.webp",
  "./sonidos/manigueta.wav",
  "./sonidos/tac.wav",
  "./sonidos/moneda.wav",
  "./sonidos/toc.wav",
  "./sonidos/victoria.wav",
  "./sonidos/derrota.wav"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          // Guarda copia de respuestas válidas del mismo origen para uso sin conexión.
          if (response && response.status === 200 && new URL(request.url).origin === self.location.origin) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => {
          // Sin conexión y sin caché de la petición: sirve la página principal.
          if (request.mode === "navigate") {
            return caches.match("./index.html");
          }
          return cached;
        });
    })
  );
});
