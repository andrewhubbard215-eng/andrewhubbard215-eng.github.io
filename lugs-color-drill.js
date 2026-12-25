/* Lugs Color Drill — black=hot, off-white=neutral, green=ground. Vocational only. Why-right / why-wrong. Gloves on. */
(function () {
  "use strict";
  var STEPS = [
    { ask: "Which wire lands on the hot lug?", good: "Black (or red on 240 V legs). Hot is the energized conductor.", bad: "Green or off-white.", why: "Black is hot. Landing green or white on hot creates a shock or short hazard. Color is the code." },
    { ask: "Neutral lug takes which color?", good: "Off-white or white. Neutral returns the current.", bad: "Black or green.", why: "White/off-white is neutral. Black on neutral puts hot on the return. Green is ground only." },
    { ask: "Ground lug is for which wire?", good: "Green or bare. Ground is the safety path, not current-carrying.", bad: "Black or white.", why: "Green is ground. Never land a hot or neutral on the ground lug. Door sticker and code are law." },
    { ask: "You see black on the ground screw. What do you do?", good: "Stop. Kill power. Move black to the hot lug. Prove 0 V before any rework.", bad: "Leave it and hope the breaker holds.", why: "Hot on ground is a live chassis. Meter open, then correct the landing. Never assume." },
    { ask: "Off-white is landed on the hot terminal. Next?", good: "Power off. Move off-white to neutral. Re-prove with the meter before energizing.", bad: "Tape it black and call it hot.", why: "Color tells the truth. Do not retape to hide a wrong land. Correct the wire." }
  ];
  var i = 0, score = 0, tried = 0, whyMsg = "";

  function mount() {
    var root = document.getElementById("electrical-root") || document.getElementById("screen-electrical") || document.body;
    if (document.getElementById("lugs-color-btn")) return;
    var btn = document.createElement("button");
    btn.id = "lugs-color-btn";
    btn.className = "btn";
    btn.textContent = "Lugs Color Drill";
    btn.style.margin = "8px";
    btn.style.minHeight = "88px";
    btn.style.fontSize = "18px";
    btn.style.padding = "12px 16px";
    btn.onclick = openSheet;
    var modes = root.querySelector(".el-modes, .modes, header") || root;
    modes.appendChild(btn);
  }

  function openSheet() {
    var old = document.getElementById("lugs-color-wrap");
    if (old) old.remove();
    i = 0; score = 0; tried = 0; whyMsg = "";
    var wrap = document.createElement("div");
    wrap.id = "lugs-color-wrap";
    wrap.style.cssText = "position:fixed;inset:0;background:#0f172a;color:#e2e8f0;z-index:9999;overflow:auto;padding:16px;font:16px/1.4 system-ui";
    wrap.innerHTML = '<h2 style="margin:0 0 12px">Land Lugs — Color Code</h2><p id="lug-ask"></p><div id="lug-choices"></div><p id="lug-why" style="color:#fbbf24"></p><p id="lug-score"></p><button id="lug-close" class="btn" style="min-height:88px;font-size:18px;padding:12px 16px;margin-top:12px;">Close</button>';
    document.body.appendChild(wrap);
    document.getElementById("lug-close").onclick = function () { wrap.remove(); };
    ask();
  }

  function ask() {
    if (i >= STEPS.length) {
      document.getElementById("lug-ask").textContent = "Done. " + score + " / " + STEPS.length + " correct. Black=hot · Off-white=neutral · Green=ground. Meter open before any rework. Gloves on. Door sticker is law.";
      document.getElementById("lug-choices").innerHTML = "";
      return;
    }
    var s = STEPS[i];
    document.getElementById("lug-ask").textContent = s.ask;
    var ch = document.getElementById("lug-choices");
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
    document.getElementById("lug-why").textContent = whyMsg;
    document.getElementById("lug-score").textContent = "Score: " + score + " / " + tried;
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
