/* Ready status: live run timer. After 2 min STABLE call SH/SC + fingerprint. Vocational only. v17: even higher-contrast PROVE ZERO + STABLE countdown for glove shop floor — 22px bold, 4px amber border. */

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
        st.textContent = "LOOP OPEN — PROVE ZERO: HOLD EACH dial FULL green bar ~1s until BOTH solid green 0.0 (do not seat early). Then Seat 4 LEFT + Start. Equalized ≠ charge — DO NOT RECOVER. Parts LEFT rail only.";
        st.style.color = "#ffffff";
        st.style.fontWeight = "bold";
        st.style.background = "#1e3a8a";
        st.style.border = "4px solid #fbbf24";
        st.style.padding = "12px 14px";
        st.style.fontSize = "22px";
        st.style.lineHeight = "1.25";
        st.style.textShadow = "0 1px 2px #000";
      } else {
        st.style.color = "";
        st.style.fontWeight = "";
        st.style.background = "";
        st.style.border = "";
        st.style.padding = "";
        st.style.fontSize = "";
        st.style.textShadow = "";
      }
      return;
    }
    if (!startAt) startAt = Date.now();
    var el = Date.now() - startAt;
    var base = "Run " + fmt(el);
    if (el >= READY_MS) {
      st.textContent = base + " STABLE — FEEL LINES FIRST (liq warm / suc cool/sweating) then SH/SC. lowSH+highSC=over · highSH+highSC=restrict · highSH+lowSC=under. No recover equalized. Prove OPEN. Parts LEFT.";
      st.style.color = "#064e3b";
      st.style.fontWeight = "bold";
      st.style.background = "#d1fae5";
      st.style.border = "4px solid #059669";
      st.style.padding = "10px 12px";
      st.style.fontSize = "18px";
      st.style.textShadow = "none";
    } else {
      var left = Math.ceil((READY_MS - el) / 1000);
      st.textContent = base + " — STABLE in " + left + "s. No SH/SC yet. Hold. Equalized ≠ charge — DO NOT RECOVER. FEEL LINES FIRST after STABLE. Parts LEFT.";
      st.style.color = "#ffffff";
      st.style.fontWeight = "bold";
      st.style.background = "#b45309";
      st.style.border = "4px solid #fbbf24";
      st.style.padding = "12px 14px";
      st.style.fontSize = "22px";
      st.style.lineHeight = "1.25";
      st.style.textShadow = "0 1px 2px #000";
    }
  }

  setInterval(tick, 1000);
  tick();
})();
