/* Ready status: live run timer. After 2 min STABLE call SH/SC. Vocational only. */
(function () {
  if (window.__ltReadyStable) return;
  window.__ltReadyStable = 1;
  var startAt = 0;
  var READY_MS = 120000;

  function isRunning() {
    var b = document.getElementById("sb-run");
    return b && /stop compressor/i.test(b.textContent || "");
  }

  function fmt(ms) {
    var s = Math.floor(ms / 1000);
    var m = Math.floor(s / 60);
    s = s % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function tick() {
    var st = document.getElementById("sb-status");
    if (!st || !document.getElementById("sandbox-root")) return;
    if (!isRunning()) {
      startAt = 0;
      st.style.color = "";
      st.style.fontWeight = "";
      st.style.background = "";
      return;
    }
    if (!startAt) startAt = Date.now();
    var el = Date.now() - startAt;
    var base = "Running " + fmt(el);
    if (el >= READY_MS) {
      st.textContent = base + " — STABLE READY. Call SH/SC fingerprint now. Parts LEFT. Equalized ≠ charge.";
      st.style.color = "#0a0";
      st.style.fontWeight = "bold";
      st.style.background = "#e8ffe8";
    } else {
      st.textContent = base + " — wait 2:00 STABLE then SH/SC only. Parts LEFT.";
      st.style.color = "";
      st.style.fontWeight = "";
      st.style.background = "";
    }
  }

  setInterval(tick, 1000);
  document.addEventListener("click", function () { setTimeout(tick, 100); }, true);
})();
