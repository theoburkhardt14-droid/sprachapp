// Service Worker: speichert die App-Dateien, damit sie offline funktioniert.
//
// Mit Internet holt er immer die neuesten Dateien und legt eine Kopie ab.
// Ohne Internet liefert er die Kopie aus.
// Neue Dateien in FILES eintragen und dann CACHE_VERSION erhöhen.

const CACHE_VERSION = 'sprachapp-v22';

const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './js/app.js',
  './js/ui.js',
  './js/i18n.js',
  './js/i18n-en.js',
  './js/target-switch.js',
  './js/ui-lang-choice.js',
  './js/localize.js',
  './js/db.js',
  './js/srs.js',
  './js/answer-check.js',
  './js/session.js',
  './js/packs.js',
  './js/languages.js',
  './js/backup.js',
  './js/csv.js',
  './js/speech.js',
  './js/ipa.js',
  './js/grammar.js',
  './js/progress.js',
  './js/views/learn.js',
  './js/views/cards.js',
  './js/views/settings.js',
  './js/views/lists.js',
  './js/views/welcome.js',
  './js/views/grammar.js',
  './js/views/progress.js',
  './js/views/badges.js',
  './data/starter-es.js',
  './data/topics.js',
  './data/starter-en.js',
  './data/starter-en-a1.js',
  './data/starter-en-a1-2.js',
  './data/starter-en-a2.js',
  './data/starter-en-a2-2.js',
  './data/starter-en-b1.js',
  './data/starter-en-b1-2.js',
  './data/starter-en-b2.js',
  './data/starter-en-b2-2.js',
  './data/grammar-en.js',
  './data/grammar-en-a1.js',
  './data/grammar-en-a2.js',
  './data/grammar-en-b1.js',
  './data/grammar-en-b2.js',
  './data/starter-es-a2.js',
  './data/starter-es-b1.js',
  './data/starter-es-b2.js',
  './data/starter-es-a1-2.js',
  './data/starter-es-a1-3.js',
  './data/starter-es-a2-2.js',
  './data/starter-es-a2-3.js',
  './data/starter-es-b1-2.js',
  './data/starter-es-b1-3.js',
  './data/starter-es-b2-2.js',
  './data/starter-es-b2-3.js',
  './data/starter-fr.js',
  './data/starter-fr-a1-1.js',
  './data/starter-fr-a1-2.js',
  './data/starter-fr-a1-3.js',
  './data/starter-fr-a1-4.js',
  './data/starter-fr-a2-1.js',
  './data/starter-fr-a2-2.js',
  './data/starter-fr-a2-3.js',
  './data/starter-fr-a2-4.js',
  './data/grammar-es.js',
  './data/grammar-es-a2.js',
  './data/grammar-es-b1.js',
  './data/grammar-es-b2.js',
  './data/grammar-fr.js',
  './data/grammar-fr-a2.js',
  './data/grammar-en-fr-a1.js',
  './data/grammar-en-fr-a2.js',
  './data/grammar-lesson.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/flag-de.svg',
  './icons/flag-gb.svg',
  './icons/flag-es.svg',
  './icons/flag-fr.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_VERSION).then((cache) => cache.addAll(
    // cache: 'reload' holt jede Datei frisch vom Server, nicht aus dem Browser-Zwischenspeicher
    FILES.map((file) => new Request(file, { cache: 'reload' })),
  )));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  // Alte Versionen aufräumen
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

// Zuerst aus dem Netz (dann ist alles aktuell), ohne Netz aus dem Speicher.
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request, { ignoreSearch: true });
        if (cached) return cached;
        if (request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      })
  );
});
