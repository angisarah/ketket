// Keeps the app on the device so it opens without a connection.
const CACHE = 'fetena-642eaada0d';
const FILES = ["./", "app/app.js?v=642eaada0d", "app/bank.json?v=642eaada0d", "app/fonts/ethiopic.woff2", "app/fonts/overpass.woff2", "app/icon-192.png?v=642eaada0d", "app/icon-512.png?v=642eaada0d", "app/logo.svg?v=642eaada0d", "app/manifest.webmanifest?v=642eaada0d", "app/mark.svg?v=642eaada0d", "app/signs/14.webp?v=642eaada0d", "app/signs/380.webp?v=642eaada0d", "app/signs/382.webp?v=642eaada0d", "app/signs/390.webp?v=642eaada0d", "app/signs/401.webp?v=642eaada0d", "app/signs/402.webp?v=642eaada0d", "app/signs/404.webp?v=642eaada0d", "app/signs/405.webp?v=642eaada0d", "app/signs/411.webp?v=642eaada0d", "app/signs/418.webp?v=642eaada0d", "app/signs/423.webp?v=642eaada0d", "app/signs/424.webp?v=642eaada0d", "app/signs/425.webp?v=642eaada0d", "app/signs/472.webp?v=642eaada0d", "app/signs/477.webp?v=642eaada0d", "app/signs/478.webp?v=642eaada0d", "app/signs/481.webp?v=642eaada0d", "app/signs/496.webp?v=642eaada0d", "app/signs/505.webp?v=642eaada0d", "app/signs/676.webp?v=642eaada0d", "app/signs/678.webp?v=642eaada0d", "app/signs/684.webp?v=642eaada0d", "app/signs/685.webp?v=642eaada0d", "app/style.css?v=642eaada0d", "app/theme.js?v=642eaada0d"];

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
