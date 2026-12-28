// Guarda la aplicación para abrirla sin conexión. Nunca guarda datos ni archivos de Supabase.
const CACHE = 'cmr-rh-1', BASE = ['/', '/manifest.webmanifest', '/iconos/icono-192.png'];
const EXTERNOS = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (r.mode === 'navigate' && u.origin === location.origin && (u.pathname === '/' || u.pathname === '/index.html')) {
    // Con red, siempre la versión más reciente; sin red, la última guardada
    e.respondWith(fetch(r).then(x => { if (x.ok) { const c = x.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put('/', c))); } return x; }).catch(() => caches.match('/')));
  } else if (EXTERNOS.includes(u.hostname) || (u.origin === location.origin && u.pathname.startsWith('/iconos/'))) {
    e.respondWith(caches.match(r).then(g => {
      const red = fetch(r).then(x => { if (x.ok || x.type === 'opaque') { const c = x.clone(); return caches.open(CACHE).then(k => k.put(r, c)).then(() => x); } return x; });
      if (g) { e.waitUntil(red.catch(() => {})); return g; }
      return red;
    }));
  }
});
