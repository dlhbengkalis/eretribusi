/* Service worker Wajib Retribusi: jaringan dulu, cadangan dari cache bila tanpa sinyal. Panggilan ke server tidak disimpan. */
var VER = 'wajib-v3';
var CEGAH = ['./', './index.html', './bingkai.js', './masuk.css', './manifest.json', '../logo.svg', '../icon-192.png', '../fonts/Inter-var.woff', '../fonts/Urbanist-var.woff'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VER).then(function (c) { return c.addAll(CEGAH); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('wajib-') === 0 && k !== VER; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET') return;
  var u = new URL(r.url); if (u.origin !== self.location.origin) return;
  e.respondWith(fetch(r).then(function (res) { if (res && res.ok) { var s = res.clone(); caches.open(VER).then(function (c) { c.put(r, s); }); } return res; })
    .catch(function () { return caches.match(r).then(function (m) { return m || (r.mode === 'navigate' ? caches.match('./index.html') : Response.error()); }); }));
});
