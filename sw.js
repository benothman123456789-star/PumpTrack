/* Lets PumpTrack open without a connection.
   Online: loads the newest index.html and keeps a copy. Offline or slow: uses the copy. */
const CACHE = 'pumptrack-v1';
const PAGE = './';
const WAIT = 3000;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.add(new Request(PAGE, { cache: 'reload' }))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('pumptrack-v') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const path = new URL(e.request.url).pathname, home = new URL(PAGE, self.location).pathname;
  if (e.request.mode !== 'navigate' || (path !== home && path !== home + 'index.html')) return;
  const fresh = fetch(e.request.url, { cache: 'no-cache' }).then(async res => {
    if (!res.ok) throw new Error('HTTP ' + res.status);
    await (await caches.open(CACHE)).put(PAGE, res.clone());
    return res;
  });
  const saved = () => caches.open(CACHE).then(c => c.match(PAGE));
  const slow = new Promise(ok => setTimeout(ok, WAIT)).then(saved);
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(
    Promise.race([fresh, slow.then(copy => copy || fresh)])
      .catch(async () => (await saved()) || Response.error())
  );
});
