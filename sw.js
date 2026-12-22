// Keeps the whole game on the phone so it opens without internet.
// Other sites can share this web address, so only touch caches with our prefix.
const PREFIX = 'redpanda-', CACHE = PREFIX + '4b487442b2';
const FILES = ["./", "manifest.webmanifest", "font.woff2", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const wanted = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(c => c.match(wanted, {ignoreSearch: true})).then(hit => hit || fetch(e.request)));
});
