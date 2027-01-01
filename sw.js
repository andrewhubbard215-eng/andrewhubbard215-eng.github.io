/* HVAC Allstars — offline cache (v1948: shop-floor status leads with GLOVES ON WHOLE JOB + STANDING ≠ CHARGE + AMBIENT FIRST (read outdoor temp + indoor return BEFORE charge call, dirty filter = low airflow STOP) for phone first-years. Thumb stays down on green bar. Vocational. No combat. */
const VER = "lt-allstars-v1948";
const CORE = [
"./",
"./index.html",
"./style.css?v=171",
"./sandbox-layout.css?v=48",
"./sandbox-pc.css?v=12",
"./phone-floor.css?v=67",
"./phone-sandbox-fit.css?v=35",
"./phone-p0.css?v=21",
"./phone-rail.css?v=10",
"./saturday-phone.css?v=5",
"./theme-amber-bench.css?v=2",
"./exam-epa.css?v=2",
"./sku.js?v=17",
"./sandbox.js",
"./analog-gauges.js?v=26",
"./hold-zero-feedback.js?v=31",
"./service.js",
"./route-ticket-gauges.js",
"./clock-in-floor.js?v=60",
"./route-floor.js",
"./land-lugs-route.js",
"./electrical-phone.js",
"./minisplit.js?v=10",
"./shop-floor-copy.js?v=125",
"./sandbox-seat-nudge.js?v=2",
"./ready-stable.js?v=44",
"./no-cool-prove-sheet.js?v=18",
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
