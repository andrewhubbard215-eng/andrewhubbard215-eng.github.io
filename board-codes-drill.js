/* Board-code drill — door sticker is law. Never invent OEM codes. Vocational only. Parts LEFT. No combat. */
(function () {
  "use strict";
  var DRILLS = [
    { ask: "Unit is locked out. First place you look for the code meaning?", good: "The door sticker on this exact unit. That is the law for this model.", bad: "Guess from memory or a generic chart.", why: "Every OEM and every model year can differ. The sticker on the door is the only source that matches this board." },
    { ask: "Carrier style board shows two digits. What do you do?", good: "Read the two digits, then match them exactly to the door sticker on this unit.", bad: "Invent a meaning or use a different Carrier model chart.", why: "Carrier uses 2-digit codes. Only the sticker on this door tells you what those digits mean." },
    { ask: "Trane board is flashing. Next step?", good: "Count the flashes, then look up the exact flash count on this unit's door sticker.", bad: "Assume it is the same as the last Trane you worked.", why: "Trane flash counts are defined by the sticker on the door. Do not carry codes from one model to another." },
    { ask: "Mini-split shows letter codes. Where is the definition?", good: "On the indoor or outdoor unit sticker or the model-specific manual that came with it.", bad: "Search a generic letter list and pick the closest.", why: "Mini-split letter codes are brand and model specific. The sticker is law." },
    { ask: "You cannot find a matching code on the sticker. What then?", good: "Call the OEM tech line or use the exact model manual. Do not invent a code.", bad: "Make up a meaning so you can finish the ticket.", why: "Invented codes waste time and can condemn a good part. Door sticker or official manual only." },
    { ask: "Pressure switch or inducer fault suspected. Prove path before touching the switch?", good: "Clear hose/trap/vent FIRST → meter 24V across → prove vacuum vs door-sticker rating → switch LAST.", bad: "Jump the switch or replace it first to see if it runs.", why: "Hose, trap, or vent can hold the switch open. Prove the prove path. Never jump a safety. Door sticker rating is law." }
  ];
  var i = 0, score = 0, tried = 0, whyMsg = "";

  function mount() {
    var root = document.getElementById("electrical-root") || document.getElementById("screen-electrical") || document.body;
    if (document.getElementById("board-code-drill-btn")) return;
    var btn = document.createElement("button");
    btn.id = "board-code-drill-btn";
    btn.className = "btn";
    btn.textContent = "Board-code drill";
    btn.style.margin = "8px";
    btn.onclick = openDrill;
    var modes = root.querySelector(".el-modes, .modes, header") || root;
    if (modes) modes.appendChild(btn);
  }

  function openDrill() {
    var old = document.getElementById("board-code-drill-wrap");
    if (old) old.remove();
    i = 0; score = 0; tried = 0; whyMsg = "";
    var wrap = document.createElement("div");
    wrap.id = "board-code-drill-wrap";
    wrap.className = "el-locker";
    wrap.style.cssText = "position:fixed;inset:0;background:#0f172a;color:#fff;z-index:9000;padding:16px;overflow:auto;";
    document.body.appendChild(wrap);
    draw(wrap);
  }

  function draw(wrap) {
    var step = DRILLS[i];
    if (!step) {
      wrap.innerHTML = "<header><strong>Board-code drill complete</strong></header><p>Score " + score + "/" + tried + ". Door sticker is law. Never invent OEM codes. Prove path first — never jump.</p><button class='btn' id='bc-close' style='min-height:64px;padding:12px 16px;font-size:18px;'>Close</button>";
      wrap.querySelector("#bc-close").onclick = function () { wrap.remove(); };
      return;
    }
    wrap.innerHTML =
      "<header><strong>Board-code drill</strong> <span class='muted'>Door sticker is law</span><button class='btn' id='bc-close' style='margin-left:auto;min-height:64px;padding:12px 16px;font-size:18px;'>Close</button></header>" +
      "<p class='eyebrow'>" + (i + 1) + " of " + DRILLS.length + "</p>" +
      "<p>" + step.ask + "</p>" +
      "<div class='el-locker-opts'>" +
      "<button class='btn' style='min-height:64px;padding:14px 18px;font-size:18px;min-width:64px;' data-ok='1'>" + step.good + "</button>" +
      "<button class='btn' style='min-height:64px;padding:14px 18px;font-size:18px;min-width:64px;' data-ok='0'>" + step.bad + "</button>" +
      "</div>" +
      "<p class='hub-chip' style='margin-top:12px'>" + (whyMsg || "Read the sticker on this unit. Do not invent codes. Prove path first.") + "</p>" +
      "<p class='muted'>Score " + score + "/" + tried + "</p>";
    wrap.querySelector("#bc-close").onclick = function () { wrap.remove(); };
    wrap.querySelectorAll("[data-ok]").forEach(function (b) {
      b.onclick = function () {
        tried++;
        var ok = b.getAttribute("data-ok") === "1";
        if (ok) score++;
        whyMsg = ok ? "RIGHT — " + step.good : "WRONG — " + step.why;
        i++;
        draw(wrap);
      };
    });
  }

  var n = 0;
  var t = setInterval(function () {
    mount();
    if (++n > 40) clearInterval(t);
  }, 500);
  document.addEventListener("DOMContentLoaded", mount);
})();
