/**
 * Aparición progresiva de bloques al entrar en el viewport.
 * Si el usuario prefiere movimiento reducido, todo se muestra de inmediato.
 */

export function initReveal() {
  const items = [...document.querySelectorAll('[data-reveal]')];

  if (items.length === 0) {
    return;
  }

  // Retrasos escalonados definidos desde el HTML.
  items.forEach((item) => {
    const delay = item.dataset.revealDelay;

    if (delay) {
      item.style.setProperty('--reveal-delay', `${delay}ms`);
    }
  });

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -6% 0px',
    },
  );

  items.forEach((item) => observer.observe(item));
}
