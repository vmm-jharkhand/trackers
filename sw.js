// VMM Jharkhand Trackers service worker: makes the portal installable and opens fast.
// Pages are fetched fresh when online (so updates show at once); the saved copy is used only offline.
// Requests to the Google backend are never cached.
const CACHE = 'daily-tracker-v189';
const DATA = 'daily-tracker-data';   // kept across app updates; one copy per file
const SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('daily-tracker-') && k !== CACHE && k !== DATA).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const u = new URL(req.url);
  // fast-open demo: versioned data files (?v=…&c=1) never change, so they are served from the phone after the first download
  if (u.searchParams.get('c') === '1') {
    e.respondWith(caches.open(DATA).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { c.keys().then(ks => ks.forEach(k => { if (new URL(k.url).pathname === u.pathname && k.url !== req.url) c.delete(k); })); c.put(req, res.clone()); }
      return res;
    }))));
    return;
  }
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
  }).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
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
