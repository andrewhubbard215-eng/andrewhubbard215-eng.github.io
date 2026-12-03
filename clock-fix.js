/* Morning shift fix — Clock In transitions to shop floor. Vocational only. */
(function() {
  document.addEventListener('DOMContentLoaded', function() {
    var btn = document.getElementById('btn-start');
    if (!btn) return;
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelectorAll('.screen').forEach(function(s) {
        s.classList.remove('active');
      });
      var hub = document.getElementById('screen-hub');
      if (hub) hub.classList.add('active');
      // Ensure mode cards visible
      var grid = document.getElementById('mode-grid');
      if (grid) grid.style.display = 'grid';
    });
  });
})();
