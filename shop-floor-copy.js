/* Shop floor copy — vocational status tips (v132). Phone-scannable NEXT STEP: GLOVES ON WHOLE JOB. TAP RED LOCK LOTO FIRST. Then METER 24V. HOLD ZERO full green — THUMB STAYS DOWN. Seat LEFT only. STANDING ≠ CHARGE — DO NOT RECOVER. Parts LEFT rail only. No combat. Equalized standing ≠ charge = DO NOT RECOVER. Never jump a safety. BOTH gauges full green 0.0 proven BEFORE any seat LEFT. No-cool: prove OPEN (0 V or OL) first. LOTO: Breaker OFF, lock on, tag on before tools. After full 2 min STABLE: liquid warm, suction cool/sweating. Both hot or both cold = STOP — do not add gas. Next ticket: re-prove ZERO. Pressure-switch prove: hose/trap/vent clear → 24V across → vacuum matches rating → switch LAST. Float: CLEAR PAN FIRST (empty, trap/vent/hose) then re-prove switch closes. Door sticker is law — never invent OEM codes. GLOVES STAY ON THE WHOLE JOB — never remove for prove, FEEL LINES, or meter. All controls ≥88px. AMBIENT FIRST locked stronger. */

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
      setStatus("AMBIENT FIRST — outdoor temp + indoor return BEFORE charge. GLOVES ON WHOLE JOB. NEXT: TAP RED LOCK LOTO FIRST. Then METER 24V. HOLD ZERO full green — THUMB STAYS DOWN. Seat LEFT only. STANDING ≠ CHARGE — DO NOT RECOVER. Dirty filter = STOP.");
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  setInterval(boot, 800);
})();
