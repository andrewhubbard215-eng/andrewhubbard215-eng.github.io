/* LOTO lock enforcement — no tools/seat until locked. Vocational only. Toggle for next ticket. Buttons 88px for gloves. v15: re-add button after sandbox root wipe so RED LOCK stays tappable on DX. Pulse when unlocked. Door sticker is law. */
(function () {
  "use strict";
  window.ltLotoLocked = sessionStorage.getItem("ltLoto") === "1";
  function setLocked(on) {
    window.ltLotoLocked = !!on;
    sessionStorage.setItem("ltLoto", on ? "1" : "0");
    var btn = document.getElementById("lt-loto-btn");
    if (btn) {
      btn.textContent = on ? "LOTO LOCKED" : "LOCK LOTO";
      btn.style.background = on ? "#16a34a" : "#dc2626"; if (on) btn.classList.remove("loto-pulse"); else btn.classList.add("loto-pulse");
    }
    if (on && navigator.vibrate) { try { navigator.vibrate(40); } catch (_) {} }
    var st = document.getElementById("sb-status");
    if (st) {
      st.textContent = on
        ? "LOTO LOCKED. NEXT NOW: METER outdoor 24V R-C / Y (prove 24V or 0V) BEFORE any hose. Then HOLD both dials FULL green ~1s until BOTH solid green 0.0 (early release resets BOTH). Seat LEFT only. Gloves stay on. Door sticker is law."
        : "1. TAP RED LOCK LOTO now (breaker OFF + lock + tag). No tools until locked. 2. Then METER outdoor 24V R-C/Y BEFORE any hose. Gloves stay on. Thumb on bar. Door sticker is law.";
      st.style.display = "block";
    }
  }
  function ensureStatus() {
    var st = document.getElementById("sb-status");
    if (!st) {
      st = document.createElement("div");
      st.id = "sb-status";
      st.style.cssText = "position:fixed;bottom:8px;left:8px;right:8px;z-index:9998;background:#1e293b;color:#fff;padding:14px 16px;border-radius:8px;font-size:20px;font-weight:bold;min-height:72px;box-shadow:0 -2px 12px rgba(0,0,0,.5);text-align:center;line-height:1.35;";
      document.body.appendChild(st);
    }
    return st;
  }
  function addLotoBtn() {
    if (document.getElementById("lt-loto-btn")) return;
    var btn = document.createElement("button");
    btn.id = "lt-loto-btn";
    btn.type = "button";
    btn.textContent = window.ltLotoLocked ? "LOTO LOCKED" : "LOCK LOTO";
    btn.style.cssText = "position:fixed;top:70px;right:8px;z-index:9999;background:" + (window.ltLotoLocked ? "#16a34a" : "#dc2626") + ";color:#fff;border:none;padding:16px 20px;font-size:18px;font-weight:bold;border-radius:10px;min-width:88px;min-height:88px;box-shadow:0 4px 12px rgba(0,0,0,.5);"; if (!window.ltLotoLocked) btn.classList.add("loto-pulse");
    btn.onclick = function () { setLocked(!window.ltLotoLocked); };
    document.body.appendChild(btn);
    // RE-PROVE helper
    if (!document.getElementById("lt-reprove-btn")) {
      var rp = document.createElement("button");
      rp.id = "lt-reprove-btn";
      rp.type = "button";
      rp.textContent = "RE-PROVE\nZERO";
      rp.style.cssText = "position:fixed;top:158px;right:8px;z-index:9999;background:#1e40af;color:#fff;border:none;padding:14px 16px;font-size:18px;font-weight:bold;border-radius:10px;min-width:88px;min-height:88px;box-shadow:0 4px 12px rgba(0,0,0,.5);";
      rp.onclick = function () {
        var st = ensureStatus();
        var msg = "RE-PROVE ZERO (gloves on): HOLD both dials FULL green ~1s until BOTH solid green 0.0. Release early = start over. Both hold. METER 24V before hose. Then seat LEFT. After STABLE: gloved hand first on lines. Door sticker is law.";
        if (!window.ltLotoLocked) msg = "LOTO FIRST — lock power, then " + msg;
        st.textContent = msg;
        st.style.display = "block";
      };
      document.body.appendChild(rp);
    }
    ensureStatus();
  }
  function guardSeats(ev) {
    if (window.ltLotoLocked) return;
    var t = ev.target;
    if (!t || !t.closest) return;
    var seat = t.closest(".sb-seat, [data-seat], #sb-run, #sb-seats button, .sb-toolbar button");
    if (!seat && t.closest("#sandbox-root") && t.tagName === "BUTTON" && /Seat|Start|COMP|COND|TXV|EVAP|Healthy|Leak/i.test(t.textContent || "")) {
      seat = t;
    }
    if (seat) {
      ev.preventDefault();
      ev.stopPropagation();
      var st = ensureStatus();
      st.textContent = "LOTO FIRST — lock power before tools or seat. Tap LOCK LOTO. Meter 24V before hose. Gloves on. Door sticker is law.";
      st.style.display = "block";
    }
  }
  function init() {
    addLotoBtn();
    document.addEventListener("click", guardSeats, true);
    if (window.ltLotoLocked) setLocked(true);
    else {
      var st = ensureStatus();
      st.textContent = "1. TAP RED LOCK LOTO now (breaker OFF + lock + tag). No tools until locked. 2. Then METER outdoor 24V R-C/Y BEFORE any hose. Gloves stay on. Thumb on bar. Door sticker is law.";
      st.style.display = "block";
    }
    // Re-add if sandbox wipe removes it
    setInterval(addLotoBtn, 800);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
