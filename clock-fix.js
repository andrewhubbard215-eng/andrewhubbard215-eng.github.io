/* Evening SAVE — Clock In now transitions. Vocational only. Parts LEFT. No combat. Manifold + Meter schools on hub. */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    var btn = document.getElementById('btn-clock-in') || document.getElementById('btn-start');
    if (!btn) return;
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelectorAll('.screen').forEach(function(s) {
        s.classList.remove('active');
        s.classList.remove('screen-on');
      });
      var hub = document.getElementById('screen-hub');
      if (hub) {
        hub.classList.add('active');
        hub.classList.add('screen-on');
        if (!hub.querySelector('#mode-grid')) {
          hub.innerHTML = '<div id="mode-grid" class="mode-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;padding:24px;max-width:800px;margin:0 auto">' +
            '<button type="button" class="btn primary" id="go-sandbox">Sandbox DX</button>' +
            '<button type="button" class="btn" id="go-manifold">Manifold School</button>' +
            '<button type="button" class="btn" id="go-meter">Meter School</button>' +
            '<button type="button" class="btn" id="go-electrical">Electrical / Lugs</button>' +
            '<button type="button" class="btn" id="go-exam">All-Star Exam</button>' +
            '<button type="button" class="btn" id="go-service">Service calls</button>' +
            '<button type="button" class="btn" id="go-minisplit">Mini-split</button>' +
            '</div>' +
            '<p style="text-align:center;padding:12px;color:#c9b48a;font-size:14px">HUB: LOTO first. Prove ZERO both dials full green 0.0. Parts LEFT. Seat 4, Start, STABLE 2 min, FEEL LINES (liq warm / suc cool). EQUALIZED ≠ charge — DO NOT RECOVER. No combat.</p>';
          document.getElementById('go-sandbox').onclick = function() {
            document.querySelectorAll('.screen').forEach(function(s){ s.classList.remove('active','screen-on'); });
            document.getElementById('screen-sandbox').classList.add('active','screen-on');
            if (typeof window.ltStartSandbox === 'function') window.ltStartSandbox();
          };
          document.getElementById('go-manifold').onclick = function() {
            document.querySelectorAll('.screen').forEach(function(s){ s.classList.remove('active','screen-on'); });
            document.getElementById('screen-sandbox').classList.add('active','screen-on');
            if (typeof window.ltStartSandbox === 'function') window.ltStartSandbox();
            setTimeout(function() {
              var st = document.getElementById('sb-status');
              if (st) st.textContent = 'Manifold School guided: hang gauges → seat LEFT → hook blue → hook red → cap yellow → purge → start → wait → read → clamp → math → call. Needles move. Digital windows readable.';
            }, 500);
          };
          document.getElementById('go-meter').onclick = function() {
            if (window.VoltmeterSchool && typeof window.VoltmeterSchool.open === 'function') {
              window.VoltmeterSchool.open();
            } else {
              alert('Meter school loading...');
            }
          };
          document.getElementById('go-electrical').onclick = function() {
            document.querySelectorAll('.screen').forEach(function(s){ s.classList.remove('active','screen-on'); });
            document.getElementById('screen-electrical').classList.add('active','screen-on');
          };
          document.getElementById('go-exam').onclick = function() {
            document.querySelectorAll('.screen').forEach(function(s){ s.classList.remove('active','screen-on'); });
            document.getElementById('screen-exam').classList.add('active','screen-on');
          };
          document.getElementById('go-service').onclick = function() {
            document.querySelectorAll('.screen').forEach(function(s){ s.classList.remove('active','screen-on'); });
            document.getElementById('screen-service').classList.add('active','screen-on');
          };
          document.getElementById('go-minisplit').onclick = function() {
            document.querySelectorAll('.screen').forEach(function(s){ s.classList.remove('active','screen-on'); });
            document.getElementById('screen-minisplit').classList.add('active','screen-on');
          };
        }
      }
    });
  });
})();
