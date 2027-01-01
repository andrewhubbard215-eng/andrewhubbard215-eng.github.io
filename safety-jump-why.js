/* Safety Jump Why-Wrong Drill — first-year prove path. Never jump a safety. Door sticker is law. Gloves on. */
(function () {
  "use strict";
  var STEPS = [
    { ask: "Pressure switch open. Why is jumping it wrong?", good: "It hides a blocked hose, trap, or vent. You light into a dead flue and get CO.", bad: "It gets the heat on so the customer is happy.", why: "The switch is the last safety. Jumping skips the prove path and can kill people. Hose/trap/vent first, then meter, then vacuum vs sticker, switch last." },
    { ask: "Float switch open on a no-cool. Why not jump it?", good: "A full pan floods the coil and compressor. You destroy the system to finish the ticket.", bad: "It makes the contactor pull so I can charge it.", why: "Prove the pan is empty and the switch closes only when safe. Jumping a float is how you fill the return with water." },
    { ask: "Float open. Pan is full. What do you do before re-proving the switch?", good: "Clear the pan FIRST — empty it, clear trap/vent/hose — then re-prove the switch closes. Never jump.", bad: "Jump the float now so the call finishes, empty the pan later.", why: "Clear pan first. A jumped float floods the coil and compressor. Re-prove the switch only after the pan is empty. Switch last." },
    { ask: "HPC open on the outdoor. Why meter instead of jump?", good: "High pressure can mean dirty condenser, bad fan, or overcharge. Jumping hides the real fault and can wreck the compressor.", bad: "Jumping proves the compressor will run.", why: "Walk the path: call → 240 → R–C → Y → HPC → LPC → float → coil. First open is the problem. Never jump a safety." }
  ];
  var i = 0, score = 0, tried = 0, whyMsg = "";

  function mount() {
    var root = document.getElementById("electrical-root") || document.getElementById("screen-electrical") || document.body;
    if (document.getElementById("safety-jump-btn")) return;
    var btn = document.createElement("button");
    btn.id = "safety-jump-btn";
    btn.className = "btn";
    btn.textContent = "Why Never Jump";
    btn.style.margin = "8px";
    btn.style.minHeight = "88px";
    btn.style.fontSize = "18px";
    btn.style.padding = "12px 16px";
    btn.onclick = openSheet;
    var modes = root.querySelector(".el-modes, .modes, header") || root;
    modes.appendChild(btn);
  }

  function openSheet() {
    var old = document.getElementById("safety-jump-wrap");
    if (old) old.remove();
    i = 0; score = 0; tried = 0; whyMsg = "";
    var wrap = document.createElement("div");
    wrap.id = "safety-jump-wrap";
    wrap.style.cssText = "position:fixed;inset:0;background:#0f172a;color:#e2e8f0;z-index:9999;overflow:auto;padding:16px;font:16px/1.4 system-ui";
    wrap.innerHTML = '<h2 style="margin:0 0 12px">Why Never Jump a Safety</h2><p id="sj-ask"></p><div id="sj-choices"></div><p id="sj-why" style="color:#fbbf24"></p><p id="sj-score"></p><button id="sj-close" class="btn" style="min-height:88px;font-size:18px;padding:12px 16px;margin-top:12px;">Close</button>';
    document.body.appendChild(wrap);
    document.getElementById("sj-close").onclick = function () { wrap.remove(); };
    ask();
  }

  function ask() {
    if (i >= STEPS.length) {
      document.getElementById("sj-ask").textContent = "Done. " + score + " / " + STEPS.length + " correct. A first-year tech meters the path. Never jump. Door sticker is law. Gloves on. FEEL LINES first. Clear pan first on float.";
      document.getElementById("sj-choices").innerHTML = "";
      return;
    }
    var s = STEPS[i];
    document.getElementById("sj-ask").textContent = s.ask;
    var ch = document.getElementById("sj-choices");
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
      b.style.padding = "14px 18px";
      b.textContent = txt;
      b.onclick = function () { grade(txt === s.good, s.why); };
      ch.appendChild(b);
    });
    document.getElementById("sj-why").textContent = whyMsg;
    document.getElementById("sj-score").textContent = "Score: " + score + " / " + tried;
  }

  function grade(right, why) {
    tried++;
    if (right) score++;
    whyMsg = (right ? "RIGHT. " : "WRONG. ") + why;
    i++;
    setTimeout(ask, 900);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
  setTimeout(mount, 1500);
})();
