/* Shop floor copy — vocational status tips (v129). Phone-scannable NEXT STEP tighter: LOCK LOTO FIRST + THUMB STAYS DOWN + AMBIENT FIRST. Dirty filter = STOP. GLOVES ON WHOLE JOB. STANDING ≠ CHARGE — DO NOT RECOVER. Parts LEFT rail only. No combat. Equalized standing ≠ charge = DO NOT RECOVER. Never jump a safety. BOTH gauges full green 0.0 proven BEFORE any seat LEFT. No-cool: prove OPEN (0 V or OL) first. LOTO: Breaker OFF, lock on, tag on before tools. After full 2 min STABLE: liquid warm, suction cool/sweating. Both hot or both cold = STOP — do not add gas. Next ticket: re-prove ZERO. Pressure-switch prove: hose/trap/vent clear → 24V across → vacuum matches rating → switch LAST. Float: CLEAR PAN FIRST (empty, trap/vent/hose) then re-prove switch closes. Door sticker is law — never invent OEM codes. GLOVES STAY ON THE WHOLE JOB — never remove for prove, FEEL LINES, or meter. All controls ≥88px. */

(function () {
  "use strict";
  function setStatus(msg) {
    var st = document.getElementById("sb-status");
    if (st) st.textContent = msg;
  }
  function boot() {
    var root = document.getElementById("sandbox-root");
    if (!root) return;
    var st = document.getElementById("sb-status");
    if (st) {
      setStatus("NEXT: LOCK LOTO FIRST. METER 24V. HOLD ZERO both full green ~1s — THUMB STAYS DOWN. AMBIENT FIRST (outdoor + return) BEFORE charge. Dirty filter = STOP. Seat LEFT only (tap LEFT). Gloves never off. STANDING ≠ charge — do not recover.");
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  setInterval(boot, 800);
})();
