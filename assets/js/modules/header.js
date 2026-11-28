/**
 * Estado visual de la cabecera al hacer scroll.
 * Añade una sombra discreta cuando la página deja de estar en el inicio.
 */

export function initHeader() {
  const header = document.querySelector('[data-header]');

  if (!header) {
    return;
  }

  let ticking = false;

  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    ticking = false;
  };

  const requestUpdate = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  update();
  window.addEventListener('scroll', requestUpdate, { passive: true });
}
