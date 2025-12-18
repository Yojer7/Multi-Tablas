const NOMBRE_CACHE = 'tablas-multi-v4';
const ARCHIVOS_APP = [
  './',
  './index.html',
  './index2.html',
  './index3.html',
  './index4.html',
  './index5.html',
  './index6.html',
  './index7.html',
  './index8.html',
  './index9.html',
  './index10.html',
  './index11.html',
  './multiplicacion.png',
  './fiesta.gif',
  './triste.gif'
];

// Instalación: Se ejecuta una sola vez y guarda todo
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(NOMBRE_CACHE)
      .then(cache => {
        console.log('Guardando las 11 tablas en caché...');
        return cache.addAll(ARCHIVOS_APP);
      })
  );
});

// Activación: Limpia versiones viejas del cache
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== NOMBRE_CACHE)
        .map(key => caches.delete(key))
      );
    })
  );
});

// Intercepción: Responde con lo guardado aunque no haya internet
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(respuestaCacheada => {
        return respuestaCacheada || fetch(event.request);
      })
  );
});
