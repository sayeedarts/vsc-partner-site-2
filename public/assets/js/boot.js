/* Blocking boot script (<1 KB): marks JS support and reduced motion before first paint */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('reduced-motion');
  }
})();
