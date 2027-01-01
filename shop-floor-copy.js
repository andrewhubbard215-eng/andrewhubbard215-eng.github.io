/* Shop floor copy — vocational status tips (v126). Phone-scannable NEXT STEP leads with GLOVES ON WHOLE JOB + STANDING ≠ CHARGE — DO NOT RECOVER. AMBIENT FIRST — read outdoor temp + indoor return BEFORE any charge call. Dirty filter = low airflow STOP.  TAP RED LOCK LOTO first. Parts LEFT rail only — DRAG FROM LEFT. No combat. Equalized standing ≠ charge = DO NOT RECOVER. Never jump a safety. BOTH gauges full green 0.0 proven BEFORE any seat LEFT. No-cool: prove OPEN (0 V or OL) first. LOTO: Breaker OFF, lock on, tag on before tools. After full 2 min STABLE: liquid warm, suction cool/sweating. Both hot or both cold = STOP — do not add gas. Next ticket: re-prove ZERO. Pressure-switch prove: hose/trap/vent clear → 24V across → vacuum matches rating → switch LAST. Float: CLEAR PAN FIRST (empty, trap/vent/hose) then re-prove switch closes. Door sticker is law — never invent OEM codes. GLOVES STAY ON THE WHOLE JOB — never remove for prove, FEEL LINES, or meter. All controls ≥88px. */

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
      setStatus("GLOVES ON WHOLE JOB. STANDING ≠ CHARGE — DO NOT RECOVER until compressor runs + FEEL LINES (liq warm / suc cool). AMBIENT FIRST — read outdoor temp + indoor return BEFORE any charge call. Dirty filter = low airflow STOP.  NEXT: TAP RED LOCK LOTO FIRST. Then METER 24V. HOLD ZERO full green. Seat LEFT only. CLEAR PAN FIRST. RE-PROVE ZERO. No combat.");
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  setInterval(boot, 800);
})();
