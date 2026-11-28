/**
 * Punto de entrada de la aplicación.
 * Cada módulo tiene una única responsabilidad y se inicializa de forma aislada.
 */

import { initI18n } from './modules/i18n.js';
import { initHeader } from './modules/header.js';
import { initScrollProgress } from './modules/scroll-progress.js';
import { initReveal } from './modules/reveal.js';
import { initScrollSpy } from './modules/scrollspy.js';
import { initNavigation } from './modules/navigation.js';
import { initContactForm } from './modules/contact-form.js';
import { initBackToTop } from './modules/back-to-top.js';
import { initCopyEmail } from './modules/copy-email.js';
import { initCurrentYear } from './modules/current-year.js';

const boot = () => {
  initI18n();
  initHeader();
  initScrollProgress();
  initReveal();
  initScrollSpy();
  initNavigation();
  initContactForm();
  initBackToTop();
  initCopyEmail();
  initCurrentYear();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
