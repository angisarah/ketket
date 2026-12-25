// Keeps the app on the device so it opens without a connection.
const CACHE = 'fetena-d7a3271ad8';
const FILES = ["./", "app/app.js?v=d7a3271ad8", "app/bank.json?v=d7a3271ad8", "app/fonts/ethiopic.woff2", "app/fonts/overpass.woff2", "app/icon-192.png?v=d7a3271ad8", "app/icon-512.png?v=d7a3271ad8", "app/logo.svg?v=d7a3271ad8", "app/manifest.webmanifest?v=d7a3271ad8", "app/mark.svg?v=d7a3271ad8", "app/signs/14.webp?v=d7a3271ad8", "app/signs/380.webp?v=d7a3271ad8", "app/signs/382.webp?v=d7a3271ad8", "app/signs/390.webp?v=d7a3271ad8", "app/signs/401.webp?v=d7a3271ad8", "app/signs/402.webp?v=d7a3271ad8", "app/signs/404.webp?v=d7a3271ad8", "app/signs/405.webp?v=d7a3271ad8", "app/signs/411.webp?v=d7a3271ad8", "app/signs/418.webp?v=d7a3271ad8", "app/signs/423.webp?v=d7a3271ad8", "app/signs/424.webp?v=d7a3271ad8", "app/signs/425.webp?v=d7a3271ad8", "app/signs/472.webp?v=d7a3271ad8", "app/signs/477.webp?v=d7a3271ad8", "app/signs/478.webp?v=d7a3271ad8", "app/signs/481.webp?v=d7a3271ad8", "app/signs/496.webp?v=d7a3271ad8", "app/signs/505.webp?v=d7a3271ad8", "app/signs/676.webp?v=d7a3271ad8", "app/signs/678.webp?v=d7a3271ad8", "app/signs/684.webp?v=d7a3271ad8", "app/signs/685.webp?v=d7a3271ad8", "app/style.css?v=d7a3271ad8", "app/theme.js?v=d7a3271ad8"];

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
