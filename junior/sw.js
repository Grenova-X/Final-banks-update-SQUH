/* Keeps the opening page on the device, so the app starts without internet. The bank itself is kept by index.html */
const C = 'shell', F = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { const r = e.request, u = new URL(r.url), S = self.registration.scope; if (r.method !== 'GET' || !u.href.startsWith(S)) return;
  const k = r.mode === 'navigate' ? './' : u.href.slice(S.length); if (!F.includes(k)) return;
  const net = () => fetch(new URL(k, S), { cache: 'no-cache' }).then(async a => { if (a.ok) await (await caches.open(C)).put(new URL(k, S), a.clone()); return a; });
  e.respondWith(caches.open(C).then(c => c.match(new URL(k, S))).then(h => { if (!h) return net(); e.waitUntil(net().catch(() => {})); return h; })); });
