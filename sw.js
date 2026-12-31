// VMM Jharkhand Trackers service worker: makes the portal installable and opens fast.
// The portal page opens at once from the saved copy; a newer one is fetched behind it and the page is told (31 Dec, see checkUpdate in index.html).
// Everything else is fetched fresh when online, and the saved copy is used only offline. Requests to the Google backend are never cached.
const CACHE = 'daily-tracker-v192';
const DATA = 'daily-tracker-data';   // kept across app updates; one copy per file
const PAGE = './index.html';
const SHELL = [PAGE, './manifest.json', './icon-192.png', './icon-512.png', './fonts/outfit.woff2'];
const ROOT = new URL('./', self.location).pathname;
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter(k => k.startsWith('daily-tracker-') && k !== CACHE && k !== DATA);
    let changed = false;
    const now = await caches.match(PAGE, { cacheName: CACHE });
    for (const k of old) {
      const was = await caches.match('./', { cacheName: k }) || await caches.match(PAGE, { cacheName: k });
      if (was && now && await was.text() !== await now.clone().text()) changed = true;
      await caches.delete(k);
    }
    await self.clients.claim();
    if (changed) await tell();
  })());
});
const tell = async () => (await self.clients.matchAll({ type: 'window' })).filter(isPage).forEach(c => c.postMessage({ nv: 1 }));
const isPage = c => { const p = new URL(c.url).pathname; return p === ROOT || p === ROOT + 'index.html'; };
// is there a newer portal page? (at most one look every 20 seconds). An older copy from a slow server never replaces a newer one.
let looked = 0;
async function renew() {
  if (Date.now() - looked < 20000) return; looked = Date.now();
  const res = await fetch(PAGE, { cache: 'no-cache' }); if (!res.ok) return;
  const c = await caches.open(CACHE), was = await c.match(PAGE), when = r => Date.parse(r.headers.get('last-modified') || '') || 0;
  const text = await res.clone().text(); if (!/<\/html>/.test(text)) return;
  if (was && (await was.text() === text || when(res) < when(was))) return;
  await c.put(PAGE, res); if (was) await tell();
}
self.addEventListener('message', e => { if (e.data && e.data.chk) e.waitUntil(renew().catch(() => {})); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const u = new URL(req.url);
  if (req.mode === 'navigate' && (u.pathname === ROOT || u.pathname === ROOT + 'index.html')) {
    const saved = caches.open(CACHE).then(c => c.match(PAGE));
    e.respondWith(saved.then(hit => hit || fetch(req)));
    e.waitUntil(saved.then(renew).catch(() => {}));
    return;
  }
  // versioned data files (?v=…&c=1) never change, so they are served from the phone after the first download
  if (u.searchParams.get('c') === '1') {
    e.respondWith(caches.open(DATA).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { c.keys().then(ks => ks.forEach(k => { if (new URL(k.url).pathname === u.pathname && k.url !== req.url) c.delete(k); })); c.put(req, res.clone()); }
      return res;
    }))));
    return;
  }
  if (/\/(fonts\/[^/]+|(icon|apple)[^/]*\.png)$/.test(u.pathname) && u.pathname.indexOf('/signage/') < 0) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
  }).catch(() => caches.match(req).then(r => r || caches.match(PAGE))));
});
// Phone reminders (25 Dec, demo for AM): rings even when the portal is closed; a tap opens that store's pending list
self.addEventListener('push', e => {
  if (e.notification) return;   // iOS 18.4+ shows the message itself (declarative push)
  let m = {}; try { m = e.data.json(); } catch (x) {}
  const d = Object.assign({ store: m.store }, m.notification || m);
  e.waitUntil(self.registration.showNotification(d.title || 'VMM Trackers reminder', { body: d.body || 'You have pending tasks.', icon: 'icon-192.png?v=3', tag: 'rm-' + (d.store || ''), renotify: true, silent: false, vibrate: [300, 150, 300, 150, 300], data: { store: d.store || '' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const st = (e.notification.data || {}).store || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    const w = ws.find(x => new URL(x.url).pathname.startsWith(new URL('./', self.location).pathname));
    if (w) { w.postMessage({ rm: st }); return w.focus(); }
    return self.clients.openWindow('./?rm=' + encodeURIComponent(st));
  }));
});
