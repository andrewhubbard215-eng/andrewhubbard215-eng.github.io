/* Ready status: live run timer. After 2 min STABLE call SH/SC + fingerprint. Vocational only. v10: clearer HOLD both dials FULL green ~0.8s until solid 0.0 proven before seat. */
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
      var cur = (st.textContent || "").toLowerCase();
      if (!cur || cur.indexOf("loop open") !== -1 || cur.indexOf("standing") !== -1 || cur.length < 40) {
        st.textContent = "LOOP OPEN — drag COMP · COND · TXV · EVAP from LEFT rail then Start. MUST HOLD BOTH dials FULL green bar (hold ~0.8s until solid green 0.0 on BOTH) proven ZERO before any seat. Do not seat early. Equalized standing ≠ charge — do not recover. Parts LEFT rail only.";
        st.style.color = "#1e3a8a";
        st.style.fontWeight = "bold";
        st.style.background = "#dbeafe";
        st.style.border = "1px solid #3b82f6";
        st.style.padding = "2px 6px";
      } else {
        st.style.color = "";
        st.style.fontWeight = "";
        st.style.background = "";
        st.style.border = "";
        st.style.padding = "";
      }
      return;
    }
    if (!startAt) startAt = Date.now();
    var el = Date.now() - startAt;
    var base = "Running " + fmt(el);
    if (el >= READY_MS) {
      st.textContent = base + " — STABLE READY — feel lines first (liquid warm, suction cool/sweating), then call SH/SC. Fingerprint: lowSH+highSC=over · highSH+highSC=restrict · highSH+lowSC=under. Do not recover on equalized. Never jump a safety — prove OPEN (0 V or OL) first. Parts LEFT.";
      st.style.color = "#064e3b";
      st.style.fontWeight = "bold";
      st.style.background = "#d1fae5";
      st.style.border = "2px solid #059669";
      st.style.padding = "4px 8px";
    } else {
      var left = Math.ceil((READY_MS - el) / 1000);
      st.textContent = base + " — waiting for STABLE (" + left + "s left). Hold steady. Do not call SH/SC yet. Prove ZERO first: HOLD full green bar on BOTH dials. Parts LEFT.";
      st.style.color = "#92400e";
      st.style.fontWeight = "bold";
      st.style.background = "#fef3c7";
      st.style.border = "1px solid #f59e0b";
      st.style.padding = "2px 6px";
    }
  }

  setInterval(tick, 1000);
  tick();
})();
