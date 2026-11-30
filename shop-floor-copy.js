/* Shop floor copy — vocational status tips (v76). Parts LEFT. No combat. Equalized standing ≠ charge = DO NOT RECOVER. Never jump a safety. BOTH gauges full green 0.0 proven BEFORE any seat LEFT. No-cool: prove OPEN (0 V or OL) first. LOTO: Breaker OFF, lock on, tag on before tools. After stable: liquid warm, suction cool/sweating. */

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
      setStatus("FIRST YEAR LOCK: LOTO (locks power — no tools until locked. Breaker OFF, lock on, tag on) + meter 24V R-C/Y BEFORE any hose. Hoses COMPLETELY OFF ports. HOLD each dial solid FULL green bar ~0.8s until BOTH show 0.0. Full green bar = proven. Seat LEFT only after BOTH proven. Then seat COMP · COND · TXV · EVAP LEFT only. Parts LEFT. Prove ZERO every hook-up. EQUALIZED / STANDING = DO NOT RECOVER (standing ≠ charge). Seat all 4 LEFT, then tap Start compressor. Wait full 2 min until STABLE (do not read SH/SC until pressures hold steady), THEN read SH/SC fingerprint only after stable run. Fingerprint: lowSH+highSC=over · highSH+highSC=restrict · highSH+lowSC=under/leak. TXV charge by SC 8–14. Piston charge by chart SH (~18 on 75° day — do not chase TXV 10). After stable: liquid line warm to touch, suction cool and sweating — both hot or both cold = stop and re-check. Never jump a safety. Meter each step. No-cool sheet: prove OPEN (0 V or OL) on meter before touch or replace. 24 V across = open. No skip.");
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  setInterval(boot, 800);
})();
