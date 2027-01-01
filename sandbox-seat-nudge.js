/* Pulse LEFT rail + allow phone to scroll the parts list. Ready pulse on Start when all 4 seated. STABLE after 2 min run. */
(function(){
  if (window.__ltSeatNudge) return;
  window.__ltSeatNudge = 1;
  if (!document.getElementById("lt-pulse-style")) {
    var s = document.createElement("style");
    s.id = "lt-pulse-style";
    s.textContent = "@keyframes ltPulse{0%,100%{box-shadow:0 0 0 3px #22c55e}50%{box-shadow:0 0 0 6px #22c55e88}}";
    document.head.appendChild(s);
  }

  var runStartedAt = 0;

  function isSeated(id){
    var part = document.querySelector('#sandbox-root [data-part="'+id+'"]');
    var slot = document.querySelector('#sb-slots .sb-slot[data-slot="'+id+'"]');
    return (part && (part.classList.contains("primary") || part.getAttribute("aria-pressed") === "true")) ||
      (slot && (slot.classList.contains("filled") || slot.classList.contains("has") || slot.querySelector("img, strong")));
  }

  function railScroll(){
    var root = document.getElementById("sandbox-root");
    if (!root) return;
    var pal = root.querySelector(".sb-palette, aside.sb-palette, .parts-tray, [data-parts-tray]");
    if (pal) {
      pal.style.setProperty("overflow-y", "auto", "important");
      pal.style.setProperty("overflow-x", "hidden", "important");
      pal.style.webkitOverflowScrolling = "touch";
      pal.style.maxHeight = "100%";
      pal.style.minHeight = "0";
    }
    root.querySelectorAll("[data-part]").forEach(function(el){
      el.style.setProperty("touch-action", "pan-y", "important");
    });
  }
  railScroll();
  setInterval(railScroll, 800);

  function checkReady(){
    var run = document.getElementById("sb-run");
    if (!run) return;
    var running = /Stop compressor/i.test(run.textContent || "");
    var st = document.getElementById("sb-status");

    if (running) {
      run.style.boxShadow = "";
      run.style.animation = "";
      if (!runStartedAt) runStartedAt = Date.now();
      var elapsed = (Date.now() - runStartedAt) / 1000;
      if (st && elapsed >= 120 && !/STABLE — call SH\/SC/i.test(st.textContent || "")) {
        st.textContent = "STABLE — call SH/SC fingerprint now. Pressures settled. Equalized standing ≠ charge — DO NOT RECOVER. Parts LEFT.";
      } else if (st && elapsed < 120 && !/warming|settle|wait/i.test(st.textContent || "") && !/STABLE/i.test(st.textContent || "") && !/RUNNING/i.test(st.textContent || "")) {
        var left = Math.max(0, Math.ceil(120 - elapsed));
        st.textContent = "Running — wait " + left + "s STABLE then call SH/SC only. Equalized ≠ charge. Parts LEFT.";
      }
      return;
    }

    runStartedAt = 0;
    var all = ["compressor", "condenser", "metering", "evaporator"].every(isSeated);
    if (all) {
      run.style.boxShadow = "0 0 0 3px #22c55e";
      run.style.animation = "ltPulse 1.2s ease-in-out infinite";
      if (st && !/All 4 LEFT seated/i.test(st.textContent || "")) {
        st.textContent = "All 4 LEFT seated — tap Start compressor. Wait 2 min STABLE then call SH/SC fingerprint only. Equalized standing ≠ charge — DO NOT RECOVER. Parts LEFT.";
      }
    } else {
      run.style.boxShadow = "";
      run.style.animation = "";
    }
  }
  setInterval(checkReady, 600);

  document.addEventListener("click", function(ev){
    var run = document.getElementById("sb-run");
    if (!run || !(ev.target === run || run.contains(ev.target))) return;
    if (/Stop compressor/i.test(run.textContent || "")) {
      runStartedAt = 0;
      return;
    }
    if (!window.LTBothZeroProven) {
      ev.preventDefault();
      ev.stopPropagation();
      var st = document.getElementById("sb-status");
      if (st) st.textContent = "LOTO + PROVE ZERO first. HOLD both dials FULL green bar ~1s until solid green 0.0 on BOTH. Banner turns green. Then seat LEFT. No tools until locked.";
      var ban = document.getElementById("loto-banner");
      if (ban) ban.style.animation = "hold-pulse 0.4s 3";
      return;
    }
    var need = ["compressor", "condenser", "metering", "evaporator"].filter(function(id){ return !isSeated(id); });
    if (!need.length) {
      runStartedAt = Date.now();
      return;
    }
    need.forEach(function(id){
      var btn = document.querySelector('#sandbox-root [data-part="'+id+'"]');
      if (!btn) return;
      btn.style.outline = "3px solid #fbbf24";
      btn.style.outlineOffset = "3px";
      btn.style.boxShadow = "0 0 8px #fbbf24";
      setTimeout(function(){ btn.style.outline = ""; btn.style.outlineOffset = ""; btn.style.boxShadow = ""; }, 1200);
    });
    var st = document.getElementById("sb-status");
    if (st) st.textContent = "Don't jump the compressor. Tap LEFT rail: " + need.join(" · ") + ".";
  }, true);

  // Block seating until both dials proven ZERO
  document.addEventListener("click", function(ev){
    var seatBtn = ev.target.closest && ev.target.closest(".sb-seat, [data-part], #sb-seats button");
    if (!seatBtn || window.LTBothZeroProven) return;
    ev.preventDefault();
    ev.stopPropagation();
    var st = document.getElementById("sb-status");
    if (st) st.textContent = "PROVE ZERO both dials FULL green ~1s first (banner green). LOTO locked. Then seat LEFT only. Equalized ≠ charge.";
  }, true);
})();

// Evening fix: ensure left rail click seats by setting primary + aria-pressed
(function(){
  document.addEventListener("click", function(ev){
    var btn = ev.target.closest && ev.target.closest("[data-part]");
    if (!btn || !document.getElementById("sandbox-root") || !document.getElementById("sandbox-root").contains(btn)) return;
    btn.classList.add("primary");
    btn.setAttribute("aria-pressed", "true");
  }, true);
})();

/* v3: sticky PARTS LEFT ONLY banner for first-year phone scan in sandbox. Vocational. Gloves. No combat. */
(function(){
  function ensurePartsBanner(){
    var root = document.getElementById("sandbox-root");
    if (!root || !document.getElementById("screen-sandbox") || !document.getElementById("screen-sandbox").classList.contains("active")) return;
    var ban = document.getElementById("parts-left-banner");
    if (!ban) {
      ban = document.createElement("div");
      ban.id = "parts-left-banner";
      ban.setAttribute("role", "status");
      ban.style.cssText = "position:sticky;top:0;z-index:50;background:#166534;color:#ecfdf5;padding:14px 12px;margin:0 0 8px 0;border-radius:8px;font-size:18px;font-weight:bold;text-align:center;min-height:88px;display:flex;align-items:center;justify-content:center;line-height:1.3;box-shadow:0 2px 8px rgba(0,0,0,.4);";
      ban.textContent = "PARTS LEFT ONLY — TAP the LEFT buttons (COMP LEFT · COND LEFT · TXV LEFT · EVAP LEFT) to seat. Do not drag from right. Gloves stay on. Then HOLD ZERO both dials full green ~1s.";
      if (root.firstChild) root.insertBefore(ban, root.firstChild);
      else root.appendChild(ban);
    }
  }
  ensurePartsBanner();
  setInterval(ensurePartsBanner, 1200);
})();
