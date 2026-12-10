const CACHE_NAME = 'cronogramas-v4.2';
const ASSETS = [
  './',
  './index.html',
  './login.html',
  './register.html',
  './style.css',
  './firebase-config.js',
  './auth.js',
  './app.js',
  './manifest.json'
];

// Instalación del Service Worker y guardado en caché
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Activación y limpieza de cachés viejas
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Estrategia: buscar en red primero, si falla usar caché (para offline)
self.addEventListener('fetch', (e) => {
  // Ignorar peticiones a Firebase (Firestore y Auth)
  if (
    e.request.url.includes('firestore') ||
    e.request.url.includes('googleapis') ||
    e.request.url.includes('identitytoolkit') ||
    e.request.url.includes('securetoken')
  ) {
    return;
  }

  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
