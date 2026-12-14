const lpMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !lpMotionPreference.matches) {
  const lpTargets = document.querySelectorAll('.lp-reveal');
  const lpObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      lpObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });
  lpTargets.forEach(target => lpObserver.observe(target));
  document.documentElement.classList.add('lp-motion-ready');
  lpMotionPreference.addEventListener('change', event => {
    if (event.matches) {
      document.documentElement.classList.remove('lp-motion-ready');
      lpObserver.disconnect();
    }
  });
}
