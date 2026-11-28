/**
 * Mantiene el año del pie de página siempre actualizado.
 */

export function initCurrentYear() {
  const nodes = document.querySelectorAll('[data-current-year]');

  if (nodes.length === 0) {
    return;
  }

  const year = String(new Date().getFullYear());

  nodes.forEach((node) => {
    node.textContent = year;
  });
}
