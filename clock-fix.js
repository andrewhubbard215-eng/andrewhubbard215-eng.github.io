/* Clock In fix — wires #clock-in to shop floor. Vocational only. Parts LEFT. No combat. */
(function() {
  function ensureShopShell() {
    var app = document.getElementById("app") || document.body;
    if (!document.getElementById("screen-shop")) {
      var sec = document.createElement("section");
      sec.id = "screen-shop";
      sec.className = "screen";
      sec.innerHTML = '<div id="shop-root"></div>';
      app.appendChild(sec);
    }
  }

  function show(id) {
    ensureShopShell();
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
    ensureShopShell();
    var root = document.getElementById("shop-root");
    if (!root || root.querySelector("#mode-grid")) return;
    root.innerHTML = '<div id="mode-grid" class="mode-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;padding:24px;max-width:800px;margin:0 auto">' +
      '<button type="button" class="btn primary" data-mode="sandbox" style="min-height:88px">Sandbox DX</button>' +
      '<button type="button" class="btn" data-mode="manifold" style="min-height:88px">Manifold School</button>' +
      '<button type="button" class="btn" data-mode="meter" style="min-height:88px">Meter School</button>' +
      '<button type="button" class="btn" data-mode="electrical" style="min-height:88px">Electrical / Lugs</button>' +
      '<button type="button" class="btn" data-mode="exam" style="min-height:88px">All-Star Exam</button>' +
      '<button type="button" class="btn" data-mode="service" style="min-height:88px">Service calls</button>' +
      '<button type="button" class="btn" data-mode="minisplit" style="min-height:88px">Mini-split</button>' +
      '<button type="button" class="btn" data-mode="epa608" style="min-height:88px">EPA 608</button>' +
      '<button type="button" class="btn" data-mode="film" style="min-height:88px">Component film</button>' +
      '<button type="button" class="btn" data-mode="shoplabs" style="min-height:88px">Lab packets</button>' +
      '</div>' +
      '<p style="text-align:center;padding:12px;color:#c9b48a;font-size:14px">HUB: LOTO first. Prove ZERO both dials full green 0.0. Parts LEFT. Seat 4, Start, STABLE 2 min, FEEL LINES (liq warm / suc cool). EQUALIZED ≠ charge — DO NOT RECOVER. On float: CLEAR PAN FIRST then re-prove. No combat.</p>';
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
        if (m === "manifold" && typeof window.ltOpenMode === "function") {
          try { window.ltOpenMode("manifold"); return; } catch(e) {}
        }
        if (m === "sandbox") {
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
