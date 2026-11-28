/**
 * Menú móvil accesible.
 * - Bloquea el scroll del documento.
 * - Mantiene el foco dentro del panel (focus trap).
 * - Cierra con Escape, backdrop, botón o al elegir un enlace.
 * - Restaura el foco al elemento que abrió el menú.
 */

import { onLanguageChange, t } from './i18n.js';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export function initNavigation() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-drawer]');
  const panel = drawer?.querySelector('[data-drawer-panel]');

  if (!toggle || !drawer || !panel) {
    return;
  }

  const closeButtons = [...drawer.querySelectorAll('[data-drawer-close]')];
  const links = [...drawer.querySelectorAll('a[href^="#"]')];
  const desktopQuery = window.matchMedia('(min-width: 64rem)');
  let lastFocusedElement = null;

  const getFocusable = () =>
    [...panel.querySelectorAll(FOCUSABLE_SELECTOR)].filter(
      (element) =>
        !element.hasAttribute('disabled') &&
        element.getAttribute('aria-hidden') !== 'true' &&
        element.offsetParent !== null,
    );

  const isOpen = () => drawer.dataset.state === 'open';

  const open = () => {
    if (isOpen()) {
      return;
    }

    lastFocusedElement = document.activeElement;
    drawer.dataset.state = 'open';
    drawer.setAttribute('aria-hidden', 'false');
    drawer.inert = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', t('navClose'));
    document.body.classList.add('is-locked');

    // Fuerza el cálculo de estilos para que `visibility: visible` ya esté
    // aplicado cuando movemos el foco (si no, focus() se ignora).
    void drawer.offsetWidth;

    // Espera al siguiente frame para que la transición no robe el foco.
    window.requestAnimationFrame(() => {
      const focusable = getFocusable();
      focusable[0]?.focus();
    });
  };

  const close = ({ restoreFocus = true } = {}) => {
    if (!isOpen()) {
      return;
    }

    drawer.dataset.state = 'closed';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.inert = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', t('navOpen'));
    document.body.classList.remove('is-locked');

    if (restoreFocus && lastFocusedElement instanceof HTMLElement) {
      lastFocusedElement.focus();
    }
  };

  toggle.addEventListener('click', () => {
    if (isOpen()) {
      close();
    } else {
      open();
    }
  });

  closeButtons.forEach((button) => {
    button.addEventListener('click', () => close());
  });

  links.forEach((link) => {
    link.addEventListener('click', () => close({ restoreFocus: false }));
  });

  document.addEventListener('keydown', (event) => {
    if (!isOpen()) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const focusable = getFocusable();

    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  // Al cambiar de idioma, el rótulo del botón debe seguir el estado del menú.
  onLanguageChange(() => {
    toggle.setAttribute(
      'aria-label',
      isOpen() ? t('navClose') : t('navOpen'),
    );
  });

  // Al pasar a escritorio, el drawer deja de tener sentido.
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) {
      close({ restoreFocus: false });
    }
  });
}
