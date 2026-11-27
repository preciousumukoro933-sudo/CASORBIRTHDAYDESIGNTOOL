// CASOR Birthday Flyer service worker.
// Bump VERSION whenever files change so phones pick up the update.
const VERSION = 'casor-flyer-v1';
const CORE = [
  '/', '/index.html', '/manifest.webmanifest',
  '/assets/template.jpg', '/assets/photo-mask.png', '/assets/tint-mask.png',
  '/assets/fonts/Poppins-Regular.ttf', '/assets/fonts/Poppins-Medium.ttf',
  '/assets/fonts/Poppins-SemiBold.ttf', '/assets/fonts/Anton-Regular.ttf',
  '/assets/icons/icon-192.png', '/assets/icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Pages: try the network first so updates show, fall back to the saved copy offline
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('/index.html', copy)); return res; })
        .catch(() => caches.match('/index.html'))
    );
    return;
  }
  // Images, fonts, scripts: use the saved copy, fetch and save it if missing
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
