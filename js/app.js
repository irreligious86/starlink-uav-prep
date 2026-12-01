// Always open at the top of the page (unless a section link is in the URL).
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
(function () {
  function toTop() { if (!location.hash) window.scrollTo(0, 0); }
  toTop();
  window.addEventListener('load', toTop);
  window.addEventListener('pageshow', toTop);
})();

// Reading progress bar in the header.
(function () {
  var bar = document.querySelector('.read-progress');
  if (!bar) return;
  function update() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(100, Math.round(window.scrollY / max * 100)) : 0;
    bar.style.setProperty('--gc-value', pct + '%');
    bar.setAttribute('aria-valuenow', pct);
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

// Bottom stepper: previous / next section and current label.
(function () {
  var sections = Array.prototype.slice.call(document.querySelectorAll('main > section[id]'));
  var stepper = document.querySelector('.stepper');
  if (!sections.length || !stepper) return;
  var prev = stepper.querySelector('[data-prev]');
  var next = stepper.querySelector('[data-next]');
  var label = stepper.querySelector('[data-label]');
  var current = 0;

  function titleOf(sec) {
    var h = sec.querySelector('h2');
    return h ? h.textContent.replace(/\s+/g, ' ').trim() : sec.id;
  }
  function go(i) {
    if (i < 0 || i >= sections.length) return;
    sections[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', '#' + sections[i].id);
  }
  function render() {
    var line = window.innerHeight * 0.35;
    current = 0;
    sections.forEach(function (sec, i) {
      if (sec.getBoundingClientRect().top <= line) current = i;
    });
    label.textContent = (current + 1) + ' / ' + sections.length + ' · ' + titleOf(sections[current]);
    prev.hidden = current === 0;
    next.hidden = current === sections.length - 1;
    prev.onclick = function (e) { e.preventDefault(); go(current - 1); };
    next.onclick = function (e) { e.preventDefault(); go(current + 1); };
  }
  window.addEventListener('scroll', render, { passive: true });
  window.addEventListener('resize', render);
  render();
})();

// Table of contents closes after a choice.
(function () {
  var toc = document.querySelector('.toc');
  if (!toc) return;
  toc.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { toc.open = false; });
  });
})();

// Pre-flight checklist: remembers ticks in the browser.
(function () {
  var KEY = 'starlink-prep-checklist';
  var list = document.querySelector('[data-checklist]');
  if (!list) return;
  var boxes = Array.prototype.slice.call(list.querySelectorAll('input[type="checkbox"]'));
  var ready = document.querySelector('[data-ready]');
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(state) { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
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
})();
