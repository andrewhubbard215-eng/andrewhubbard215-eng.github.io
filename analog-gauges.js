/* Analog manifold faces — both sides always visible, follow live LPC/HPC. v16: tighter HOLD progress for gloves (bigger font, clearer do-not-release). */
(function () {
  "use strict";
  function parsePsig(el) {
    if (!el) return null;
    var m = String(el.textContent || el.value || "").match(/(-?\d+)/);
    return m ? Number(m[1]) : null;
  }
  function fromWin() {
    var s = window.LTSandbox || window.sandboxState || window.SB || null;
    if (!s) return { lo: null, hi: null };
    var lo = s.lpc != null ? s.lpc : s.ps != null ? s.ps : s.low;
    var hi = s.hpc != null ? s.hpc : s.ph != null ? s.ph : s.high;
    if (typeof lo === "number" && typeof hi === "number") return { lo: lo, hi: hi };
    return { lo: lo == null ? null : Number(lo), hi: hi == null ? null : Number(hi) };
  }
  function running() {
    var runBtn = document.getElementById("sb-run");
    if (runBtn && /stop/i.test(runBtn.textContent || "")) return true;
    var title = document.getElementById("sb-ps-title");
    if (title && /Suction/i.test(title.textContent || "")) return true;
    var st = document.getElementById("sb-status");
    if (st && /Compressor on/i.test(st.textContent || "")) return true;
    return false;
  }
  function ensure() {
    var box = document.querySelector("#sandbox-root .sb-gauges") || document.getElementById("sb-gauge-run");
    if (!box) return null;
    var wrap = document.getElementById("sb-analog");
    if (!wrap || !document.getElementById("sb-g-low") || !document.getElementById("sb-g-high")) {
      if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
      wrap = document.createElement("div");
      wrap.id = "sb-analog";
      wrap.setAttribute("data-sb-gauges", "1");
      wrap.innerHTML =
        '<canvas id="sb-g-low" width="220" height="220" aria-label="LOW / LPC"></canvas>' +
        '<canvas id="sb-g-high" width="220" height="220" aria-label="HIGH / HPC"></canvas>';
    }
    wrap.style.cssText =
      "display:grid!important;grid-template-columns:1fr 1fr!important;grid-column:1/-1!important;" +
      "justify-items:center!important;gap:6px!important;width:100%!important;" +
      "max-height:none!important;overflow:visible!important;visibility:visible!important;opacity:1!important;";
    var lowCv = wrap.querySelector("#sb-g-low");
    var highCv = wrap.querySelector("#sb-g-high");
    if (lowCv) lowCv.style.cssText = "display:block!important;width:min(48vw,200px)!important;height:auto!important;max-height:none!important;";
    if (highCv) highCv.style.cssText = "display:block!important;width:min(48vw,200px)!important;height:auto!important;max-height:none!important;";
    if (!wrap.parentNode) box.appendChild(wrap);
    return wrap;
  }
  function draw(cv, psi, max, color, label) {
    if (!cv) return;
    var ctx = cv.getContext("2d");
    if (!ctx) return;
    var w = cv.width, h = cv.height;
    ctx.clearRect(0, 0, w, h);
    var cx = w / 2, cy = h / 2 + 8, r = Math.min(w, h) * 0.38;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0.75 * Math.PI, 2.25 * Math.PI);
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 18;
    ctx.stroke();
    var v = psi == null || isNaN(psi) ? 0 : Math.max(0, Math.min(psi, max));
    var ang = 0.75 * Math.PI + (v / max) * 1.5 * Math.PI;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0.75 * Math.PI, ang);
    ctx.strokeStyle = color;
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "bold 16px system-ui,sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(psi == null || isNaN(psi) ? "—" : String(Math.round(psi)), cx, cy - 4);
    ctx.font = "11px system-ui,sans-serif";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText(label, cx, cy + 16);
    if (cv.dataset.proven === "1") {
      ctx.fillStyle = "#22c55e";
      ctx.font = "bold 16px system-ui,sans-serif";
      ctx.fillText("ZERO OK", cx, cy + 36);
    }
  }
  function first(ids) {
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      var v = parsePsig(el);
      if (v != null && !isNaN(v)) return v;
    }
    return null;
  }
  var last = "";
  function tick() {
    if (!document.getElementById("sandbox-root")) return;
    if (!ensure()) return;
    var win = fromWin();
    var lo = first(["sb-ps", "g-plow", "sb-lpc"]);
    var hi = first(["sb-ph", "g-phigh", "sb-hpc"]);
    if (lo == null && win.lo != null && !isNaN(win.lo)) lo = win.lo;
    if (hi == null && win.hi != null && !isNaN(win.hi)) hi = win.hi;
    var on = running();
    var key = lo + "|" + hi + "|" + on;
    if (key === last && document.getElementById("sb-g-low").dataset.psig != null) return;
    last = key;
    var lowCv = document.getElementById("sb-g-low"), highCv = document.getElementById("sb-g-high");
    draw(lowCv, lo, 200, "#38bdf8", on ? "LOW / LPC suction" : "LOW / LPC standing");
    draw(highCv, hi, 600, "#f43f5e", on ? "HIGH / HPC head" : "HIGH / HPC standing");
    if (lowCv) lowCv.dataset.psig = lo == null ? "" : String(Math.round(lo));
    if (highCv) highCv.dataset.psig = hi == null ? "" : String(Math.round(hi));
    var chip = document.getElementById("sb-eq-chip");
    if (chip) {
      chip.style.display = on ? "none" : "block";
      if (!on && lo != null && hi != null && Math.abs(lo - hi) <= 8) {
        chip.textContent = "EQUALIZED ≠ charge — DO NOT RECOVER. Hoses OFF. HOLD BOTH dials FULL green bar until solid green 0.0 on BOTH. Then seat 4 LEFT only. Start → 2 min stable → SH/SC."; chip.style.background = "#8B0000"; chip.style.color = "#fff"; chip.style.fontWeight = "bold"; chip.style.padding = "8px 12px"; chip.style.borderRadius = "4px";
      } else if (!on) {
        chip.textContent = "STANDING — compressor off. No SH/SC until it runs.";
      }
    }
  }
  var mo = null;
  function watch() {
    var root = document.getElementById("sandbox-root");
    if (!root || typeof MutationObserver === "undefined") return;
    if (mo && mo.__root === root) return;
    if (mo) mo.disconnect();
    mo = new MutationObserver(function () { tick(); });
    mo.__root = root;
    mo.observe(root, { childList: true, subtree: true, characterData: true });
  }
  setInterval(function () { watch(); tick(); }, 250);
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t) return;
    var id = t.id || "";
    var txt = (t.textContent || "");
    if (id === "sb-run" || /start compressor|stop compressor/i.test(txt)) {
      last = "";
      setTimeout(tick, 30);
      setTimeout(tick, 200);
      setTimeout(tick, 500);
    }
  }, true);
  if (document.readyState === "complete") { watch(); tick(); }
  else window.addEventListener("load", function () { watch(); tick(); });
})();

/* v3.5.1359: stronger HOLD visual for gloves — thicker amber while holding, do not release early. Vocational only. */

/* v3.5.1296: force status always shows HOLD progress (gloves). Vocational only. */
(function(){
  var style = document.createElement('style');
  style.textContent = `
    @keyframes hold-pulse {
      0% { box-shadow: 0 0 0 4px #fbbf24; }
      50% { box-shadow: 0 0 0 12px #f59e0b; }
      100% { box-shadow: 0 0 0 4px #fbbf24; }
    }
    .holding-zero { animation: hold-pulse 0.5s ease-in-out infinite; box-shadow: 0 0 0 6px #fbbf24; }
  `;
  document.head.appendChild(style);
})();

(function () {
  "use strict";
  var holds = { low: 0, high: 0 };
  var timers = {};
  var progress = { low: 0, high: 0 };
  function statusMsg() {
    var st = document.getElementById("sb-status");
    var chip = document.getElementById("sb-eq-chip");
    if (holds.low && holds.high) {
      if (chip) chip.textContent = "BOTH ZERO PROVEN — drag 4 parts LEFT only then Start. Equalized ≠ charge. Do not recover.";
      if (st) st.textContent = "BOTH PROVEN ZERO — seat LEFT (4 parts) then Start. 2 min STABLE then SH/SC.";
      window.LTBothZeroProven = true;
      return;
    }
    window.LTBothZeroProven = false;
    var parts = [];
    if (holds.low) parts.push("LOW proven");
    else if (progress.low > 0) parts.push("HOLDING LOW — do not release early");
    if (holds.high) parts.push("HIGH proven");
    else if (progress.high > 0) parts.push("HOLDING HIGH — do not release early");
    var msg = parts.length ? parts.join(" · ") + " — HOLD FULL ~1s both dials until solid green 0.0" : "HOLD BOTH dials FULL green bar ~1s until BOTH solid green 0.0 (banner green = proven). Do NOT release early. Both must hold.";
    if (chip) chip.textContent = msg;
    if (st) st.textContent = msg;
  }
  function ensureProg(cv) {
    var id = cv.id + "-prog";
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElement("div");
      el.id = id;
      el.style.cssText = "position:absolute;bottom:-4px;left:50%;transform:translateX(-50%);background:#1e293b;color:#fef3c7;font-weight:bold;font-size:24px;padding:6px 12px;border-radius:4px;border:3px solid #fbbf24;pointer-events:none;z-index:5;min-width:90px;text-align:center;";
      el.textContent = "";
      cv.style.position = "relative";
      cv.parentNode.style.position = "relative";
      cv.parentNode.appendChild(el);
    }
    return el;
  }
  function prove(side) {
    holds[side] = 1;
    if (holds.low && holds.high) {
      var ban = document.getElementById("loto-banner");
      if (ban) {
        ban.textContent = "LOTO + ZERO PROVEN — Breaker locked. Seat 4 LEFT only then Start. Equalized ≠ charge. Do not recover.";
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
      var p = ensureProg(cv); p.textContent = "0.0 PROVEN ✓"; p.style.background = "#166534"; p.style.color = "#fff"; p.style.borderColor = "#22c55e"; p.style.fontSize = "22px";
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
        statusMsg();
        var startT = Date.now();
        var progEl = ensureProg(cv);
        progEl.style.background = "#7c2d12";
        progEl.style.color = "#fff";
        progEl.style.borderColor = "#fbbf24";
        progEl.style.fontSize = "24px";
        function tickProg() {
          if (!progress[side] || holds[side]) return;
          var elapsed = Date.now() - startT;
          var pct = Math.min(100, Math.round(elapsed / 10));
          progEl.textContent = "HOLD " + (elapsed/1000).toFixed(1) + "s — DO NOT RELEASE";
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
          progress[side] = 0;
          cv.style.opacity = "1";
          cv.classList.remove("holding-zero");
          cv.style.boxShadow = "none";
          var p = document.getElementById(cv.id + "-prog");
          if (p) p.textContent = "";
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
