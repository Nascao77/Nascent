// Nascent: the last version from the network when there is one, otherwise the copy kept on the device (so it also starts without internet)
const COPIA = 'nascent';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(COPIA).then(c => c.addAll(['./', 'manifest.webmanifest', 'icona-180.png', 'icona-192.png', 'icona-512.png']))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const mio = new URL(r.url).origin === location.origin;
  if (!mio && !/fonts\.(googleapis|gstatic)\.com/.test(r.url)) return;
  e.respondWith(fetch(r).then(x => { if (x.ok || x.type === 'opaque') { const y = x.clone(); e.waitUntil(caches.open(COPIA).then(c => c.put(r, y))); } return x; })
    .catch(() => caches.match(r, { ignoreSearch: mio }).then(x => x || (r.mode === 'navigate' ? caches.match('./') : undefined)).then(x => x || Response.error())));
});
