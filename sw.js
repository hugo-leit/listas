// Guarda as telas no aparelho para o app abrir sem internet. Busca sempre a versão nova primeiro.
const CACHE = "listas-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || !(url.origin === location.origin || url.host === "www.gstatic.com")) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy))); }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
