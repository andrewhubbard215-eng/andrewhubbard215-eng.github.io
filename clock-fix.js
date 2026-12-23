/* Clock In fix — wires #clock-in to shop floor. Vocational only. Parts LEFT. No combat. */
(function() {
  function show(id) {
    document.querySelectorAll(".screen").forEach(function(s) {
      s.classList.remove("active");
      s.classList.remove("screen-on");
    });
    var el = document.getElementById("screen-" + id);
    if (el) {
      el.classList.add("active");
      el.classList.add("screen-on");
      el.style.display = "block";
    }
  }

  function ensureClock() {
    var active = document.querySelector(".screen.active, .screen.screen-on");
    if (!active) {
      show("clock");
    }
  }

  function paintShop() {
    var root = document.getElementById("shop-root");
    if (!root || root.querySelector("#mode-grid")) return;
    root.innerHTML = '<div id="mode-grid" class="mode-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;padding:24px;max-width:800px;margin:0 auto">' +
      '<button type="button" class="btn primary" data-mode="sandbox">Sandbox DX</button>' +
      '<button type="button" class="btn" data-mode="manifold">Manifold School</button>' +
      '<button type="button" class="btn" data-mode="meter">Meter School</button>' +
      '<button type="button" class="btn" data-mode="electrical">Electrical / Lugs</button>' +
      '<button type="button" class="btn" data-mode="exam">All-Star Exam</button>' +
      '<button type="button" class="btn" data-mode="service">Service calls</button>' +
      '<button type="button" class="btn" data-mode="minisplit">Mini-split</button>' +
      '<button type="button" class="btn" data-mode="epa608">EPA 608</button>' +
      '<button type="button" class="btn" data-mode="film">Component film</button>' +
      '<button type="button" class="btn" data-mode="shoplabs">Lab packets</button>' +
      '</div>' +
      '<p style="text-align:center;padding:12px;color:#c9b48a;font-size:14px">HUB: LOTO first. Prove ZERO both dials full green 0.0. Parts LEFT. Seat 4, Start, STABLE 2 min, FEEL LINES (liq warm / suc cool). EQUALIZED ≠ charge — DO NOT RECOVER. No combat.</p>';
    root.querySelectorAll("[data-mode]").forEach(function(btn) {
      btn.addEventListener("click", function() {
        var m = btn.getAttribute("data-mode");
        var direct = { exam: "quiz", film: "film", shoplabs: "shoplabs", epa608: "epa608", minisplit: "minisplit", service: "service" };
        if (direct[m] && typeof window.ltOpenMode === "function") {
          try { window.ltOpenMode(direct[m]); return; } catch(e) {}
        }
        if (m === "meter" && window.VoltmeterSchool && typeof window.VoltmeterSchool.open === "function") {
          try { window.VoltmeterSchool.open(); return; } catch(e) {}
        }
        if (m === "manifold" || m === "sandbox") {
          show("sandbox");
          try { if (typeof window.ltStartSandbox === "function") window.ltStartSandbox(); } catch(e) {}
          return;
        }
        if (typeof window.ltPlay === "function") {
          try { window.ltPlay(m); return; } catch(e) {}
        }
        show(m);
      });
    });
  }

  function wireClock() {
    var btn = document.getElementById("clock-in") || document.getElementById("btn-clock-in") || document.getElementById("btn-start");
    if (!btn || btn.dataset.wired === "shop") return;
    btn.dataset.wired = "shop";
    btn.addEventListener("click", function(e) {
      if (e) e.preventDefault();
      show("shop");
      paintShop();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function() { wireClock(); ensureClock(); });
  else { wireClock(); ensureClock(); }
  setTimeout(function() { wireClock(); ensureClock(); }, 500);
})();
