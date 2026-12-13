/* CompareCast moved to /MYForecast/. This replaces the old service worker on
   phones that still have it: it removes only the old /CompareCast/ files from
   the caches (other apps on this address keep theirs), unregisters itself and
   sends open windows to the new address. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  try {
    for (const name of await caches.keys()) {
      const c = await caches.open(name);
      for (const req of await c.keys()) {
        if (new URL(req.url).pathname.startsWith('/CompareCast/')) await c.delete(req);
      }
    }
  } catch (err) {}
  await self.registration.unregister();
  const wins = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
  for (const w of wins) {
    const u = new URL(w.url);
    const q = u.search ? u.search + '&' : '?';
    try { w.navigate('/MYForecast/' + q + 'from=comparecast' + u.hash); } catch (err) {}
  }
})()));
