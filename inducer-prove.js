/* Inducer diagnostics prove sheet — motor, vacuum, hose/trap/vent before switch. Vocational only. Door sticker is law. */
(function () {
  "use strict";
  var STEPS = [
    { ask: "Call for heat. Inducer does not start. First check?", good: "Meter 24V to the inducer motor. No voltage = board or wiring. Voltage + no spin = bad motor or seized.", bad: "Replace the pressure switch first.", why: "Inducer must run before any draft prove. Switch is last." },
    { ask: "Inducer is spinning. How do you prove draft?", good: "Clear the hose, trap, and vent first. Then meter vacuum at the switch tap vs the door-sticker rating.", bad: "Jump the pressure switch to see if it lights.", why: "Blocked hose or trap holds the switch open. Prove the path. Never jump a safety." },
    { ask: "Vacuum is low. Next?", good: "Check for restricted vent, collapsed hose, or dirty inducer wheel. Match vacuum to the sticker rating before touching the switch.", bad: "Assume the switch is bad and replace it.", why: "Switch is the last part. Hose, trap, vent, and inducer come first." },
    { ask: "Inducer amp draw is high. What does that mean?", good: "Wheel is dirty or bearings are failing. Clean or replace the inducer assembly. Do not ignore high amps.", bad: "High amps mean the board is weak. Ignore and continue.", why: "High amps kill the motor and can trip the board. Fix the mechanical problem." },
    { ask: "Door sticker rates close at −0.60 in. wc. Manometer on the hose reads −0.35. Next action?", good: "Vacuum is weak. Re-clear hose, trap, and vent path. Confirm inducer spin and wheel. Do not condemn switch yet. Sticker is law.", bad: "Replace the pressure switch — low vacuum means bad switch.", why: "−0.35 is below rating. Path or inducer is the open. Prove numbers vs sticker before the switch." },
    { ask: "Pressure switch never closes even with good vacuum. Last step?", good: "Now replace the switch. You proved hose, trap, vent, vacuum, and motor first.", bad: "Jump it permanently so the furnace runs.", why: "Safety last. Permanent jump is how you get CO in the house." }
  ];
  var i = 0, score = 0, tried = 0, whyMsg = "";

  function mount() {
    var root = document.getElementById("electrical-root") || document.getElementById("screen-electrical") || document.body;
    if (document.getElementById("inducer-prove-btn")) return;
    var btn = document.createElement("button");
    btn.id = "inducer-prove-btn";
    btn.className = "btn";
    btn.textContent = "Inducer Prove Sheet";
    btn.style.margin = "8px";
    btn.style.minHeight = "88px";
    btn.style.fontSize = "18px";
    btn.style.padding = "12px 16px";
    btn.onclick = openSheet;
    var modes = root.querySelector(".el-modes, .modes, header") || root;
    modes.appendChild(btn);
  }

  function openSheet() {
    var old = document.getElementById("inducer-prove-wrap");
    if (old) old.remove();
    i = 0; score = 0; tried = 0; whyMsg = "";
    var wrap = document.createElement("div");
    wrap.id = "inducer-prove-wrap";
    wrap.style.cssText = "position:fixed;inset:0;background:#0f172a;color:#e2e8f0;z-index:9999;overflow:auto;padding:16px;font:16px/1.4 system-ui";
    wrap.innerHTML = '<h2 style="margin:0 0 12px">Inducer Diagnostics</h2><p id="ind-ask"></p><div id="ind-choices"></div><p id="ind-why" style="color:#fbbf24"></p><p id="ind-score"></p><button id="ind-close" class="btn" style="min-height:88px;font-size:18px;padding:12px 16px;margin-top:12px;">Close</button>';
    document.body.appendChild(wrap);
    document.getElementById("ind-close").onclick = function () { wrap.remove(); };
    ask();
  }

  function ask() {
    if (i >= STEPS.length) {
      document.getElementById("ind-ask").textContent = "Done. " + score + " / " + STEPS.length + " correct. Path: motor 24V → spin → clear hose/trap/vent → vacuum vs sticker → switch LAST. Gloves on the whole job. Never jump a safety. FEEL LINES first on the live unit (liq warm / suc cool). Both hot or both cold = STOP. EQUALIZED ≠ charge — DO NOT RECOVER.";
      document.getElementById("ind-choices").innerHTML = "";
      return;
    }
    var s = STEPS[i];
    document.getElementById("ind-ask").textContent = s.ask;
    var ch = document.getElementById("ind-choices");
    ch.innerHTML = "";
    var order = Math.random() > 0.5 ? [s.good, s.bad] : [s.bad, s.good];
    order.forEach(function (txt) {
      var b = document.createElement("button");
      b.className = "btn";
      b.style.display = "block";
      b.style.margin = "8px 0";
      b.style.width = "100%";
      b.style.minHeight = "88px";
    b.style.fontSize = "18px";
    b.style.padding = "12px 16px";
      b.textContent = txt;
      b.onclick = function () { grade(txt === s.good, s.why); };
      ch.appendChild(b);
    });
    document.getElementById("ind-why").textContent = whyMsg;
    document.getElementById("ind-score").textContent = "Score: " + score + " / " + tried;
  }

  function grade(right, why) {
    tried++;
    if (right) score++;
    whyMsg = (right ? "Right. " : "Wrong. ") + why;
    i++;
    setTimeout(ask, 900);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
  setTimeout(mount, 1500);
})();
