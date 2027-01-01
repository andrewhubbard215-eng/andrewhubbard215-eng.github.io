/* Shop floor return — v3.5.1395. The floor screen is #screen-shop; this build has no #screen-hub.
   "Shop floor" exits call goHub (ltGoHub / ltPlay("hub")), which clears every .screen and then
   activates #screen-hub. With no #screen-hub that leaves a black page with nothing to tap.
   Fix: if goHub left no screen active, show #screen-shop. No-op when any screen is active. */
(function () {
  "use strict";
  function rescue() {
    if (document.querySelector(".screen.active, .screen.screen-on")) return;
    if (document.getElementById("screen-hub")) return;
    var shop = document.getElementById("screen-shop");
    if (!shop) return;
    shop.classList.add("active");
    shop.classList.add("screen-on");
  }
  function wrapHub() {
    var fn = window.ltGoHub;
    if (typeof fn !== "function" || fn.__ltShopReturn) return;
    var wrapped = function () {
      var r = fn.apply(this, arguments);
      rescue();
      return r;
    };
    wrapped.__ltShopReturn = true;
    window.ltGoHub = wrapped;
  }
  function wrapPlay(name) {
    var fn = window[name];
    if (typeof fn !== "function" || fn.__ltShopReturn) return;
    var wrapped = function (mode) {
      var r = fn.apply(this, arguments);
      if (mode === "hub") rescue();
      return r;
    };
    wrapped.__ltShopReturn = true;
    window[name] = wrapped;
  }
  function wrapAll() {
    wrapHub();
    wrapPlay("ltPlay");
    wrapPlay("ltPlayGo");
  }
  /* Capture phase, before the close-hub handler in clock-in-fix runs; rescue after it ran. */
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest
      ? e.target.closest("#el-hub, #el-locker-close, #el-prove-close, #el-soo-close, [data-lt-close-hub], button, a")
      : null;
    if (!t) return;
    var isClose = t.matches("#el-hub, #el-locker-close, #el-prove-close, #el-soo-close, [data-lt-close-hub]");
    if (!isClose && (t.textContent || "").trim() !== "Shop floor") return;
    setTimeout(rescue, 0);
    setTimeout(rescue, 60);
  }, true);
  wrapAll();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wrapAll);
  window.addEventListener("load", wrapAll);
  setInterval(wrapAll, 1000);
})();
