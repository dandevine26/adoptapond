(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.querySelector('span').textContent = open ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.querySelector('span').textContent = 'Menu';
      }
    });
  }
  var gallery = document.querySelector('[data-lightbox]');
  var box = document.querySelector('.lightbox');
  if (gallery && box) {
    var big = box.querySelector('img');
    gallery.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a) return;
      e.preventDefault();
      big.src = a.href;
      big.alt = a.querySelector('img').alt;
      box.classList.add('open');
      box.querySelector('button').focus();
    });
    var close = function () { box.classList.remove('open'); big.src = ''; };
    box.addEventListener('click', function (e) { if (e.target !== big) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
})();
