const CACHE_NAME = "cybershield-norilsk-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./404.html",
  "./css/styles.css",
  "./js/data.js",
  "./js/storage.js",
  "./js/notifications.js",
  "./js/achievements.js",
  "./js/progress.js",
  "./js/quiz.js",
  "./js/phoneSimulator.js",
  "./js/chatSimulator.js",
  "./js/phishingTrainer.js",
  "./js/redFlagGame.js",
  "./js/checklist.js",
  "./js/memoGenerator.js",
  "./js/latestSchemes.js",
  "./js/main.js",
  "./data/latest-schemes.json",
  "./assets/favicon.svg",
  "./assets/apple-touch-icon.svg",
  "./assets/og-image.svg",
  "./manifest.json",
  "./browserconfig.xml",
  "./robots.txt",
  "./sitemap.xml"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
    ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match("./index.html"));
    }),
  );
});
