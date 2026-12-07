const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  nav.classList.toggle('is-open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'メニューを開く');
  nav.classList.remove('is-open');
}));

const header = document.querySelector('.site-header');
const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const revealTargets = document.querySelectorAll([
    '.hero-copy', '.hero-art',
    '.content-section .section-heading', '.about-body',
    '.profile-photo', '.profile-copy',
    '.service-card', '.work-card',
    '.contact-heading', '.contact-panel'
  ].join(', '));

  revealTargets.forEach(element => {
    element.setAttribute('data-reveal', '');
  });
  document.querySelectorAll('.service-card, .work-card').forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${(index % 4) * 50}ms`);
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });

  revealTargets.forEach(element => observer.observe(element));
  document.documentElement.classList.add('motion-ready');

  motionPreference.addEventListener('change', event => {
    if (event.matches) {
      document.documentElement.classList.remove('motion-ready');
      observer.disconnect();
    }
  });
}
