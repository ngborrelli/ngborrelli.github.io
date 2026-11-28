/**
 * Botón flotante para volver al inicio.
 * Respeta la preferencia de movimiento reducido.
 */

export function initBackToTop() {
  const button = document.querySelector('[data-back-to-top]');

  if (!button) {
    return;
  }

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  let ticking = false;

  const update = () => {
    button.classList.toggle('is-visible', window.scrollY > 640);
    ticking = false;
  };

  const requestUpdate = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  button.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  });

  update();
  window.addEventListener('scroll', requestUpdate, { passive: true });
}
