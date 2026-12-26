/* Shop floor copy — vocational status tips (v105). Parts LEFT rail only. No combat. Equalized standing ≠ charge = DO NOT RECOVER. Never jump a safety. BOTH gauges full green 0.0 proven BEFORE any seat LEFT. No-cool: prove OPEN (0 V or OL) first. LOTO: Breaker OFF, lock on, tag on before tools. After full 2 min STABLE: liquid warm, suction cool/sweating. Both hot or both cold = STOP — do not add gas. Next ticket: re-prove ZERO. Pressure-switch prove: hose/trap/vent clear → 24V across → vacuum matches rating → switch LAST. Float: CLEAR PAN FIRST (empty, trap/vent/hose) then re-prove switch closes. Door sticker is law — never invent OEM codes. GLOVES STAY ON — never remove for prove or FEEL. All prove buttons ≥88px. Guided manifold doThis: hang gauges → seat 4 LEFT → hook blue/red → cap yellow → purge → start → wait STABLE → read → clamp → math. why: prove zero then live SH/SC. lookFor: needles move, digital psig readable, chip vanishes on land. NEXT: LOTO then meter 24V. */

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
      setStatus("NEXT: LOTO (breaker OFF, lock+tag) then meter outdoor 24V R-C/Y BEFORE any hose. RE-PROVE ZERO every new fault — HOLD both dials FULL green bar ~1s until BOTH solid green 0.0 (release early = start over. Both must hold solid). FEEL LINES with gloved hand FIRST after STABLE 2 min (liq warm / suc cool/sweating). Both hot or both cold = STOP — do not add gas. FIRST YEAR LOCK — do not skip: 1) LOTO (Breaker OFF, lock on, tag on) 2) Meter outdoor 24V R-C / Y BEFORE any hose 3) Hoses COMPLETELY OFF ports 4) HOLD each dial FULL green ~1s until BOTH solid green 0.0 5) Seat LEFT only (COMP · COND · TXV · EVAP from LEFT rail). Parts LEFT rail only. EQUALIZED standing ≠ charge — DO NOT RECOVER. Seat 4, Start, wait full 2 min STABLE then FEEL LINES FIRST then SH/SC. NEXT TICKET: RE-PROVE ZERO. lowSH+highSC=overcharge · highSH+highSC=restriction · highSH+lowSC=undercharge. TXV charge by SC 8–14. Piston by chart SH (not TXV 10). Never jump a safety. No-cool: prove OPEN (0V or OL) first. Float: CLEAR PAN FIRST then re-prove. Pressure-switch: hose/trap/vent clear → 24V → vacuum vs rating → switch LAST. Door sticker is law. Replace that part only. GLOVES STAY ON — never remove for prove or FEEL. All prove buttons ≥88px. Guided doThis: hang gauges → seat 4 LEFT → hook blue/red → cap yellow → purge → start → wait → read → clamp → math. why: live SH/SC after STABLE. lookFor: needles + digital psig. No combat.");
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  setInterval(boot, 800);
})();
