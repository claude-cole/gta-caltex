// facut de unelte/construieste.mjs, nu se scrie de mana
const V = 'caltex-9b73946771', F = ["./","index.html","app.js","cal.js","muzica.js","muzica-club.js","aplicatie.webmanifest","pictograma-192.png","pictograma-512.png","sunete/faah.mp3","sunete/hus-scurt.mp3","sunete/hus.mp3","sunete/spate.mp3"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(F.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('caltex-') && n !== V).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => { if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return; e.respondWith(caches.open(V).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request))); });
