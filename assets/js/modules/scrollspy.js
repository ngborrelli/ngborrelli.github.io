/**
 * Scrollspy accesible.
 * Marca con aria-current="location" el enlace de la sección visible.
 *
 * La línea de activación debe coincidir con el punto donde el navegador deja
 * la sección al navegar por un ancla: `scroll-padding-top` la ubica justo
 * debajo del header fijo. Si ambos valores no coinciden, el menú marca la
 * sección anterior.
 */

export function initScrollSpy() {
  const links = [...document.querySelectorAll('[data-nav-link]')];

  if (links.length === 0) {
    return;
  }

  const sections = links
    .map((link) => {
      const id = link.getAttribute('href');

      if (!id || !id.startsWith('#')) {
        return null;
      }

      return document.querySelector(id);
    })
    .filter(Boolean);

  if (sections.length === 0) {
    return;
  }

  const header = document.querySelector('[data-header]');

  // Mismo espacio que `scroll-padding-top` en _reset.scss:
  // header + 1.5rem. El +1 absorbe diferencias de redondeo subpíxel.
  const ACTIVATION_GAP = 24;
  const ROUNDING_TOLERANCE = 1;

  let offsets = [];
  let headerHeight = 0;
  let ticking = false;

  const measure = () => {
    headerHeight = header?.offsetHeight ?? 0;

    offsets = sections.map((section) => ({
      id: section.id,
      top: section.getBoundingClientRect().top + window.scrollY,
    }));
  };

  const setActive = (id) => {
    links.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${id}`;

      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const update = () => {
    if (offsets.length === 0) {
      ticking = false;
      return;
    }

    const activationLine =
      window.scrollY + headerHeight + ACTIVATION_GAP + ROUNDING_TOLERANCE;
    let activeId = offsets[0].id;

    offsets.forEach((offset) => {
      if (offset.top <= activationLine) {
        activeId = offset.id;
      }
    });

    // En el final de la página, la última sección siempre queda activa.
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 8;

    if (atBottom) {
      activeId = offsets[offsets.length - 1]?.id;
    }

    if (activeId) {
      setActive(activeId);
    }

    ticking = false;
  };

  const requestUpdate = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  const refresh = () => {
    measure();
    requestUpdate();
  };

  measure();
  update();

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', refresh);

  // Las fuentes pueden cambiar la altura de las secciones después del primer
  // render. Recalcular cuando terminan de cargar evita offsets obsoletos.
  document.fonts?.ready.then(refresh).catch(() => {});
  window.addEventListener('load', refresh, { once: true });
}
