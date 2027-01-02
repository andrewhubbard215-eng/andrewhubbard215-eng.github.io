/* HVAC Allstars — offline cache (v1967: status leads with GLOVES ON WHOLE JOB + STANDING ≠ CHARGE — DO NOT RECOVER for first-year phone scan. No-cool sheet LPC prove added. Vocational. Parts LEFT. No combat. */
const VER = "lt-allstars-v1967";
const CORE = [
"./",
"./index.html",
"./style.css?v=171",
"./sandbox-layout.css?v=49",
"./sandbox-pc.css?v=12",
"./phone-floor.css?v=67",
"./phone-sandbox-fit.css?v=36",
"./phone-p0.css?v=21",
"./phone-rail.css?v=12",
"./saturday-phone.css?v=5",
"./theme-amber-bench.css?v=2",
"./exam-epa.css?v=2",
"./sku.js?v=17",
"./sandbox.js",
"./analog-gauges.js?v=26",
"./hold-zero-feedback.js?v=32",
"./service.js",
"./route-ticket-gauges.js",
"./clock-in-floor.js?v=61",
"./route-floor.js",
"./land-lugs-route.js",
"./electrical-phone.js",
"./minisplit.js?v=10",
"./shop-floor-copy.js?v=131",
"./sandbox-seat-nudge.js?v=3",
"./ready-stable.js?v=46",
"./no-cool-prove-sheet.js?v=20",
"./board-codes-drill.js?v=5",
"./loto-lock.js?v=16",
"./furnace-soo-prove.js?v=3",
"./pressure-switch-prove.js?v=9",
"./inducer-prove.js?v=3",
"./lugs-color-drill.js?v=1",
"./clock-form.js?v=4",
"./clock-fix.js?v=8",
"./safety-jump-why.js?v=2",
"./sandbox-seats.js",
"./sandbox-fp.js",
"./sandbox-eq.js?v=2",
"./clock-in-form.js",
"./voltmeter-school.js",
"./epa608.js?v=2",
"./film.js?v=7",
"./shop-labs-data.js?v=4",
"./shop-labs-floor.js?v=5",
"./quiz-arena.js?v=4",
"./epa-exam-bank.js?v=7",
"./exam-epa.js?v=2",
"./shop-floor-return.js?v=1",
"./sw.js"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VER).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VER; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request); }));
});
