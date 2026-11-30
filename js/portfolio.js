/* Expand-all toggle, plus open everything before printing.
   The page is fully usable without this file. */
(function () {
  'use strict';

  var items = Array.prototype.slice.call(document.querySelectorAll('details.p'));
  var btn = document.getElementById('toggleAll');
  if (!items.length || !btn) return;

  var sync = function () {
    var allOpen = items.every(function (d) { return d.open; });
    btn.textContent = allOpen ? 'Collapse all' : 'Expand all';
    btn.setAttribute('aria-expanded', String(allOpen));
  };

  btn.addEventListener('click', function () {
    var allOpen = items.every(function (d) { return d.open; });
    items.forEach(function (d) { d.open = !allOpen; });
    sync();
  });

  items.forEach(function (d) { d.addEventListener('toggle', sync); });
  sync();

  // printing a half-collapsed page loses content
  window.addEventListener('beforeprint', function () {
    items.forEach(function (d) { d.open = true; });
  });
})();
