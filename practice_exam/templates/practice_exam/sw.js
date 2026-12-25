// Keeps the app on the device so it opens without a connection.
const CACHE = 'fetena-{{ v }}';
const FILES = {{ files|safe }};

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(names => Promise.all(names.filter(n => n.startsWith('fetena-') && n !== CACHE).map(n => caches.delete(n))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope) || r.headers.has('range')) return;
  // The page itself comes from the network first, so updates arrive at once.
  e.respondWith(r.mode === 'navigate'
    ? fetch(r).catch(() => caches.match('./').then(hit => hit || Response.error()))
    : caches.match(r).then(hit => hit || fetch(r)));
});
