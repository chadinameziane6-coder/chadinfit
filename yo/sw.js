/* 6 dic 2026: la app de usuarios se ha ido a /usuario. Este service worker sustituye al de /yo: ya no guarda nada,
   borra la página de /yo que tenía guardada y se quita solo, para que /yo lleve siempre a /usuario. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (L) {
    return Promise.all(L.map(function (k) { return caches.open(k).then(function (c) { return c.keys().then(function (R) { return Promise.all(R.filter(function (r) { return /\/yo\/(\?|$)/.test(r.url) || new URL(r.url).pathname === '/yo/'; }).map(function (r) { return c.delete(r); })); }); }); }));
  }).then(function () { return self.registration.unregister(); }).then(function () { return self.clients.matchAll(); }).then(function (C) { C.forEach(function (c) { try { c.navigate(c.url); } catch (er) { } }); }));
});
