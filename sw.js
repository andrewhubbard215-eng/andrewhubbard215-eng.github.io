/* HVAC Allstars — offline cache (v1835: phone glove targets ≥88px on DX sandbox. Shop floor stable confirmed. Larger glove-readable hold progress on zero dials. Early release resets BOTH — full re-prove locked. Fault buttons min 88px x 88px enforced for gloves on all viewports. HUB shop floor reminds clear pan first on float. Manifold School guided strip via ltOpenMode. No-cool prove steps lock — correct path only advances. Full re-prove. Phone diamond full visible. Clock In lands shop floor. School SKU. Meter before hose lock. Parts LEFT. Re-prove ZERO. Gloves on. Equalized ≠ charge — DO NOT RECOVER. Clear pan FIRST on float. Vocational only. No combat. */
const VER = "lt-allstars-v1835";
const CORE = [
"./",
"./index.html",
"./icon-192.png",
"./sku.js?v=17",
"./style.css?v=160",
"./svc-feedback-form.css?v=1",
"./svc-rail.css?v=1",
"./sandbox-layout.css?v=48",
"./sandbox-pc.css?v=12",
"./truck-pouch.css?v=8",
"./board-codes.css?v=4",
"./phone-floor.css?v=65",
"./phone-sandbox-fit.css?v=29",
"./phone-p0.css?v=20",
"./phone-rail.css?v=10",
"./saturday-phone.css?v=5",
"./theme-amber-bench.css?v=2",
"./exam-epa.css?v=2",
"./ready-stable.js?v=44",
"./no-cool-prove-sheet.js?v=16",
"./board-codes-drill.js?v=4",
"./loto-lock.js?v=12",
"./furnace-soo-prove.js?v=2",
"./pressure-switch-prove.js?v=8",
"./inducer-prove.js?v=2",
"./service.js?v=1",
"./route-ticket-gauges.js",
"./minisplit.js?v=10",
"./shop-floor-copy.js?v=103",
"./sandbox-seat-nudge.js?v=2",
"./land-lugs-route.js",
"./electrical-phone.js",
"./analog-gauges.js?v=19",
"./hold-zero-feedback.js?v=25",
"./clock-form.js?v=4",
"./clock-fix.js",
"./clock-in-floor.js?v=58",
"./safety-jump-why.js?v=2",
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
