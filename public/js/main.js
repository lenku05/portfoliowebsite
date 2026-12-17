// One small motion: the "after" bar shortens from 47 to 32 minutes when it
// first comes into view. Without JavaScript, or with reduced motion on, the
// page simply shows the finished bars.
(function () {
  var scale = document.querySelector('.scale');
  if (!scale || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  scale.classList.add('anim');
  var seen = new IntersectionObserver(function (entries) {
    if (entries.some(function (e) { return e.isIntersecting; })) {
      scale.classList.add('seen');
      seen.disconnect();
    }
  }, { threshold: 0.6 });
  seen.observe(scale);
})();
