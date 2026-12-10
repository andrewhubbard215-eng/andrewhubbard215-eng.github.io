/* Shop floor copy — vocational status tips (v92). Parts LEFT rail only. No combat. Equalized standing ≠ charge = DO NOT RECOVER. Never jump a safety. BOTH gauges full green 0.0 proven BEFORE any seat LEFT. No-cool: prove OPEN (0 V or OL) first. LOTO: Breaker OFF, lock on, tag on before tools. After full 2 min STABLE: liquid warm, suction cool/sweating. Both hot or both cold = STOP — do not add gas. Next ticket: re-prove ZERO. Pressure-switch prove: hose/trap/vent clear → 24V across → vacuum matches rating → switch LAST. Door sticker is law — never invent OEM codes. */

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
    if (st && /Standing pressures\s+-\s+Tech\s+-\s+seat the four LEFT/i.test(st.textContent || "")) {
      setStatus("RE-PROVE ZERO every new fault — both dials full green 0.0 before seat LEFT. FIRST YEAR LOCK — do not skip: 1) LOTO (Breaker OFF, lock on, tag on — no tools until locked) 2) Meter outdoor 24V R-C / Y BEFORE any hose 3) Hoses COMPLETELY OFF ports 4) HOLD each dial solid FULL green bar ~1s until BOTH read 0.0 (full green = proven ZERO) 5) Seat LEFT only after BOTH proven (COMP · COND · TXV · EVAP). Parts LEFT rail only — drag from left, never right. EQUALIZED/STANDING ≠ charge — DO NOT RECOVER. Seat 4 LEFT, Start, wait full 2 min until STABLE (pressures hold — no SH/SC yet), then FEEL LINES FIRST (liq warm / suc cool/sweating) then numbers. Both hot or both cold = STOP — do not add gas. NEXT TICKET different fault — RE-PROVE ZERO every time (both dials full green 0.0 before seat). lowSH+highSC=over · highSH+highSC=restrict · highSH+lowSC=under/leak. TXV by SC 8–14. Piston by chart SH. After full 2 min STABLE only: FEEL LINES FIRST — liquid warm, suction cool/sweating. Both hot or both cold = STOP. Then numbers. Equalized = do not add gas. Never jump a safety. No-cool: prove OPEN (0 V or OL) before touch. Pressure-switch prove: hose/trap/vent clear → 24V across switch → vacuum matches rating → switch closes LAST. Door sticker is law for board codes. Replace that part only — do not shotgun. No skip.");
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  setInterval(boot, 800);
})();
