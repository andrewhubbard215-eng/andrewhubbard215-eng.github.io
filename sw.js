/* HVAC Allstars — offline cache (v1497: HOLD ZERO glove-friendly (no pointerleave cancel, amber pulse). load shop-floor-copy.js first-year lock tip into sandbox status. Vocational only. Parts LEFT rail only. No combat. */
const VER = "lt-allstars-v1497";
const CORE = [
"./",
"./index.html",
"./icon-192.png",
"./sku.js?v=17",
"./style.css?v=148",
"./svc-rail.css?v=1",
"./sandbox-layout.css?v=44",
"./sandbox-pc.css?v=12",
"./truck-pouch.css?v=8",
"./board-codes.css?v=4",
"./phone-floor.css?v=58",
"./phone-sandbox-fit.css?v=8",
"./phone-p0.css?v=16",
"./phone-rail.css?v=10",
"./saturday-phone.css?v=5",
"./theme-amber-bench.css?v=2",
"./exam-epa.css?v=2",
"./service.js?v=1",
"./minisplit.js?v=1",
"./shop-floor-copy.js?v=81",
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
  var req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(caches.match(req).then(function (hit) {
    return hit || fetch(req).then(function (res) {
      if (!res || res.status !== 200 || res.type !== "basic") return res;
      var copy = res.clone();
      caches.open(VER).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () { return caches.match("./index.html"); });
  }));
});
