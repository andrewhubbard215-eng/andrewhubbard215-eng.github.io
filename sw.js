/* HVAC Allstars — offline cache (v1730: clear SH/SC formula on glass + 64px HOLD for gloved hands. Vocational only. Vocational only. Parts LEFT. No combat. Door sticker is law. Gloves on. Feel lines first. Equalized ≠ charge. HVAC Jesus in work clothes. */
const VER = "lt-allstars-v1730";
const CORE = [
"./",
"./index.html",
"./icon-192.png",
"./sku.js?v=17",
"./style.css?v=158",
"./svc-feedback-form.css?v=1",
"./svc-rail.css?v=1",
"./sandbox-layout.css?v=46",
"./sandbox-pc.css?v=12",
"./truck-pouch.css?v=8",
"./board-codes.css?v=4",
"./phone-floor.css?v=61",
"./phone-sandbox-fit.css?v=19",
"./phone-p0.css?v=18",
"./phone-rail.css?v=10",
"./saturday-phone.css?v=5",
"./theme-amber-bench.css?v=2",
"./exam-epa.css?v=2",
"./ready-stable.js?v=43",
"./no-cool-prove-sheet.js?v=9",
"./board-codes-drill.js?v=4",
  "./loto-lock.js?v=12",
  "./furnace-soo-prove.js?v=1",
  "./pressure-switch-prove.js?v=4",
  "./inducer-prove.js?v=2",
"./service.js?v=1",
"./minisplit.js?v=10",
"./shop-floor-copy.js?v=101",
"./sandbox-seat-nudge.js?v=2",
"./land-lugs-route.js",
"./electrical-phone.js",
"./analog-gauges.js?v=19",
"./hold-zero-feedback.js?v=15",
"./clock-form.js?v=4",
"./clock-fix.js",
"./clock-in-floor.js?v=56",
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
