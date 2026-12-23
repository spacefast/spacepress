// Caches every GET, as a careless offline-first app does.
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open("all").then(async (cache) => {
    const hit = await cache.match(e.request);
    if (hit) return hit;
    const answer = await fetch(e.request);
    await cache.put(e.request, answer.clone());
    return answer;
  }));
});
