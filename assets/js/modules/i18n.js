/**
 * Internacionalización del sitio (ES / EN / PT).
 *
 * Estrategia sin dependencias:
 * - El español vive en el HTML y es el idioma por defecto.
 * - Los textos se traducen por coincidencia exacta (normalizando espacios),
 *   los bloques con marcado usan `data-i18n-html` y los atributos accesibles
 *   (aria-label, placeholder, title, alt) se traducen por valor.
 * - La preferencia se guarda en localStorage y se refleja en `?lang=`.
 * - Los módulos que generan texto dinámico usan `t()` y escuchan
 *   `languagechange` para mantenerse sincronizados.
 */

import { LANGUAGES, META, TRANSLATIONS, UI } from '../i18n/translations.js';

const STORAGE_KEY = 'ngb-language';
const DEFAULT_LANGUAGE = 'es';
const SUPPORTED_LANGUAGES = Object.keys(LANGUAGES);
const TRANSLATABLE_ATTRS = ['aria-label', 'placeholder', 'title', 'alt'];
const SKIP_SELECTOR = [
  'script',
  'style',
  'noscript',
  'svg',
  '[data-i18n-html]',
  '[data-i18n-ignore]',
  '[data-lang-option]',
  '[data-lang-current]',
].join(',');

let currentLanguage = DEFAULT_LANGUAGE;
let prepared = false;
let textNodes = [];
let attrEntries = [];
const textOriginals = new WeakMap();
const htmlOriginals = new Map();

const normalize = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

const setMeta = (attribute, name, content) => {
  const element = document.head.querySelector(`meta[${attribute}="${name}"]`);
  element?.setAttribute('content', content);
};

const readInitialLanguage = () => {
  const fromUrl = (
    new URLSearchParams(window.location.search).get('lang') || ''
  ).toLowerCase();

  if (SUPPORTED_LANGUAGES.includes(fromUrl)) {
    return fromUrl;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED_LANGUAGES.includes(stored)) {
      return stored;
    }
  } catch {
    // localStorage puede no estar disponible (modo privado, file://).
  }

  return DEFAULT_LANGUAGE;
};

const prepare = () => {
  if (prepared) {
    return;
  }

  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        const parent = node.parentElement;

        if (!parent || parent.closest(SKIP_SELECTOR)) {
          return NodeFilter.FILTER_REJECT;
        }

        return normalize(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      },
    },
  );

  while (walker.nextNode()) {
    textNodes.push(walker.currentNode);
    textOriginals.set(walker.currentNode, walker.currentNode.nodeValue);
  }

  document
    .querySelectorAll('[aria-label], [placeholder], [title], [alt]')
    .forEach((element) => {
      if (element.closest('[data-i18n-ignore]')) {
        return;
      }

      TRANSLATABLE_ATTRS.forEach((attribute) => {
        if (!element.hasAttribute(attribute)) {
          return;
        }

        const original = element.getAttribute(attribute);

        if (!normalize(original)) {
          return;
        }

        attrEntries.push({ element, attribute, original });
      });
    });

  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    htmlOriginals.set(element, element.innerHTML);
  });

  prepared = true;
};

const applyText = (language) => {
  const dictionary = TRANSLATIONS[language];

  textNodes.forEach((node) => {
    const original = textOriginals.get(node);

    if (original == null) {
      return;
    }

    if (!dictionary) {
      if (node.nodeValue !== original) {
        node.nodeValue = original;
      }
      return;
    }

    const translated = dictionary.text?.[normalize(original)];

    if (!translated) {
      if (node.nodeValue !== original) {
        node.nodeValue = original;
      }
      return;
    }

    const leading = original.match(/^\s*/)[0];
    const trailing = original.match(/\s*$/)[0];
    node.nodeValue = `${leading}${translated}${trailing}`;
  });
};

const applyHtmlBlocks = (language) => {
  const dictionary = TRANSLATIONS[language];

  htmlOriginals.forEach((original, element) => {
    const translated = dictionary?.html?.[element.dataset.i18nHtml];
    element.innerHTML = translated || original;
  });
};

const applyAttributes = (language) => {
  const dictionary = TRANSLATIONS[language];

  attrEntries.forEach(({ element, attribute, original }) => {
    const translated = dictionary?.attrs?.[normalize(original)];
    element.setAttribute(attribute, translated || original);
  });
};

const applyMeta = (language) => {
  const meta = META[language];
  const languageInfo = LANGUAGES[language];

  document.title = meta.title;
  setMeta('name', 'description', meta.description);
  setMeta('name', 'keywords', meta.keywords);
  setMeta('property', 'og:locale', languageInfo.locale);
  setMeta('property', 'og:title', meta.title);
  setMeta('property', 'og:description', meta.ogDescription);
  setMeta('property', 'og:image:alt', meta.imageAlt);
  setMeta('name', 'twitter:title', meta.title);
  setMeta('name', 'twitter:description', meta.ogDescription);
};

const updateSwitcher = (language) => {
  const languageInfo = LANGUAGES[language];

  document.documentElement.lang = languageInfo.htmlLang;
  document.documentElement.dataset.lang = language;

  document.querySelectorAll('[data-lang-current]').forEach((element) => {
    element.textContent = languageInfo.code;
  });

  document.querySelectorAll('[data-lang-option]').forEach((element) => {
    element.setAttribute(
      'aria-pressed',
      String(element.dataset.langOption === language),
    );
  });
};

const updateUrl = (language) => {
  try {
    const url = new URL(window.location.href);

    if (language === DEFAULT_LANGUAGE) {
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set('lang', language);
    }

    window.history.replaceState(null, '', url);
  } catch {
    // file:// o navegadores sin History API: la preferencia ya está guardada.
  }
};

const closeMenu = (root, { restoreFocus = false } = {}) => {
  const toggle = root.querySelector('[data-lang-toggle]');
  const menu = root.querySelector('[data-lang-menu]');

  if (!toggle || !menu || menu.hidden) {
    return;
  }

  menu.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');

  if (restoreFocus) {
    toggle.focus();
  }
};

const initSwitchers = () => {
  document.querySelectorAll('[data-lang-switch]').forEach((root) => {
    const toggle = root.querySelector('[data-lang-toggle]');
    const menu = root.querySelector('[data-lang-menu]');

    if (!toggle || !menu) {
      return;
    }

    const options = [...menu.querySelectorAll('[data-lang-option]')];

    const openMenu = () => {
      if (!menu.hidden) {
        return;
      }

      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');

      const activeOption =
        options.find(
          (option) =>
            option.dataset.langOption === currentLanguage,
        ) || options[0];

      activeOption?.focus();
    };

    toggle.addEventListener('click', () => {
      if (menu.hidden) {
        openMenu();
      } else {
        closeMenu(root, { restoreFocus: true });
      }
    });

    toggle.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        openMenu();
      }
    });

    options.forEach((option, index) => {
      option.addEventListener('click', () => {
        setLanguage(option.dataset.langOption);
        closeMenu(root, { restoreFocus: true });
      });

      option.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          options[(index + 1) % options.length].focus();
        } else if (event.key === 'ArrowUp') {
          event.preventDefault();
          options[(index - 1 + options.length) % options.length].focus();
        } else if (event.key === 'Home') {
          event.preventDefault();
          options[0].focus();
        } else if (event.key === 'End') {
          event.preventDefault();
          options[options.length - 1].focus();
        } else if (event.key === 'Escape') {
          event.preventDefault();
          closeMenu(root, { restoreFocus: true });
        } else if (event.key === 'Tab') {
          closeMenu(root);
        }
      });
    });

    document.addEventListener('click', (event) => {
      if (!menu.hidden && !root.contains(event.target)) {
        closeMenu(root);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !menu.hidden) {
        event.preventDefault();
        closeMenu(root, { restoreFocus: true });
      }
    });
  });

  // Selectores compactos sin desplegable, como el del menú móvil.
  document
    .querySelectorAll('[data-lang-option]')
    .forEach((option) => {
      if (option.closest('[data-lang-switch]')) {
        return;
      }

      option.addEventListener('click', () => {
        setLanguage(option.dataset.langOption);
      });
    });
};

export const getLanguage = () => currentLanguage;

export const t = (key, variables = {}) => {
  const dictionary = UI[currentLanguage] || UI[DEFAULT_LANGUAGE];
  const value = dictionary[key] ?? UI[DEFAULT_LANGUAGE][key] ?? '';

  return Object.entries(variables).reduce(
    (result, [name, replacement]) =>
      result.replaceAll(`{${name}}`, String(replacement)),
    value,
  );
};

export const onLanguageChange = (callback) => {
  const handler = (event) => callback(event.detail.language);
  document.addEventListener('languagechange', handler);

  return () => document.removeEventListener('languagechange', handler);
};

export function setLanguage(language, { persist = true } = {}) {
  const nextLanguage = SUPPORTED_LANGUAGES.includes(language)
    ? language
    : DEFAULT_LANGUAGE;

  currentLanguage = nextLanguage;

  prepare();
  applyText(nextLanguage);
  applyHtmlBlocks(nextLanguage);
  applyAttributes(nextLanguage);
  applyMeta(nextLanguage);
  updateSwitcher(nextLanguage);

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, nextLanguage);
    } catch {
      // Sin persistencia disponible: la traducción sigue funcionando.
    }

    updateUrl(nextLanguage);
  }

  document.dispatchEvent(
    new CustomEvent('languagechange', {
      detail: { language: nextLanguage },
    }),
  );
}

export function initI18n() {
  prepare();

  const initialLanguage = readInitialLanguage();

  // `persist: false` respeta un `?lang=` compartido sin reescribir la URL,
  // pero la elección se recuerda para las próximas visitas.
  setLanguage(initialLanguage, { persist: false });

  try {
    localStorage.setItem(STORAGE_KEY, initialLanguage);
  } catch {
    // Sin persistencia disponible: el idioma sigue funcionando en la sesión.
  }

  initSwitchers();
}
