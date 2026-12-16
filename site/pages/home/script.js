/* Locations filter: close the department dropdown on Escape or an outside click. */
(function () {
  var dd = document.querySelector('.lx__dd');
  if (!dd) return;
  document.addEventListener('click', function (e) { if (dd.open && !dd.contains(e.target)) dd.open = false; });
  dd.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && dd.open) { dd.open = false; var s = dd.querySelector('summary'); if (s) s.focus(); }
  });
})();
