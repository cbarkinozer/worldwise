// Offline-friendly shell: pages and photos you have seen keep working without a connection.
// Bump V with WW_V (index.html) so old caches are dropped on the next visit.
const V = 'r17';
const SHELL = `shell-${V}`, MEDIA = `media-${V}`, MAX_MEDIA = 400;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(['/', '/manifest.webmanifest', '/img/icon-192.png'])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== MEDIA).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function trim() {
  const c = await caches.open(MEDIA), keys = await c.keys();
  for (const k of keys.slice(0, Math.max(0, keys.length - MAX_MEDIA))) await c.delete(k);
}

async function cacheFirst(req, name) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || (res.type === 'opaque' && name === SHELL)) {  // opaque = cross-origin script/CSS (pinned versions)
    const c = await caches.open(name);
    await c.put(req, res.clone());
    if (name === MEDIA) trim();
  }
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || req.headers.has('range')) return;
  // the page itself: network first so new versions show up, cached copy when offline
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(SHELL).then(c => c.put('/', copy)); }
      return res;
    }).catch(() => caches.match('/')));
    return;
  }
  if (url.origin === location.origin) {
    // audio streams with range requests and analytics must stay live; everything else is versioned or rarely changes
    if (url.pathname.startsWith('/audio/') || url.pathname.startsWith('/_vercel/')) return;
    if (url.searchParams.has('v')) e.respondWith(cacheFirst(req, SHELL));
    else if (url.pathname.startsWith('/img/')) e.respondWith(cacheFirst(req, MEDIA));
    return;
  }
  // pinned-version libraries and fonts; map tiles and Google embeds are left to the network
  if (/^(unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname)) e.respondWith(cacheFirst(req, SHELL));
});
