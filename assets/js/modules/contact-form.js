/**
 * Formulario de contacto sin dependencias.
 *
 * Comportamiento:
 * 1. Valida en el cliente con mensajes accesibles.
 * 2. Si el formulario tiene data-endpoint, envía por fetch (Formspree, Netlify,
 *    API propia, etc.).
 * 3. Si no hay endpoint, compone un mailto con todos los datos para que el
 *    mensaje nunca se pierda en un sitio estático.
 */

import { onLanguageChange, t } from './i18n.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DEFAULT_RECIPIENT = 'nicolasgborrelli@gmail.com';

export function initContactForm() {
  const form = document.querySelector('[data-contact-form]');

  if (!form) {
    return;
  }

  // La validación nativa queda como fallback sin JavaScript; con JS usamos
  // mensajes propios, consistentes y accesibles.
  form.noValidate = true;

  const status = form.querySelector('[data-form-status]');
  const submitButton = form.querySelector('[type="submit"]');
  const messageField = form.querySelector('#message');
  const counter = form.querySelector('[data-char-count]');
  const maxLength = Number(messageField?.getAttribute('maxlength')) || 1200;
  const fields = [...form.querySelectorAll('[data-validate]')];
  const endpoint = form.dataset.endpoint?.trim() || '';
  const recipient = form.dataset.recipient?.trim() || DEFAULT_RECIPIENT;

  // Guardamos la clave del mensaje (no el texto) para poder regenerarlo en
  // otro idioma sin perder el estado del envío.
  let statusKey = null;
  let statusVariables = {};
  let statusType = 'success';

  const renderStatus = () => {
    if (!status) {
      return;
    }

    status.textContent = statusKey ? t(statusKey, statusVariables) : '';
    status.classList.toggle('is-error', statusType === 'error');
  };

  const setStatus = (key, variables = {}, type = 'success') => {
    statusKey = key;
    statusVariables = variables;
    statusType = type;
    renderStatus();
  };

  const setFieldError = (field, message) => {
    const wrapper = field.closest('.field');
    const error = wrapper?.querySelector('.field__error');

    if (!wrapper) {
      return;
    }

    wrapper.classList.toggle('is-invalid', Boolean(message));
    field.setAttribute('aria-invalid', message ? 'true' : 'false');

    if (error) {
      error.textContent = message;
    }
  };

  const validateField = (field) => {
    const value = field.value.trim();
    const type = field.dataset.validate;
    let error = '';

    if (field.required && value.length === 0) {
      error = t('formRequired');
    } else if (type === 'name' && value.length > 0 && value.length < 2) {
      error = t('formName');
    } else if (type === 'email' && value.length > 0 && !EMAIL_PATTERN.test(value)) {
      error = t('formEmail');
    } else if (type === 'message' && value.length > 0 && value.length < 10) {
      error = t('formMessage');
    }

    setFieldError(field, error);
    return error === '';
  };

  const updateCounter = () => {
    if (!messageField || !counter) {
      return;
    }

    counter.textContent = `${messageField.value.length} / ${maxLength}`;
  };

  const resetFieldState = (field) => {
    if (field.value.trim().length > 0) {
      validateField(field);
    } else {
      setFieldError(field, '');
    }
  };

  fields.forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => resetFieldState(field));
  });

  messageField?.addEventListener('input', updateCounter);
  updateCounter();

  // Los mensajes ya visibles se regeneran al cambiar de idioma.
  onLanguageChange(() => {
    fields.forEach((field) => {
      if (field.getAttribute('aria-invalid') === 'true') {
        validateField(field);
      }
    });

    renderStatus();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus(null);

    // Honeypot: si un bot lo completa, se descarta sin dar pistas.
    const honeypot = form.querySelector('[name="company"]');

    if (honeypot && honeypot.value.trim() !== '') {
      return;
    }

    const validity = fields.map((field) => validateField(field));
    const firstInvalid = fields[validity.indexOf(false)];

    if (validity.includes(false)) {
      setStatus('formSummary', {}, 'error');
      firstInvalid?.focus();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const subject = String(data.get('subject') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!endpoint) {
      const mailSubject = encodeURIComponent(
        `[Portfolio] ${subject} — ${name}`,
      );
      const mailBody = encodeURIComponent(
        [
          `Nombre: ${name}`,
          `Email: ${email}`,
          `Motivo: ${subject}`,
          '',
          message,
        ].join('\n'),
      );

      window.location.href = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;
      setStatus('formMailto', { email: recipient });
      return;
    }

    submitButton?.setAttribute('disabled', '');
    form.setAttribute('aria-busy', 'true');
    setStatus('formSending');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      form.reset();
      updateCounter();
      fields.forEach((field) => setFieldError(field, ''));
      setStatus('formSuccess');
    } catch (error) {
      setStatus('formError', { email: recipient }, 'error');
    } finally {
      submitButton?.removeAttribute('disabled');
      form.removeAttribute('aria-busy');
    }
  });
}
