// =====================================
// KAFFEEZÄHLER SERVICE WORKER V3
// =====================================

const CACHE_NAME = "kaffeezaehler-v3";

const APP_DATEIEN = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json"
];

// =====================================
// INSTALLATION
// =====================================

self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(APP_DATEIEN);
        })
    );

    self.skipWaiting();
});

// =====================================
// AKTIVIERUNG
// =====================================

self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(namen => {

            return Promise.all(
                namen
                    .filter(name =>
                        name.startsWith("kaffeezaehler-") &&
                        name !== CACHE_NAME
                    )
                    .map(name => caches.delete(name))
            );

        }).then(() => self.clients.claim())
    );
});

// =====================================
// OFFLINE-FIRST
// =====================================

self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") {
        return;
    }

    const url = new URL(event.request.url);

    if (url.origin !== self.location.origin) {
        return;
    }

    event.respondWith(

        caches.match(event.request).then(antwort => {

            // Gespeicherte Datei verwenden
            if (antwort) {
                return antwort;
            }

            // Nur wenn nicht gespeichert: Internet
            return fetch(event.request).then(netAntwort => {

                if (netAntwort.ok) {

                    const kopie = netAntwort.clone();

                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, kopie);
                    });
                }

                return netAntwort;
            });

        })
    );
});
