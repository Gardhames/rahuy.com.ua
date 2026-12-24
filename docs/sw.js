// Рахуй offline support. Mobile internet often drops during power outages, so the outage calculators must open
// without it. Pages: network first (fresh when online); with no answer in 3.5 s or no network, the saved copy.
// Files with ?v= in the address (styles, scripts) and fonts/icons: cache first, they never change under one address.
// build.mjs fills in the cache version and the list of files to save on install.
const CACHE = "rahuy-9c1fe9f60a";
const PRECACHE = ["/","/vytrata-palyva-heneratora/","/potuzhnist-invertora/","/akumulyator-invertor/","/router-vid-poverbanka/","/ru/","/ru/vytrata-palyva-heneratora/","/ru/potuzhnist-invertora/","/ru/akumulyator-invertor/","/ru/router-vid-poverbanka/","/offline.html","/style.css?v=09f50288","/calc.js?v=af06ccc6","/site.js?v=01d56e9e","/favicon.svg","/golos-text.woff2","/unbounded.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("rahuy-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // analytics and other sites: the browser handles them

  if (req.mode === "navigate") {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const key = url.pathname; // one copy per page, whatever ?utm_… it was opened with
      const net = fetch(req).then((res) => {
        if (res.ok && res.type === "basic") cache.put(key, res.clone());
        return res;
      });
      const saved = await cache.match(key);
      if (!saved) return net.catch(async () => (await cache.match("/offline.html")) || Response.error());
      return Promise.race([net.catch(() => saved), new Promise((r) => setTimeout(() => r(saved), 3500))]);
    })());
    return;
  }

  if (url.search.includes("v=") || /\.(woff2|svg|png|webmanifest)$/.test(url.pathname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })));
  }
});
