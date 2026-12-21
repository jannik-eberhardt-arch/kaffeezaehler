// =====================================
// KAFFEEZÄHLER OFFLINE-SERVICE-WORKER
// =====================================

const CACHE_NAME = "kaffeezaehler-v1";

const DATEIEN = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./icon-192.png",
    "./icon-512.png"
];

// Dateien für Offline-Betrieb speichern
self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(DATEIEN);
        })
    );

    self.skipWaiting();
});

// Alte Cache-Versionen entfernen
self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(namen => {

            return Promise.all(
                namen
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            );
        })
    );

    self.clients.claim();
});

// Offline gespeicherte Dateien verwenden
self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") {
        return;
    }

    const url = new URL(event.request.url);

    // Nur Dateien der eigenen Anwendung behandeln
    if (url.origin !== self.location.origin) {
        return;
    }

    event.respondWith(
        caches.match(event.request).then(antwort => {

            return antwort || fetch(event.request);
        })
    );
});