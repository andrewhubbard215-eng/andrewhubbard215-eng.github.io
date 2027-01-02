/* hold-zero early-release timing feedback — vocational. Gloves. Parts LEFT. No combat. v36: stronger AMBIENT FIRST on both-zero proven chip. Status chip min 88px glove target + green border when both zeros proven. Hold progress shows seconds + % fill, tighter font for phone. THUMB STAYS DOWN. Early release resets BOTH. */
(function(){
  var style = document.createElement("style");
  style.textContent = `
    @keyframes hold-pulse {
      0% { box-shadow: 0 0 0 6px #fbbf24; }
      50% { box-shadow: 0 0 0 18px #f59e0b; }
      100% { box-shadow: 0 0 0 6px #fbbf24; }
    }
    @keyframes early-flash {
      0%, 100% { background: #7f1d1d; }
      50% { background: #ef4444; }
    }
    .holding-zero { animation: hold-pulse 0.4s ease-in-out infinite; box-shadow: 0 0 0 8px #fbbf24; }
    #feel-confirm, .btn { min-height: 88px !important; min-width: 88px !important; font-size: 16px; }
    .early-release { animation: early-flash 0.3s ease-in-out 4; }
    .mode-card, .game-name-btn { min-height: 88px !important; font-size: 16px !important; padding: 16px 18px !important; }
    #sb-formula { font-size: 18px !important; font-weight: bold; line-height: 1.4; padding: 8px; background: #1e293b; color: #fef3c7; border-radius: 4px; }
    [id$="-prog"] { font-size: 42px !important; }
    @media (max-width: 480px) { [id$="-prog"] { font-size: 28px !important; padding: 8px 12px !important; min-width: 120px !important; } }
  `;
  document.head.appendChild(style);
})();
(function () {
  "use strict";
  var holds = { low: 0, high: 0 };
  var timers = {};
  var progress = { low: 0, high: 0 };
  var starts = { low: 0, high: 0 };
  function resetBothVisuals() {
    ["low", "high"].forEach(function (s) {
      holds[s] = 0;
      progress[s] = 0;
      var id = s === "low" ? "sb-g-low" : "sb-g-high";
      var cv = document.getElementById(id);
      if (cv) {
        cv.style.boxShadow = "none";
        cv.classList.remove("holding-zero");
        cv.dataset.proven = "";
        cv.style.opacity = "1";
        var p = document.getElementById(id + "-prog");
        if (p) { p.textContent = ""; p.classList.remove("early-release"); }
      }
    });
    window.LTBothZeroProven = false;
  }
  function statusMsg(livePct) {
    var st = document.getElementById("sb-status");
    var chip = document.getElementById("sb-eq-chip");
    if (holds.low && holds.high) {
      if (chip) {
        chip.textContent = "GLOVES ON — BOTH ZERO PROVEN — seat LEFT (4) + Start. AMBIENT FIRST: outdoor temp + indoor return BEFORE any charge decision. Dirty filter = STOP. CLEAR PAN FIRST on float (empty pan/trap/vent/hose then re-prove switch, never jump). Wait STABLE, FEEL LINES (both hot/cold = STOP). Equalized ≠ charge. Do not recover.";
        chip.style.background = "#166534";
        chip.style.color = "#ecfdf5";
        chip.style.minHeight = "88px";
        chip.style.display = "flex";
        chip.style.alignItems = "center";
        chip.style.justifyContent = "center";
        chip.style.border = "4px solid #22c55e";
        chip.style.borderRadius = "8px";
        chip.style.padding = "12px";
        chip.style.fontSize = "16px";
        chip.style.fontWeight = "bold";
      }
      if (st) st.textContent = "GLOVES ON — BOTH PROVEN ZERO — seat LEFT (4 parts) then Start. AMBIENT FIRST (outdoor + return) BEFORE charge. Dirty filter = STOP. CLEAR PAN FIRST on float then re-prove. 2 min STABLE then FEEL LINES (gloved hand) → hit GLOVES ON confirm → then SH/SC. Re-prove ZERO every ticket.";
      window.LTBothZeroProven = true;
      return;
    }
    window.LTBothZeroProven = false;
    if (chip) {
      chip.style.minHeight = "";
      chip.style.border = "";
      chip.style.display = "";
    }
    var parts = [];
    if (holds.low) parts.push("LOW proven");
    else if (progress.low > 0) parts.push("HOLDING LOW — THUMB STAYS DOWN ON BAR (early release resets BOTH)");
    if (holds.high) parts.push("HIGH proven");
    else if (progress.high > 0) parts.push("HOLDING HIGH — THUMB STAYS DOWN ON BAR (early release resets BOTH)");
    var proven = (holds.low ? 1 : 0) + (holds.high ? 1 : 0);
    var pctNote = livePct ? " HOLDING " + livePct + "% — " : " ";
    var msg = "ZERO " + proven + "/2." + pctNote + "THUMB STAYS DOWN ON GREEN BAR ONLY. " + (parts.length ? parts.join(" · ") : "HOLD each dial FULL green ~1s until solid 0.0 (one then other OK).") + " Early release resets BOTH. Both proven before seat LEFT. Re-prove every ticket. GLOVES ON.";
    if (chip) chip.textContent = msg;
    if (st) st.textContent = msg;
  }
  function ensureProg(cv) {
    var id = cv.id + "-prog";
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElement("div");
      el.id = id;
      el.style.cssText = "position:absolute;bottom:-4px;left:50%;transform:translateX(-50%);background:#1e293b;color:#fef3c7;font-weight:bold;font-size:42px;padding:12px 18px;border-radius:6px;border:4px solid #fbbf24;pointer-events:none;z-index:5;min-width:140px;text-align:center;min-height:88px;display:flex;align-items:center;justify-content:center;";
      el.textContent = "";
      cv.style.position = "relative";
      if (cv.parentNode) { cv.parentNode.style.position = "relative"; cv.parentNode.appendChild(el); }
    }
    return el;
  }
  function prove(side) {
    holds[side] = 1;
    if (holds.low && holds.high) {
      var ban = document.getElementById("loto-banner");
      if (ban) {
        ban.textContent = "LOTO + ZERO PROVEN — Breaker locked. Seat 4 LEFT only then Start. Equalized ≠ charge. Do not recover. GLOVES ON. AMBIENT FIRST.";
        ban.style.background = "#166534";
        ban.style.color = "#ecfdf5";
        ban.style.borderColor = "#22c55e";
      }
      window.LTBothZeroProven = true;
    }
    progress[side] = 0;
    var cv = document.getElementById(side === "low" ? "sb-g-low" : "sb-g-high");
    if (cv) {
      cv.style.boxShadow = "0 0 0 8px #22c55e";
      cv.classList.remove("holding-zero");
      cv.dataset.proven = "1";
      cv.style.opacity = "1";
      var p = ensureProg(cv); p.textContent = "0.0 PROVEN \u2713 GLOVES"; p.style.background = "#166534"; p.style.color = "#fff"; p.style.borderColor = "#22c55e"; p.style.fontSize = "32px"; p.style.padding = "12px 16px";
    }
    statusMsg();
  }
  function bind() {
    ["sb-g-low", "sb-g-high"].forEach(function (id) {
      var cv = document.getElementById(id);
      if (!cv || cv.dataset.holdBound) return;
      cv.dataset.holdBound = "1";
      var side = id === "sb-g-low" ? "low" : "high";
      function start(e) {
        if (running && running()) return;
        if (e) e.preventDefault();
        clearTimeout(timers[side]);
        progress[side] = 1;
        starts[side] = Date.now();
        statusMsg();
        var startT = starts[side];
        var progEl = ensureProg(cv);
        progEl.style.background = "linear-gradient(to right, #16a34a 0%, #7c2d12 0%)";
        progEl.style.color = "#fff";
        progEl.style.borderColor = "#fbbf24";
        progEl.style.fontSize = "28px";
        progEl.style.minHeight = "88px";
        progEl.style.display = "flex";
        progEl.style.alignItems = "center";
        progEl.style.justifyContent = "center";
        function tickProg() {
          if (!progress[side] || holds[side]) return;
          var elapsed = Date.now() - startT;
          var pct = Math.min(100, (elapsed / 1000) * 100);
          progEl.style.background = "linear-gradient(to right, #16a34a " + pct + "%, #7c2d12 " + pct + "%)";
          progEl.textContent = "HOLD " + (elapsed/1000).toFixed(1) + "s (" + Math.round(pct) + "%) — THUMB STAYS DOWN";
          statusMsg(Math.round(pct));
          if (elapsed < 1000) timers[side + "raf"] = requestAnimationFrame(tickProg);
          else prove(side);
        }
        timers[side] = setTimeout(function () { prove(side); }, 1000);
        tickProg();
        cv.style.opacity = "0.85";
        cv.classList.add("holding-zero");
        cv.style.boxShadow = "0 0 0 6px #fbbf24";
      }
      function end() {
        clearTimeout(timers[side]);
        if (timers[side + "raf"]) cancelAnimationFrame(timers[side + "raf"]);
        if (!holds[side]) {
          var heldMs = starts[side] ? (Date.now() - starts[side]) : 0;
          progress[side] = 0;
          cv.style.opacity = "1";
          cv.classList.remove("holding-zero");
          cv.style.boxShadow = "none";
          if (heldMs > 0 && heldMs < 1000) {
            resetBothVisuals();
            var p = document.getElementById(cv.id + "-prog");
            if (p) {
              p.textContent = "EARLY " + (heldMs/1000).toFixed(1) + "s — BOTH RESET. Full re-prove. GLOVES ON.";
              p.style.background = "#7f1d1d";
              p.style.color = "#fff";
              p.style.borderColor = "#ef4444";
              p.style.fontSize = "24px";
              p.classList.add("early-release");
              setTimeout(function () { if (p && !holds[side] && !progress[side]) { p.textContent = ""; p.classList.remove("early-release"); } }, 3000);
            }
            var st = document.getElementById("sb-status");
            var chip = document.getElementById("sb-eq-chip");
            var early = "RELEASED EARLY — BOTH ZEROS RESET. Start over. THUMB STAYS ON GREEN BAR ONLY. HOLD BOTH dials FULL green bar solid 0.0 full ~1s (one then other OK). Both must prove before seat. Re-prove ZERO every ticket. Gloves on. Door sticker is law.";
            if (st) { st.textContent = early; st.classList.add("early-release"); setTimeout(() => st.classList.remove("early-release"), 2500); }
            if (chip) chip.textContent = early;
          }
        }
        statusMsg();
      }
      cv.addEventListener("pointerdown", start);
      cv.addEventListener("pointerup", end);
      cv.addEventListener("pointercancel", end);
      cv.addEventListener("touchstart", start, { passive: false });
      cv.addEventListener("touchend", end);
      cv.addEventListener("touchcancel", end);
    });
  }
  setInterval(bind, 500);
  function running() {
    var runBtn = document.getElementById("sb-run");
    return !!(runBtn && /stop/i.test(runBtn.textContent || ""));
  }
  setTimeout(statusMsg, 800);
})();

/* Clear vocational SH/SC formula — glove readable. Parts LEFT. No combat. Larger for gloves. */
(function () {
  "use strict";
  function clearFormula() {
    var el = document.getElementById("sb-formula");
    if (!el) return;
    var good = "SH = suction line T − dew point. SC = high-side sat T − liquid line T. TXV: charge by SC 8–14° (SH check 8–14°). Unit off = standing only — no SH/SC. Gloves on.";
    if (el.textContent !== good) el.textContent = good;
    el.style.fontSize = "18px";
    el.style.fontWeight = "bold";
  }
  setInterval(clearFormula, 800);
  setTimeout(clearFormula, 400);
})();
