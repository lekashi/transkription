/**
 * LectureFlow Offline Service Worker
 * Hält die komplette App-Shell auf dem Galaxy Tab S8 offline verfügbar,
 * sodass Aufnahmen im Hörsaal auch komplett ohne WLAN gestartet & gespeichert werden können.
 */

const CACHE_NAME = "lectureflow-pwa-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.json",
  "./js/app.js",
  "./js/db.js",
  "./js/recorder.js",
  "./js/gemini.js",
  "./js/markdown.js",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Niemals Gemini-API-Requests cachen
  if (url.hostname.includes("googleapis.com") || req.method !== "GET") {
    return;
  }

  // App-Shell: Stale-While-Revalidate (sofort offline da + aktualisiert sich im Hintergrund bei WLAN)
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((resp) => {
          if (resp && resp.status === 200 && resp.type === "basic") {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return resp;
        })
        .catch(() => cached || caches.match("./index.html"));

      return cached || networkFetch;
    })
  );
});
