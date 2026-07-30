/**
 * service-worker.js — Habilita instalación en pantalla de inicio (iOS
 * Safari incluido) y funcionamiento 100% offline desde el primer uso.
 *
 * Estrategia: "cache-first" para todo el shell de la app (HTML/CSS/JS/
 * íconos) — son archivos que solo cambian cuando el usuario actualiza la
 * app, no datos dinámicos (esos viven en IndexedDB, no acá). Al instalar,
 * se precachea la lista completa de archivos de la app; así la primera
 * vez que se abre SIN conexión (por ejemplo recién instalada en un
 * iPhone en modo avión) ya funciona igual.
 *
 * Se sube de versión el número de CACHE_NAME cada vez que cambie algún
 * archivo del shell — eso dispara `install` de nuevo, precachea la
 * versión nueva, y `activate` borra la caché vieja. Si no se sube la
 * versión, los usuarios con la app ya instalada NO van a recibir cambios
 * de HTML/CSS/JS (van a seguir viendo la versión vieja cacheada).
 */

const CACHE_VERSION = 'v2';
const CACHE_NAME = `hipertrofia-shell-${CACHE_VERSION}`;

// Rutas relativas al Service Worker (que vive en la raíz del sitio), para
// que funcione igual en localhost, un dominio propio, o una subruta de
// GitHub Pages (ej. usuario.github.io/repo/). Estructura plana: todo el
// shell son 4 archivos (HTML, CSS, JS, manifest) + 3 íconos, sin carpetas.
const SHELL_FILES = [
  './',
  './index.html',
  './manifest.json',
  './styles.css',
  './app.js',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_FILES))
      .then(() => self.skipWaiting()), // activa la versión nueva sin esperar a cerrar todas las pestañas
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)),
      ))
      .then(() => self.clients.claim()), // toma control de las pestañas ya abiertas
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Solo interceptamos GET del mismo origen. Todo lo demás (si algún día
  // se agrega una llamada a una API externa) pasa directo a la red.
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) {
    return;
  }

  // Navegación (abrir/recargar la app): cache-first con index.html como
  // último recurso si la red falla. Esto es lo que hace que la app abra
  // aunque el teléfono esté en modo avión.
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html').then((cached) => cached || fetch(request)),
    );
    return;
  }

  // Resto de archivos del shell: cache-first, con fallback a red (y se
  // guarda en caché lo que venga de la red por si el archivo no estaba
  // precacheado todavía, ej. después de un deploy nuevo).
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
        }
        return response;
      }).catch(() => cached);
    }),
  );
});
