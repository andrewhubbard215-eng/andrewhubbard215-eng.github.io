/* Ready status: live run timer. After 2 min STABLE call SH/SC + fingerprint. Vocational only. v44: tighter post-confirm SH/SC targets 28px for gloves. GLOVES ON confirm 96px. Vocational only. */
/*@keyframes lotoPulse{0%,100%{border-color:#f87171;box-shadow:0 0 0 0 #f87171aa;}50%{border-color:#fca5a5;box-shadow:0 0 12px 4px #f87171;}}*/

(function () {
  var style = document.createElement("style");
  style.textContent = "@keyframes lotoPulse{0%,100%{border-color:#f87171;box-shadow:0 0 0 0 #f87171aa;}50%{border-color:#fca5a5;box-shadow:0 0 14px 6px #f87171aa;}}";
  document.head.appendChild(style);

  if (window.__ltReadyStable) return;
  window.__ltReadyStable = 1;
  var startAt = 0;
  var READY_MS = 120000;

  function isRunning() {
    var b = document.getElementById("sb-run");
    return b && /stop compressor/i.test(b.textContent || "");
  }

  function fmt(ms) {
    var s = Math.floor(ms / 1000);
    var m = Math.floor(s / 60);
    s = s % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function ensureLotoBanner() {
    var root = document.getElementById("sandbox-root");
    if (!root) return null;
    var ban = document.getElementById("loto-banner");
    if (!ban) {
      ban = document.createElement("div");
      ban.id = "loto-banner";
      ban.setAttribute("role", "status");
      ban.style.cssText = "display:none;margin:8px 0;padding:16px 18px;background:#7f1d1d;color:#fef2f2;font-weight:bold;font-size:22px;line-height:1.3;border:5px solid #f87171;border-radius:6px;text-align:center;box-shadow:0 2px 8px #0008;animation:lotoPulse 1.6s ease-in-out infinite;";
      ban.textContent = "LOTO FIRST — NO TOOLS UNTIL LOCKED. Breaker OFF · LOCK ON · TAG ON. Prove OPEN (0 V or OL) before any tool or part.";
      var st = document.getElementById("sb-status");
      if (st && st.parentNode) st.parentNode.insertBefore(ban, st);
      else root.insertBefore(ban, root.firstChild);
    }
    return ban;
  }

  function ensureFeelBanner() {
    var root = document.getElementById("sandbox-root");
    if (!root) return null;
    var ban = document.getElementById("feel-lines-banner");
    if (!ban) {
      ban = document.createElement("div");
      ban.id = "feel-lines-banner";
      ban.setAttribute("role", "status");
      ban.style.cssText = "display:none;margin:8px 0;padding:16px 18px;background:#064e3b;color:#ecfdf5;font-weight:bold;font-size:22px;line-height:1.3;border:5px solid #34d399;border-radius:6px;text-align:center;box-shadow:0 2px 8px #0008;animation:sb-pulse 1.2s ease-in-out infinite;";
      ban.innerHTML = "FEEL LINES FIRST — gloved hand on the lines. Liquid warm, suction cool or sweating. BOTH HOT or BOTH COLD = STOP — do not add gas. Numbers after you feel them. Then HIT BUTTON before SH/SC. Equalized ≠ charge — DO NOT RECOVER. Parts LEFT only. Next ticket RE-PROVE ZERO." +
        '<br><button id="feel-confirm" style="margin-top:12px;min-height:96px;min-width:300px;padding:16px 24px;font-size:22px;font-weight:bold;background:#059669;color:#fff;border:4px solid #34d399;border-radius:8px;cursor:pointer;touch-action:manipulation;">GLOVES ON — Felt lines (liq warm / suc cool) — now SH/SC</button>';
      var st = document.getElementById("sb-status");
      if (st && st.parentNode) st.parentNode.insertBefore(ban, st.nextSibling);
      else root.insertBefore(ban, root.firstChild);
      var btn = ban.querySelector("#feel-confirm");
      if (btn) btn.onclick = function () {
        if (st) {
          st.textContent = "FELT LINES CONFIRMED — gloved. Liquid warm / suction cool. Now read SH/SC. Both hot or both cold = STOP. Targets: TXV SH 8-14 / SC 8-14. lowSH+highSC=overcharge · highSH+highSC=restriction · highSH+lowSC=undercharge.";
          st.style.fontSize = "28px";
          st.style.background = "#166534";
          st.style.color = "#ecfdf5";
          st.style.border = "5px solid #22c55e";
          st.style.padding = "16px";
        }
        btn.textContent = "GLOVES ON — Felt confirmed — SH/SC UNLOCKED";
        btn.style.background = "#166534";
        window.LTFeelConfirmed = true;
      };
    }
    return ban;
  }

  function tick() {
    var st = document.getElementById("sb-status");
    if (!st) return;
    var loto = ensureLotoBanner();
    var ban = ensureFeelBanner();
    if (!isRunning()) {
      startAt = 0;
      if (ban) ban.style.display = "none";
      if (loto) loto.style.display = "block";
      var cur = (st.textContent || "").toLowerCase();
      if (!cur || cur.indexOf("loop open") !== -1 || cur.indexOf("standing") !== -1 || cur.length < 40) {
        st.textContent = "Both hot or both cold = STOP — do not add gas. LOOP OPEN — PROVE ZERO: HOLD EACH dial FULL green bar ~1s (do not release early) until BOTH solid green 0.0. Banner green = proven. Then Seat 4 LEFT + Start. Equalized ≠ charge — DO NOT RECOVER. Next ticket different fault — re-prove ZERO. Parts LEFT rail only.";
        st.style.color = "#ffffff";
        st.style.fontWeight = "bold";
        st.style.background = "#1e3a8a";
        st.style.border = "4px solid #fbbf24";
        st.style.padding = "12px 14px";
        st.style.fontSize = "20px";
        st.style.lineHeight = "1.25";
        st.style.textShadow = "0 1px 2px #000";
      } else {
        st.style.color = "";
        st.style.fontWeight = "";
        st.style.background = "";
        st.style.border = "";
        st.style.padding = "";
        st.style.fontSize = "";
        st.style.textShadow = "";
      }
      return;
    }
    if (loto) loto.style.display = "none";
    if (!startAt) startAt = Date.now();
    var el = Date.now() - startAt;
    var base = "Run " + fmt(el);
    if (el >= READY_MS) {
      if (!window.LTFeelConfirmed) {
        st.textContent = base + " STABLE — FEEL LINES FIRST (TOUCH: liq warm / suc cool). HIT GLOVES ON BUTTON before any SH/SC. Both hot or both cold = STOP — do not add gas. Then SH/SC fingerprint: lowSH+highSC=overcharge · highSH+highSC=restriction · highSH+lowSC=undercharge. TXV target ~8-12 SH / 8-14 SC. No recover equalized. Prove OPEN (meter before hose). Door sticker is law — never invent OEM codes. Replace that part only — do not shotgun. Next ticket re-prove ZERO. Parts LEFT.";
        st.style.color = "#064e3b";
        st.style.fontWeight = "bold";
        st.style.background = "#d1fae5";
        st.style.border = "4px solid #059669";
        st.style.padding = "10px 12px";
        st.style.fontSize = "20px";
        st.style.textShadow = "none";
      }
      if (ban) ban.style.display = "block";
    } else {
      var left = Math.ceil((READY_MS - el) / 1000);
      st.textContent = base + " — STABLE in " + left + "s. WAIT. No numbers yet — wait STABLE then FEEL LINES with gloved hand. Both hot or both cold = STOP — do not add gas. Equalized ≠ charge — DO NOT RECOVER. Next ticket re-prove ZERO. Parts LEFT.";
      st.style.color = "#ffffff";
      st.style.fontWeight = "bold";
      st.style.background = "#1e3a8a";
      st.style.border = "5px solid #fbbf24";
      st.style.padding = "14px 16px";
      st.style.fontSize = "24px";
      st.style.lineHeight = "1.25";
      st.style.textShadow = "0 1px 2px #000";
      if (ban) ban.style.display = "none";
    }
  }

  setInterval(tick, 250);
  document.addEventListener("DOMContentLoaded", tick);
})();
