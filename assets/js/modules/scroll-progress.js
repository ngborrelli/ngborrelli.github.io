/**
 * Barra de progreso de lectura.
 * Se actualiza con requestAnimationFrame para no bloquear el hilo principal.
 */

export function initScrollProgress() {
  const bar = document.querySelector('[data-scroll-progress]');

  if (!bar) {
    return;
  }

  let ticking = false;

  const update = () => {
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    const clamped = Math.min(Math.max(progress, 0), 1);

    bar.style.transform = `scaleX(${clamped})`;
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
  window.addEventListener('resize', requestUpdate, { passive: true });
}
