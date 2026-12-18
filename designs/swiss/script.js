
(function () {
  var root = document.documentElement;
  var bar = document.querySelector('.progress i');
  var hs = document.querySelector('[data-hs]');
  var mq = window.matchMedia('(min-width:900px) and (prefers-reduced-motion: no-preference)');
  var ticking = false;
  function update() {
    ticking = false;
    var max = root.scrollHeight - window.innerHeight;
    if (bar && mq.matches && max > 0) bar.style.transform = 'scaleX(' + Math.min(1, window.scrollY / max) + ')';
    if (hs) {
      if (mq.matches) {
        var r = hs.getBoundingClientRect();
        var pin = hs.querySelector('.hs-pin');
        var hh = pin ? (parseFloat(getComputedStyle(pin).top) || 0) : 0;
        var span = hs.offsetHeight - window.innerHeight + hh;
        var p = Math.max(0, Math.min(1, (hh - r.top) / span));
        hs.style.setProperty('--p', p.toFixed(4));
        var n = hs.querySelector('.hs-n');
        if (n) n.textContent = ['A', 'B', 'C'][Math.min(2, Math.round(p * 2))] + ' / C';
      } else hs.style.removeProperty('--p');
    }
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req);
  if (mq.addEventListener) mq.addEventListener('change', req);
  update();
})();
