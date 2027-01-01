/* Pressure-Switch Prove Sheet — hose/trap/vent → 24V across → vacuum vs rating → switch LAST. Door sticker is law. Gloves on. */
(function () {
  "use strict";
  var STEPS = [
    { ask: "Inducer is running. Pressure switch stays open. First check?", good: "Inspect hose, trap, and vent path. Dump water from trap. Clear hose. Confirm vent is free.", bad: "Replace the pressure switch right now.", why: "Wet trap or blocked hose kills vacuum before the switch. Prove the path first. Switch is last." },
    { ask: "Hose and trap are clear. Switch still open. Next?", good: "Meter 24 V across the switch terminals. Live on inlet, dead on outlet = switch open. Do not jump.", bad: "Jump the switch to force the gas valve.", why: "Jumping hides a real open. Meter proves whether the switch itself is the open. Never jump a safety." },
    { ask: "Ready to read vacuum. Where do you connect the manometer?", good: "Tee or connect into the pressure-switch hose at the inducer or switch port. Read draft there. Do not jump the switch.", bad: "Meter across the switch terminals with a manometer.", why: "Manometer reads pressure, not voltage. Place it on the draft path. Switch terminals are for the 24V prove only. Door sticker rating is law." },
    { ask: "24 V is present on the inlet. Door sticker says CLOSE at −0.65 in. wc. Manometer reads −0.40 in. wc. What next?", good: "Vacuum is weak. Re-check hose, trap, and vent. Do not condemn the switch yet. Door sticker rating is law.", bad: "Replace the pressure switch because vacuum is low.", why: "−0.40 is below −0.65. Path is still the open. Numbers from the sticker beat guesses. Clear the restriction first." },
    { ask: "Vacuum now reads −0.72 in. wc (beats −0.65). Switch still open. Now?", good: "Only now condemn the pressure switch. Contacts failed to close under proven draft.", bad: "Replace the inducer motor.", why: "Draft is proved. Switch is the last item. Replacing the inducer wastes the call and the part." },
    { ask: "Switch closed after clear path and proved vacuum. Call still dies?", good: "Walk the rest of the heat sequence. Switch is no longer the open.", bad: "Replace the board because the switch was open once.", why: "Once the switch closes under rated vacuum, the open is downstream. Do not shotgun the switch again." },
    { ask: "You proved vacuum beats the door-sticker rating and the switch closed. What did you learn?", good: "Path first, meter second, numbers from the sticker, switch last. Never invent a rating or jump.", bad: "Always replace the pressure switch on a no-heat call.", why: "The prove path keeps a first-year tech from condemning a good switch. Door sticker is law." }
  ];
  var i = 0, score = 0, tried = 0, whyMsg = "";

  function mount() {
    var root = document.getElementById("electrical-root") || document.getElementById("screen-electrical") || document.querySelector("#app");
    if (!root || document.getElementById("ps-prove-btn")) return;
    var btn = document.createElement("button");
    btn.id = "ps-prove-btn";
    btn.className = "btn";
    btn.textContent = "PS Prove Sheet";
    btn.style.margin = "8px";
    btn.style.minHeight = "88px";
    btn.style.fontSize = "18px";
    btn.style.padding = "12px 16px";
    btn.onclick = openSheet;
    var modes = root.querySelector(".el-modes, .modes, header") || root;
    modes.appendChild(btn);
  }

  function openSheet() {
    var old = document.getElementById("ps-prove-wrap");
    if (old) old.remove();
    i = 0; score = 0; tried = 0; whyMsg = "";
    var wrap = document.createElement("div");
    wrap.id = "ps-prove-wrap";
    wrap.className = "el-locker";
    document.body.appendChild(wrap);
    draw(wrap);
  }

  function draw(wrap) {
    var step = STEPS[i];
    if (!step) {
      wrap.innerHTML = "<header><strong>PS Prove complete</strong></header><p>Score " + score + "/" + tried + ". Hose/trap/vent → 24V → vacuum vs rating → switch LAST. Door sticker is law. Gloves on. Never jump a safety. After any run: FEEL LINES first. EQUALIZED ≠ charge — DO NOT RECOVER.</p><button class='btn' id='ps-close' style='min-height:88px;padding:12px 16px;font-size:18px;'>Close</button>";
      wrap.querySelector("#ps-close").onclick = function () { wrap.remove(); };
      return;
    }
    wrap.innerHTML =
      "<header><strong>Pressure-Switch Prove</strong> <span class='muted'>switch LAST</span><button class='btn' id='ps-close' style='margin-left:auto;min-height:88px;padding:12px 16px;font-size:18px;'>Close</button></header>" +
      "<p class='eyebrow'>" + (i + 1) + " of " + STEPS.length + "</p>" +
      "<p>" + step.ask + "</p>" +
      "<div class='el-locker-opts'>" +
      "<button class='btn' style='min-height:88px;padding:14px 18px;font-size:18px;min-width:72px;' data-ok='1'>" + step.good + "</button>" +
      "<button class='btn' style='min-height:88px;padding:14px 18px;font-size:18px;min-width:72px;' data-ok='0'>" + step.bad + "</button>" +
      "</div>" +
      "<p class='hub-chip' style='margin-top:12px'>" + (whyMsg || "Door sticker is law. Never invent a rating. Never jump a safety.") + "</p>" +
      "<p class='muted'>Score " + score + "/" + tried + "</p>";
    wrap.querySelector("#ps-close").onclick = function () { wrap.remove(); };
    wrap.querySelectorAll("[data-ok]").forEach(function (b) {
      b.onclick = function () {
        tried++;
        var ok = b.getAttribute("data-ok") === "1";
        if (ok) score++;
        whyMsg = (ok ? "RIGHT. " : "WRONG. ") + step.why + (ok ? "" : " Correct path: " + step.good);
        i++;
        if (i >= STEPS.length) i = STEPS.length;
        draw(wrap);
      };
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
  setTimeout(mount, 1500);
})();
