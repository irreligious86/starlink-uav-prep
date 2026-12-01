// Always open at the top of the page (unless a section link is in the URL).
// Stops the browser from restoring an old scroll position on reload/back.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
(function () {
  function toTop() { if (!location.hash) window.scrollTo(0, 0); }
  toTop();
  window.addEventListener('load', toTop);
  window.addEventListener('pageshow', toTop);
})();
// Pre-flight checklist: remembers ticks per browser, shows "ready" when all are done.
(function () {
  var KEY = 'starlink-prep-checklist';
  var list = document.querySelector('[data-checklist]');
  if (!list) return;
  var boxes = Array.prototype.slice.call(list.querySelectorAll('input[type="checkbox"]'));
  var ready = document.querySelector('[data-ready]');

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ }
  }
  function update() {
    var state = {};
    boxes.forEach(function (b) { state[b.dataset.id] = b.checked; });
    save(state);
    if (ready) ready.hidden = !boxes.every(function (b) { return b.checked; });
  }

  var saved = load();
  boxes.forEach(function (b) {
    b.checked = !!saved[b.dataset.id];
    b.addEventListener('change', update);
  });
  document.querySelector('[data-reset]').addEventListener('click', function () {
    boxes.forEach(function (b) { b.checked = false; });
    update();
  });
  update();

  // highlight current section in the top nav
  var links = Array.prototype.slice.call(document.querySelectorAll('.gc-nav a'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'page');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });
  }
})();
