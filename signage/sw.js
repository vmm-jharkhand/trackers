// Signage Printing app (signage/): makes it installable and lets it open without internet.
// Files are fetched fresh when online, so a template change shows at once; the saved copy is used only offline.
const CACHE = 'vmm-signage-v2';
const SHELL = ['./', 'styles.css', 'store.css', 'store.js', 'engine.js', 'app.js', 'config.json', 'words.txt', 'fonts/hn-cn.woff', 'fonts/rupee.woff', '../fonts/outfit.woff2', 'manifest.json', 'icon-sq-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('vmm-signage-') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = u.origin + u.pathname;   // without ?v=…, so one saved copy per file
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy))); }
    return res;
  }).catch(() => caches.match(key).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
