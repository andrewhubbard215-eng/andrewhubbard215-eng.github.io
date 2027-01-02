/* No-Cool Prove Path Sheet — vocational drill. call → 240 → disconnect → R–C → Y → HPC → LPC → float (CLEAR PAN FIRST, re-prove after empty, never jump) → coil → T1 → compressor. Door sticker is law. Gloves on. FEEL LINES first. Steps lock: correct path only advances. Saturday service: follow this meter path — prove OPEN (0 V or OL) before any touch. v20: added precise LPC prove step with door-sticker rating. Phone buttons wrap. */
(function () {
  "use strict";
  var STEPS = [
    { ask: "Customer says no cool. First prove before any panel?", good: "Confirm the call on the stat and outdoor 240 V at the disconnect. No call or no 240 = stop.", bad: "Open the unit and start swapping capacitors.", why: "No call or dead 240 wastes the whole path. Prove power and demand first." },
    { ask: "240 is there. Disconnect is on. Next?", good: "Meter R–C at the outdoor board or contactor coil. 24 V means the call reached the unit.", bad: "Jump Y to R and force it on.", why: "Forcing the call hides an open thermostat or broken wire. Prove the 24 V call arrived." },
    { ask: "R–C is 24 V. Contactor not pulled. Next probe?", good: "Meter Y to C. 24 V on Y means the call is asking for cool. Then walk the safety string.", bad: "Replace the contactor coil now.", why: "Coil may be fine. The open is often HPC, LPC, float, or a wire before the coil." },
    { ask: "Y has 24 V. Where does the call die?", good: "Walk HPC → LPC → float → coil. First 0 V after a live node is the open. Do not jump any safety.", bad: "Jump every safety to get it running.", why: "Jumping a safety hides the real open and can damage the compressor. Meter the path." },
    { ask: "HPC is open (0 V out). How do you prove it before any replace?", good: "Meter across the HPC terminals. Open = high pressure cutout. Check outdoor coil dirty, fan, or overcharge first. Door sticker rating is law. Never jump.", bad: "Jump the HPC so the unit runs and 'see what happens'.", why: "Jumping HPC can slug the compressor or burst a line. Prove the cause (airflow, charge, fan) then the switch. Door sticker is law." },
    { ask: "LPC is open (0 V out). How do you prove it?", good: "Meter across LPC. Open = low pressure. Check indoor filter, coil ice, blower, charge, or restriction. Door sticker rating is law. Never jump. Clear ice/filter first.", bad: "Jump the LPC to keep the compressor running.", why: "Jumping LPC can run the compressor into a vacuum and burn it. Prove airflow and charge first. Door sticker is law." },
    { ask: "Float switch is in the string. How do you prove it?", good: "Lift the float or meter across the switch. Open (0 V out) = full drain pan. Clear the pan FIRST (empty it, clear trap/vent/hose), then re-prove the switch closes. Never jump. Switch last.", bad: "Jump the float to finish the call.", why: "A jumped float floods the coil and compressor. Prove the pan is empty and the switch closes only when safe. Clear pan first, then re-prove." },
    { ask: "Call is made all the way to the contactor. Still no cool. Last electrical?", good: "Meter T1 to compressor common and run. 0 V on a terminal means the contactor or wire is open. Then the compressor itself.", bad: "Condemn the compressor without metering T1–T2.", why: "Dead contactor or open wire looks exactly like a dead compressor until you meter the terminals." }
  ];
  var i = 0, score = 0, tried = 0, whyMsg = "";

  function mount() {
    var root = document.getElementById("electrical-root") || document.getElementById("screen-electrical");
    if (!root || document.getElementById("no-cool-prove-btn")) return;
    var btn = document.createElement("button");
    btn.id = "no-cool-prove-btn";
    btn.className = "btn";
    btn.textContent = "No-Cool Prove Sheet";
    btn.style.margin = "8px";
    btn.style.minHeight = "88px";
    btn.style.fontSize = "18px";
    btn.style.padding = "12px 16px";
    btn.onclick = openSheet;
    var modes = root.querySelector(".el-modes, .modes, header") || root;
    modes.appendChild(btn);
  }

  function openSheet() {
    var old = document.getElementById("no-cool-prove-wrap");
    if (old) old.remove();
    i = 0; score = 0; tried = 0; whyMsg = "";
    var wrap = document.createElement("div");
    wrap.id = "no-cool-prove-wrap";
    wrap.className = "el-locker-wrap";
    wrap.style.cssText = "position:fixed;inset:0;background:#0f172a;color:#fff;z-index:9000;padding:16px;overflow:auto;";
    document.body.appendChild(wrap);
    draw(wrap);
  }

  function draw(wrap) {
    var step = STEPS[i];
    if (!step) {
      wrap.innerHTML = "<header class='sb-toolbar'><strong>No-Cool Prove Path complete</strong></header><p>Score " + score + "/" + tried + ". A first-year tech follows the meter, never the jump. Prove OPEN (0 V or OL) before any touch or replace. Door sticker is law. Gloves on. Clear pan first on float then re-prove. LPC/HPC: prove cause (airflow/charge/ice/fan) before switch. After any run: FEEL LINES first (liq warm / suc cool). Both hot or both cold = STOP. EQUALIZED ≠ charge — DO NOT RECOVER.</p><button class='btn' id='nc-again' style='min-height:88px;padding:16px 24px;font-size:18px;margin-right:12px;'>Run again</button><button class='btn' id='nc-close' style='min-height:88px;padding:16px 24px;font-size:18px;'>Close</button>";
      wrap.querySelector("#nc-close").onclick = function () { wrap.remove(); };
      wrap.querySelector("#nc-again").onclick = function () { i = 0; score = 0; tried = 0; whyMsg = ""; draw(wrap); };
      return;
    }
    wrap.innerHTML =
      "<header class='sb-toolbar'><strong>No-Cool Prove Path</strong><span class=\"muted\"> Saturday no-cool path: call → 240 → disconnect → R–C → Y → HPC → LPC → float (CLEAR PAN FIRST then re-prove, never jump) → coil → T1 → compressor. Prove OPEN (0 V or OL) before any touch or replace.</span><button class='btn' id='nc-close' style='margin-left:auto;min-height:88px;padding:12px 20px;font-size:16px;'>Close</button></header>" +
      "<p class='eyebrow' style='background:#1e293b;padding:8px;border-radius:4px;'>Prove OPEN (0 V or OL) on the meter BEFORE any touch or replace. Never jump a safety. Gloves on. Clear pan first then re-prove float. HPC/LPC: prove cause before switch. Door sticker is law.</p>" +
      "<p class='eyebrow'>" + (i + 1) + " of " + STEPS.length + "</p>" +
      "<p>" + step.ask + "</p>" +
      "<div class='el-locker-opts' style='display:flex;flex-direction:column;gap:12px;'>" +
      "<button class='btn' style='min-height:88px;padding:12px 16px;font-size:16px;white-space:normal;word-wrap:break-word;line-height:1.3;text-align:left;' data-ok='1'>" + step.good + "</button>" +
      "<button class='btn' style='min-height:88px;padding:12px 16px;font-size:16px;white-space:normal;word-wrap:break-word;line-height:1.3;text-align:left;' data-ok='0'>" + step.bad + "</button>" +
      "</div>" +
      "<p class='hub-chip' style='margin-top:12px'>" + (whyMsg || "Meter the path. Never jump a safety. Gloves on.") + "</p>" +
      "<p class='muted'>Score " + score + "/" + tried + "</p>";
    wrap.querySelector("#nc-close").onclick = function () { wrap.remove(); };
    wrap.querySelectorAll("[data-ok]").forEach(function (b) {
      b.onclick = function () {
        tried++;
        var ok = b.getAttribute("data-ok") === "1";
        if (ok) score++;
        whyMsg = ok ? "RIGHT — " + step.good : "WRONG — " + step.why + " Right path: " + step.good;
        if (ok) i++;
        draw(wrap);
      };
    });
  }

  var n = 0;
  var t = setInterval(function () {
    mount();
    if (++n > 30) clearInterval(t);
  }, 400);
  document.addEventListener("DOMContentLoaded", mount);
})();
