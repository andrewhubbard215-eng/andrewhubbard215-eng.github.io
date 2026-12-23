/* HVAC Allstars — offline cache (v1810: guided manifold instructor strip persists. clear pan FIRST on float (empty, trap/vent/hose) — never jump. Phone diamond 58vh full visible. Parts LEFT. Re-prove ZERO every ticket. Gloves on. Equalized ≠ charge — DO NOT RECOVER. No-cool buttons ≥88px. Vocational only. No combat. Door sticker is law. Feel lines first. HVAC Jesus in work clothes. */
const VER = "lt-allstars-v1810";
const CORE = [
"./",
"./index.html",
"./icon-192.png",
"./sku.js?v=17",
"./style.css?v=160",
"./svc-feedback-form.css?v=1",
"./svc-rail.css?v=1",
"./sandbox-layout.css?v=47",
"./sandbox-pc.css?v=12",
"./truck-pouch.css?v=8",
"./board-codes.css?v=4",
"./phone-floor.css?v=64",
"./phone-sandbox-fit.css?v=27",
"./phone-p0.css?v=20",
"./phone-rail.css?v=10",
"./saturday-phone.css?v=5",
"./theme-amber-bench.css?v=2",
"./exam-epa.css?v=2",
"./ready-stable.js?v=44",
"./no-cool-prove-sheet.js?v=14",
"./board-codes-drill.js?v=4",
"./loto-lock.js?v=12",
"./furnace-soo-prove.js?v=2",
"./pressure-switch-prove.js?v=8",
"./inducer-prove.js?v=2",
"./service.js?v=1",
"./route-ticket-gauges.js",
"./minisplit.js?v=10",
"./shop-floor-copy.js?v=102",
"./sandbox-seat-nudge.js?v=2",
"./land-lugs-route.js",
"./electrical-phone.js",
"./analog-gauges.js?v=19",
"./hold-zero-feedback.js?v=22",
"./clock-form.js?v=4",
"./clock-fix.js",
"./clock-in-floor.js?v=58",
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
