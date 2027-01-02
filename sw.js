/* HVAC Allstars — offline cache (v1969: tighter LPC prove in no-cool sheet (meter across ~24 V open = symptom, prove cause airflow/ice/blower/charge before switch, ice/filter first). Vocational precision. Parts LEFT. No combat. */
const VER = "lt-allstars-v1969";
const CORE = [
  "./",
  "./index.html",
  "./app.html",
  "./sandbox.html",
  "./sandbox.js",
  "./sandbox.p0.js",
  "./sandbox-seats.js",
  "./sandbox-seats.p0.js",
  "./sandbox-seats.p1.js",
  "./sandbox-seats.p2.js",
  "./sandbox-manifold.js",
  "./sandbox-layout.css",
  "./sandbox-manifold.css",
  "./sandbox-play.css",
  "./sandbox-pc.css",
  "./sandbox-faults-wrap.css",
  "./sandbox-p0-scroll.css",
  "./phone-sandbox-fit.css",
  "./phone-gauges-233.css",
  "./phone-gauges-clip-233.css",
  "./exam-epa.js",
  "./exam-epa.css",
  "./exam-epa-boot.js",
  "./exam-whywrong.js",
  "./exam-untimed.js",
  "./exam-cutout.js",
  "./epa-exam-bank.js",
  "./epa-exam-bank-boot.js",
  "./service.js",
  "./service-meter.js",
  "./minisplit.js",
  "./minisplit-phone.js",
  "./minisplit-chip-preview.js",
  "./electrical-sheet.js",
  "./electrical-fat.js",
  "./no-cool-prove-sheet.js",
  "./sw.js"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VER).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VER; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        if (!res || res.status !== 200 || res.type !== "basic") return res;
        var copy = res.clone();
        caches.open(VER).then(function (c) { c.put(e.request, copy); });
        return res;
      }).catch(function () { return caches.match("./index.html"); });
    })
  );
});
