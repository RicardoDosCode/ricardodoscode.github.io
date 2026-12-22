/* Nuv Totem — funciona offline.
   Busca a versão nova na internet (até 3 s); se não houver rede, usa a cópia salva no tablet. */
const CACHE = 'nuv-totem-v2';
const FILES = ['./', './index.html', './nuv.js?v=1', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './fotos/maracuja.webp',
  './fotos/morango-nutella.webp',
  './fotos/morango.webp',
  './fotos/ninho-geleia.webp',
  './fotos/ninho-nutella.webp',
  './fotos/ninho-oreo.webp',
  './fotos/ovomaltine.webp',
  './fotos/pave.webp',
  './fotos/pudim.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: true });
    const fromNet = fetch(req).then(res => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    });
    fromNet.catch(() => {});
    const timeout = new Promise(r => setTimeout(() => r(null), 3000));
    try {
      const res = await Promise.race([fromNet, timeout]);
      if (res) return res;
    } catch (_) {}
    if (cached) return cached;
    return fromNet;
  })());
});
