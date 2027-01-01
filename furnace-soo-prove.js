/* Furnace Sequence of Operation prove sheet — call for heat through main burner. Vocational only. */
(function () {
  "use strict";
  var STEPS = [
    { ask: "Thermostat calls for heat. What is the very first thing the board does?", good: "Board checks safeties and starts the inducer. No ignitor until draft is proved.", bad: "Energizes the ignitor immediately.", why: "Sequence starts with inducer and pressure switch prove. Lighting into a dead vent is how you get a CO event." },
    { ask: "Inducer is running. Pressure switch closes. Next?", good: "Pre-purge timer, then hot surface ignitor or spark, then gas valve.", bad: "Open the gas valve the second the switch closes.", why: "Pre-purge clears any residual gas. Valve opens only after ignition is ready." },
    { ask: "Ignitor is glowing or sparking. What proves flame?", good: "Flame sensor current (microamps) after the valve opens. Board sees flame or it locks out.", bad: "Assume the burner is lit because you hear the valve click.", why: "No flame sense = no sustained gas. Board will shut the valve and go to lockout." },
    { ask: "Main burner is lit. Blower still off. Why?", good: "Heat exchanger warm-up delay. Blower starts after the timed delay or temperature rise.", bad: "Blower should start the second the burner lights.", why: "The delay keeps cold air off the customer and protects the heat exchanger from thermal shock." },
    { ask: "Call ends. What shuts down last?", good: "Blower continues for the post-purge / cool-down delay, then everything stops.", bad: "Everything dies the instant the thermostat opens.", why: "Post-purge clears combustion products and cools the exchanger. Skipping it shortens heat exchanger life." }
  ];
  var i = 0, score = 0, tried = 0, whyMsg = "";

  function mount() {
    var root = document.getElementById("electrical-root") || document.getElementById("screen-electrical") || document.querySelector("#app");
    if (!root || document.getElementById("furnace-soo-btn")) return;
    var btn = document.createElement("button");
    btn.id = "furnace-soo-btn";
    btn.className = "btn";
    btn.textContent = "Furnace SOO Prove";
    btn.style.margin = "8px";
    btn.style.minHeight = "88px";
    btn.style.fontSize = "18px";
    btn.style.padding = "12px 16px";
    btn.onclick = function () { window.openFurnaceSOO(); };
    var modes = root.querySelector(".el-modes, .modes, header") || root;
    modes.appendChild(btn);
  }

  window.openFurnaceSOO = function openSheet() {
    var old = document.getElementById("furnace-soo-wrap");
    if (old) old.remove();
    i = 0; score = 0; tried = 0; whyMsg = "";
    var wrap = document.createElement("div");
    wrap.id = "furnace-soo-wrap";
    wrap.style.cssText = "position:fixed;inset:0;background:#0f172a;color:#e2e8f0;z-index:9999;overflow:auto;padding:16px;font:16px/1.4 system-ui";
    wrap.innerHTML = '<h2 style="margin:0 0 12px">Furnace Sequence of Operation</h2><p id="soo-ask"></p><div id="soo-choices"></div><p id="soo-why" style="color:#fbbf24"></p><p id="soo-score"></p><button id="soo-close" class="btn" style="min-height:88px;font-size:18px;padding:12px 16px;margin-top:12px;">Close</button>';
    document.body.appendChild(wrap);
    document.getElementById("soo-close").onclick = function () { wrap.remove(); };
    ask();
  }

  function ask() {
    if (i >= STEPS.length) {
      document.getElementById("soo-ask").textContent = "Done. " + score + " / " + STEPS.length + " correct. Sequence is call → inducer → prove → purge → ignite → flame sense → valve → delay → blower → post-purge.";
      document.getElementById("soo-choices").innerHTML = "";
      return;
    }
    var s = STEPS[i];
    document.getElementById("soo-ask").textContent = s.ask;
    var ch = document.getElementById("soo-choices");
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
    document.getElementById("soo-why").textContent = whyMsg;
    document.getElementById("soo-score").textContent = "Score: " + score + " / " + tried;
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

// Morning shift 2026-12-28: ensure shop floor has a glove-ready Furnace SOO button. Vocational only.
(function () {
  function addShopBtn() {
    var shop = document.getElementById("shop-root") || document.getElementById("mode-grid");
    if (!shop || document.getElementById("furnace-soo-shop-btn")) return;
    var btn = document.createElement("button");
    btn.id = "furnace-soo-shop-btn";
    btn.className = "btn";
    btn.textContent = "Furnace SOO Prove";
    btn.style.cssText = "min-height:88px;font-size:16px;padding:12px;margin:8px;background:#1e293b;color:#fff;border:2px solid #334155;border-radius:8px;";
    btn.onclick = function () {
      if (typeof window.openFurnaceSOO === "function") window.openFurnaceSOO();
      else if (document.getElementById("furnace-soo-btn")) document.getElementById("furnace-soo-btn").click();
    };
    shop.appendChild(btn);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addShopBtn);
  else setTimeout(addShopBtn, 800);
  setTimeout(addShopBtn, 2000);
})();
