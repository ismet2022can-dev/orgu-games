// Kat Kat Apartman – çevrimdışı önbellek / offline cache (otomatik üretildi)
const ONEK = 'apartman-', CACHE = ONEK + '79694b0200';
const DOSYALAR = ["./", "index.html", "gizlilik.html", "manifest.webmanifest", "ikon-192.png", "ikon-512.png", "apple-touch-icon.png", "favicon-32.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(DOSYALAR.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(ONEK) && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url); if (u.origin !== location.origin) return;
  // Sayfanın kendisi önce internetten gelir (4 sn), yoksa önbellekten: güncelleme ilk açılışta görünür
  if (e.request.mode === 'navigate') { e.respondWith(new Promise(ok => { let b = 0; const y = () => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')); const z = setTimeout(() => y().then(r => { if (!b && r) { b = 1; ok(r); } }), 4000); fetch(e.request, { cache: 'no-cache' }).then(res => { clearTimeout(z); if (res.ok) { const k = res.clone(); caches.open(CACHE).then(c => c.put(e.request.url.split('?')[0], k)); } if (!b) { b = 1; ok(res); } }).catch(() => { clearTimeout(z); y().then(r => { if (!b) { b = 1; ok(r || Response.error()); } }); }); })); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if (res.ok && res.type === 'basic') { const k = res.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); }
    return res;
  }).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
