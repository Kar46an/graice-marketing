// grAIce investor deck: scaling, keyboard/click navigation, #n deep links,
// page numbers. Print (Ctrl+P → PDF) outputs one slide per page.
(function () {
  var root = document.documentElement;
  root.setAttribute('data-theme', root.getAttribute('data-theme') || 'dark');

  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var total = slides.length;
  var cur = 0;

  var bar = document.createElement('div');
  bar.className = 'progress';
  document.body.appendChild(bar);
  var hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = '← → / пробел — листать · F — полный экран · Ctrl+P — PDF';
  document.body.appendChild(hint);

  slides.forEach(function (s, i) {
    var num = s.querySelector('.slide-foot .num');
    if (num) num.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
  });

  function fit() {
    var k = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    var x = (window.innerWidth - 1920 * k) / 2;
    var y = (window.innerHeight - 1080 * k) / 2;
    slides.forEach(function (s) {
      s.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + k + ')';
    });
  }

  function show(i) {
    cur = Math.max(0, Math.min(total - 1, i));
    slides.forEach(function (s, j) { s.classList.toggle('active', j === cur); });
    bar.style.width = ((cur + 1) / total * 100) + '%';
    if (location.hash !== '#' + (cur + 1)) history.replaceState(null, '', '#' + (cur + 1));
  }

  document.addEventListener('keydown', function (e) {
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].indexOf(e.key) >= 0) { e.preventDefault(); show(cur + 1); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].indexOf(e.key) >= 0) { e.preventDefault(); show(cur - 1); }
    else if (e.key === 'Home') show(0);
    else if (e.key === 'End') show(total - 1);
    else if (e.key === 'f' || e.key === 'F') {
      if (document.fullscreenElement) document.exitFullscreen(); else root.requestFullscreen();
    }
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest('a')) return;
    show(e.clientX > window.innerWidth / 3 ? cur + 1 : cur - 1);
  });

  window.addEventListener('resize', fit);
  fit();
  show((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
