const C = 'prancha-v1';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./','manifest.json','icone-192.png','icone-512.png']))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(g => g || fetch(e.request).then(r => {
    if (r.ok) { const copia = r.clone(); caches.open(C).then(c => c.put(e.request, copia)); }
    return r;
  })));
});
