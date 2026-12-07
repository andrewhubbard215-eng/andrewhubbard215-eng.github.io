/* HVAC Allstars — offline cache (v1542: FEEL LINES banner adds both-hot/cold=STOP + no-add-gas on equalized. Vocational only. Parts LEFT. No combat. — both hot/cold = STOP, equalized no add gas. Vocational only. Parts LEFT. No combat. */
const VER = "lt-allstars-v1542";
const CORE = [
"./",
"./index.html",
"./icon-192.png",
"./sku.js?v=17",
"./style.css?v=151",
"./svc-rail.css?v=1",
"./sandbox-layout.css?v=44",
"./sandbox-pc.css?v=12",
"./truck-pouch.css?v=8",
"./board-codes.css?v=4",
"./phone-floor.css?v=58",
"./phone-sandbox-fit.css?v=11",
"./phone-p0.css?v=16",
"./phone-rail.css?v=10",
"./saturday-phone.css?v=5",
"./theme-amber-bench.css?v=2",
"./exam-epa.css?v=2",
"./ready-stable.js?v=22",
"./service.js?v=1",
"./minisplit.js?v=1",
"./shop-floor-copy.js?v=88",
"./sandbox-seat-nudge.js?v=1",
"./land-lugs-route.js",
"./electrical-phone.js",
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VER).then(function (c) { return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () { return null; }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VER; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request); }));
});
