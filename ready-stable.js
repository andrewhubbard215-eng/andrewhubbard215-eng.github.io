/* Ready status: live run timer. After 2 min STABLE call SH/SC + fingerprint. Vocational only. v4 tighter ready status + line feel first. */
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
      st.style.border = "";
      return;
    }
    if (!startAt) startAt = Date.now();
    var el = Date.now() - startAt;
    var base = "Running " + fmt(el);
    if (el >= READY_MS) {
      st.textContent = base + " — STABLE READY — feel lines first (liquid warm, suction cool/sweating), then call SH/SC. Fingerprint: lowSH+highSC=over · highSH+highSC=restrict · highSH+lowSC=under. Do not recover on equalized. Parts LEFT.";
      st.style.color = "#064e3b";
      st.style.fontWeight = "bold";
      st.style.background = "#d1fae5";
      st.style.border = "2px solid #059669";
    } else {
      st.textContent = base + " — wait 2:00 STABLE then SH/SC only. Parts LEFT.";
      st.style.color = "";
      st.style.fontWeight = "";
      st.style.background = "";
      st.style.border = "";
    }
  }

  setInterval(tick, 1000);
  document.addEventListener("click", function () { setTimeout(tick, 100); }, true);
})();
