/* LOTO lock enforcement — no tools/seat until locked. Vocational only. */
(function () {
  "use strict";
  window.ltLotoLocked = false;
  function addLotoBtn() {
    if (document.getElementById("lt-loto-btn")) return;
    var root = document.getElementById("sandbox-root") || document.body;
    var btn = document.createElement("button");
    btn.id = "lt-loto-btn";
    btn.type = "button";
    btn.textContent = "LOCK LOTO";
    btn.style.cssText = "position:fixed;top:80px;right:12px;z-index:9999;background:#dc2626;color:#fff;border:none;padding:12px 16px;font-size:16px;font-weight:bold;border-radius:8px;min-width:56px;min-height:56px;box-shadow:0 2px 8px rgba(0,0,0,.4);";
    btn.onclick = function () {
      window.ltLotoLocked = true;
      btn.textContent = "LOTO LOCKED";
      btn.style.background = "#16a34a";
      var st = document.getElementById("sb-status");
      if (st) st.textContent = "LOTO locked. Now prove ZERO, then seat LEFT.";
    };
    root.appendChild(btn);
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
