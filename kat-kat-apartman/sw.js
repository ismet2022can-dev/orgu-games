// Kat Kat Apartman – çevrimdışı önbellek / offline cache (otomatik üretildi)
const ONEK = 'apartman-', CACHE = ONEK + '545d8b1c4d';
const DOSYALAR = ["./", "index.html", "gizlilik.html", "manifest.webmanifest", "ikon-192.png", "ikon-512.png", "apple-touch-icon.png", "favicon-32.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(ONEK) && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url); if (u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if (res.ok && res.type === 'basic') { const k = res.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); }
    return res;
  }).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
