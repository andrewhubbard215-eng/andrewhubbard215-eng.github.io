/* HVAC Allstars — offline cache (v1614: tighter RE-PROVE — release early = start over. Both must hold solid green. Pressure-switch: hose/trap/vent → 24V → vacuum vs rating → switch LAST. Vocational only. Parts LEFT. No combat. */
const VER = "lt-allstars-v1615";
const CORE = [
"./",
"./index.html",
"./icon-192.png",
"./sku.js?v=17",
"./style.css?v=153",
"./svc-rail.css?v=1",
"./sandbox-layout.css?v=45",
"./sandbox-pc.css?v=12",
"./truck-pouch.css?v=8",
"./board-codes.css?v=4",
"./phone-floor.css?v=61",
"./phone-sandbox-fit.css?v=12",
"./phone-p0.css?v=17",
"./phone-rail.css?v=10",
"./saturday-phone.css?v=5",
"./theme-amber-bench.css?v=2",
"./exam-epa.css?v=2",
"./ready-stable.js?v=36",
"./no-cool-prove-sheet.js?v=5",
"./board-codes-drill.js?v=2",
  "./loto-lock.js?v=6",
  "./furnace-soo-prove.js?v=1",
"./service.js?v=1",
"./minisplit.js?v=1",
"./shop-floor-copy.js?v=94",
"./sandbox-seat-nudge.js?v=2",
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
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(function (hit) {
    return hit || fetch(e.request).then(function (res) {
      if (res.ok && e.request.method === "GET") {
        var copy = res.clone();
        caches.open(VER).then(function (c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function () { return caches.match("./index.html"); });
  }));
});
