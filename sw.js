// Compendio Arcano v1.0 - service worker (funciona sin conexión)
// Al publicar cambios, sube el número de versión para que los móviles actualicen la caché.
const CACHE = 'compendio-arcano-v1.0.0';
const ASSETS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/styles.css",
  "js/core.js",
  "js/data/01-alquimista.js",
  "js/data/02-bardo.js",
  "js/data/03-bruja.js",
  "js/data/04-chaman.js",
  "js/data/05-clerigo-oraculo.js",
  "js/data/06-convocador.js",
  "js/data/07-druida.js",
  "js/data/08-explorador.js",
  "js/data/09-rabioso-de-sangre.js",
  "js/data/10-hechicero-mago.js",
  "js/data/11-magus.js",
  "js/data/12-inquisidor.js",
  "js/data/13-paladin.js",
  "js/app.js",
  "js/pwa.js",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('index.html')))
  );
});
