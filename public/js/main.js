// Dashboard tabs: switch between the three FoodReach screenshots.
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var caption = document.getElementById('dash-caption');
  if (!tabs.length) return;

  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (caption) caption.textContent = tab.getAttribute('data-caption');
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); select(next); next.focus(); }
    });
  });
})();

// Copy email button: only shown where the browser supports copying.
(function () {
  var button = document.querySelector('.copy');
  if (!button || !navigator.clipboard) return;
  button.hidden = false;
  button.addEventListener('click', function () {
    navigator.clipboard.writeText(button.getAttribute('data-email')).then(function () {
      button.textContent = 'Copied ✓';
      setTimeout(function () { button.textContent = 'Copy email'; }, 2000);
    });
  });
})();
