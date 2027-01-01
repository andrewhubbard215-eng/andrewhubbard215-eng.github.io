/* route-ticket-gauges.js — ensure bay seats on service calls. Vocational only. Parts LEFT. No combat. */
(function () {
  "use strict";
  function ensureBay() {
    var root = document.getElementById("service-root") || document.getElementById("screen-service");
    if (!root) return null;
    var host = document.getElementById("svc-system-host");
    if (!host) {
      host = document.createElement("div");
      host.id = "svc-system-host";
      host.style.cssText = "position:relative;min-height:40vh;flex:1;overflow:auto;background:#0f172a;border-top:1px solid #3a2f22;";
      root.appendChild(host);
    }
    return host;
  }
  window.ltHookTicketGauges = function () {
    var host = ensureBay();
    if (!host) return;
    // Prefer existing sandbox if already built
    var bay = document.getElementById("sandbox-root");
    if (bay && bay.parentNode !== host) {
      host.innerHTML = "";
      host.appendChild(bay);
    }
    // Trigger sandbox start if needed
    if (typeof window.ltStartSandbox === "function") {
      try { window.ltStartSandbox(); } catch (e) {}
    } else if (typeof window.ltPlay === "function") {
      try { window.ltPlay("sandbox"); } catch (e) {}
    }
    // Park screen
    var svc = document.getElementById("screen-service");
    if (svc) {
      document.querySelectorAll(".screen").forEach(function (s) {
        s.classList.remove("active");
        s.classList.remove("screen-on");
      });
      svc.classList.add("active");
      svc.classList.add("screen-on");
    }
  };
  // Boot check
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureBay);
  } else {
    ensureBay();
  }
})();
