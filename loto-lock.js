/* LOTO lock enforcement — no tools/seat until locked. Vocational only. */
(function () {
  "use strict";
  window.ltLotoLocked = sessionStorage.getItem("ltLoto") === "1";
  function setLocked(on) {
    window.ltLotoLocked = !!on;
    sessionStorage.setItem("ltLoto", on ? "1" : "0");
    var btn = document.getElementById("lt-loto-btn");
    if (btn) {
      btn.textContent = on ? "LOTO LOCKED" : "LOCK LOTO";
      btn.style.background = on ? "#16a34a" : "#dc2626";
    }
    var st = document.getElementById("sb-status");
    if (st && on) st.textContent = "LOTO locked. Now prove ZERO, then seat LEFT.";
  }
  function addLotoBtn() {
    if (document.getElementById("lt-loto-btn")) return;
    var root = document.getElementById("sandbox-root") || document.body;
    var btn = document.createElement("button");
    btn.id = "lt-loto-btn";
    btn.type = "button";
    btn.textContent = window.ltLotoLocked ? "LOTO LOCKED" : "LOCK LOTO";
    btn.style.cssText = "position:fixed;top:80px;right:12px;z-index:9999;background:" + (window.ltLotoLocked ? "#16a34a" : "#dc2626") + ";color:#fff;border:none;padding:12px 16px;font-size:16px;font-weight:bold;border-radius:8px;min-width:56px;min-height:56px;box-shadow:0 2px 8px rgba(0,0,0,.4);";
    btn.onclick = function () { setLocked(true); };
    root.appendChild(btn);
    // RE-PROVE helper
    if (!document.getElementById("lt-reprove-btn")) {
      var rp = document.createElement("button");
      rp.id = "lt-reprove-btn";
      rp.type = "button";
      rp.textContent = "RE-PROVE ZERO";
      rp.style.cssText = "position:fixed;top:150px;right:12px;z-index:9999;background:#1e40af;color:#fff;border:none;padding:10px 12px;font-size:14px;font-weight:bold;border-radius:8px;min-width:56px;min-height:56px;box-shadow:0 2px 8px rgba(0,0,0,.4);";
      rp.onclick = function () {
        var st = document.getElementById("sb-status") || document.createElement("div");
        st.id = st.id || "sb-status";
        st.textContent = "RE-PROVE ZERO: HOLD both dials FULL green bar ~1s until BOTH solid green 0.0 before seat LEFT.";
        if (!st.parentNode) document.body.appendChild(st);
      };
      root.appendChild(rp);
    }
  }
  function guardSeats(ev) {
    if (window.ltLotoLocked) return;
    var t = ev.target;
    if (!t || !t.closest) return;
    var seat = t.closest(".sb-seat, [data-seat]");
    if (seat) {
      ev.preventDefault();
      ev.stopPropagation();
      var st = document.getElementById("sb-status") || document.createElement("div");
      st.id = st.id || "sb-status";
      st.textContent = "LOTO FIRST — lock power before tools or seat. Tap LOCK LOTO.";
      if (!st.parentNode) document.body.appendChild(st);
    }
  }
  function init() {
    addLotoBtn();
    document.addEventListener("click", guardSeats, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  setInterval(addLotoBtn, 2000); // re-add if SPA redraws
})();
