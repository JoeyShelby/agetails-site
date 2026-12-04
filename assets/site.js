(function () {
  var rows = document.querySelectorAll('[data-chart-row]');
  if (!rows.length) return;

  rows.forEach(function (row) {
    var marker = row.querySelector('th span');

    function toggle() {
      var shouldOpen = row.getAttribute('aria-expanded') !== 'true';
      rows.forEach(function (other) {
        other.setAttribute('aria-expanded', 'false');
        var otherMarker = other.querySelector('th span');
        if (otherMarker) otherMarker.textContent = '+';
      });
      row.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
      if (marker) marker.textContent = shouldOpen ? '−' : '+';
    }

    row.addEventListener('click', function (event) {
      if (event.target.closest('a, button')) return;
      toggle();
    });

    row.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });
  });
})();
