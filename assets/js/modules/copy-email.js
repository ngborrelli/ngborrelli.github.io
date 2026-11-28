/**
 * Copia el email al portapapeles con fallback para navegadores antiguos.
 * Los rótulos se resuelven con `t()` para respetar el idioma activo.
 */

import { onLanguageChange, t } from './i18n.js';

export function initCopyEmail() {
  const button = document.querySelector('[data-copy-email]');

  if (!button) {
    return;
  }

  const label = button.querySelector('[data-copy-label]');
  const value = button.dataset.copyValue || '';
  let resetTimer = 0;
  let showingFeedback = false;
  let feedbackSuccess = false;

  const idleLabel = () => {
    if (label) {
      label.textContent = t('copy');
    }
  };

  const showFeedback = (success) => {
    if (!label) {
      return;
    }

    showingFeedback = true;
    feedbackSuccess = success;
    label.textContent = success ? t('copied') : t('copyError');
    button.classList.toggle('is-copied', success);
    window.clearTimeout(resetTimer);

    resetTimer = window.setTimeout(() => {
      showingFeedback = false;
      idleLabel();
      button.classList.remove('is-copied');
    }, 2400);
  };

  const fallbackCopy = () => {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();

    try {
      const copied = document.execCommand('copy');
      showFeedback(copied);
    } catch (error) {
      showFeedback(false);
    } finally {
      textarea.remove();
    }
  };

  button.addEventListener('click', async () => {
    if (!value) {
      return;
    }

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        showFeedback(true);
        return;
      } catch (error) {
        fallbackCopy();
        return;
      }
    }

    fallbackCopy();
  });

  onLanguageChange(() => {
    if (!label) {
      return;
    }

    if (showingFeedback) {
      label.textContent = feedbackSuccess ? t('copied') : t('copyError');
      return;
    }

    idleLabel();
  });
}
