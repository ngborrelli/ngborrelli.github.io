# Portfolio — Nicolás G. Borrelli

Portfolio profesional y CV imprimible de **Nicolás G. Borrelli**, desarrollador
front-end con experiencia en back-end e IA aplicada al desarrollo, y AWS
Certified Cloud Practitioner. Sitio estático construido con
HTML5 semántico, SCSS modular y JavaScript nativo (ES Modules), sin frameworks
ni dependencias en tiempo de ejecución.

- **Portfolio:** `index.html`
- **CV de una página A4:** `cv.html` → `assets/cv/nicolas-g-borrelli-cv.pdf`
- **Idioma:** español por defecto, con selector **ES / EN / PT** en la cabecera
  y en el menú móvil (`lang="es"` en el HTML base)
- **Paleta:** editorial clara, sin modo oscuro
- **Tipografías:** Playfair Display + Plus Jakarta Sans, autoalojadas

---

## Requisitos

- Node.js **18 o superior** (probado con Node 24).
- npm.
- Google Chrome o Microsoft Edge **solo** para regenerar imágenes y el PDF
  (`npm run assets`). El sitio en sí no necesita navegador especial.

## Puesta en marcha

```bash
npm install
npm run start
```

`npm run start` compila el CSS y levanta el servidor local en
<http://127.0.0.1:4173/>.

Para desarrollo con recarga manual del CSS:

```bash
npm run dev:css   # compila en modo watch
npm run serve     # en otra terminal
```

## Scripts

| Script              | Qué hace                                                        |
| ------------------- | --------------------------------------------------------------- |
| `npm run build`     | Compila `main.css` (expandido) y `main.min.css` (minificado).   |
| `npm run build:css` | Solo la versión expandida, con source map.                      |
| `npm run build:css:min` | Solo la versión minificada, sin source map.                 |
| `npm run dev:css`   | Compila en modo watch mientras editás SCSS.                     |
| `npm run serve`     | Servidor estático local en el puerto `4173`.                    |
| `npm start`         | Compila y sirve el sitio.                                       |
| `npm run assets`    | Regenera OG image, favicons, iconos PWA y el PDF del CV.        |

El puerto y el host se pueden cambiar:

```bash
PORT=8080 HOST=0.0.0.0 npm run serve
```

## Estructura

```text
.
├── index.html                  # Página principal del portfolio
├── cv.html                     # CV autónomo, optimizado para impresión A4
├── package.json                # Scripts y única devDependency: sass
├── _headers                    # Cabeceras para Netlify / Cloudflare Pages
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── assets/
│   ├── css/                    # CSS compilado (main.css + main.min.css)
│   ├── cv/                     # PDF generado del CV
│   ├── fonts/                  # WOFF2 autoalojados + licencias OFL
│   ├── img/                    # OG image, favicons e iconos PWA
│   └── js/
│       ├── main.js             # Punto de entrada de los módulos
│       ├── i18n/
│       │   └── translations.js # Diccionarios EN/PT y metadatos por idioma
│       └── modules/            # Un módulo por comportamiento
├── scripts/
│   ├── serve.mjs               # Servidor estático de desarrollo
│   ├── generate-assets.mjs     # Chrome headless: imágenes + PDF
│   ├── og-card.html            # Plantilla tipográfica de la OG image
│   └── icon.html               # Plantilla de favicon / iconos PWA
└── src/scss/
    ├── main.scss               # Entrada que ordena las capas
    ├── abstracts/              # Variables, mixins, funciones
    ├── base/                   # Reset, tipografía, fuentes, movimiento
    ├── components/             # Botones, tarjetas, drawer, formularios…
    └── layout/                 # Header, hero, secciones y footer
```

### Arquitectura SCSS

El CSS se organiza por responsabilidad y se importa en este orden:

1. `abstracts` — tokens de diseño y utilidades reutilizables.
2. `base` — reset, tipografía, fuentes, movimiento y utilidades.
3. `components` — piezas independientes (botones, badges, drawer, etc.).
4. `layout` — composición de cada sección de la página.

Los tokens viven en `src/scss/abstracts/_variables.scss`. Cambiar ahí la paleta,
la escala tipográfica o los radios mantiene el resto del sistema coherente.

### JavaScript

`assets/js/main.js` inicializa módulos independientes:

- `i18n.js` — selector y aplicación de idiomas ES / EN / PT.
- `header.js` — estado del header al hacer scroll.
- `scroll-progress.js` — barra de progreso de lectura.
- `reveal.js` — aparición progresiva con `IntersectionObserver`.
- `scrollspy.js` — sección activa en la navegación.
- `navigation.js` — menú móvil accesible con focus trap y `Escape`.
- `contact-form.js` — validación, fallback `mailto:` y envío por endpoint.
- `back-to-top.js` — botón de vuelta arriba.
- `copy-email.js` — copia del email con feedback.
- `current-year.js` — año dinámico del footer.

No hay bundler: los módulos se cargan directamente con
`<script type="module">`.

## Contenido y edición

- **Secciones del portfolio:** `index.html` (`inicio`, `sobre-mi`,
  `experiencia`, `proyectos`, `habilidades`, `educacion`, `contacto`).
- **Datos de contacto:** solo se usan email, teléfono, WhatsApp y ubicación
  verificados. No se inventaron perfiles de LinkedIn ni GitHub.
- **CV:** editá `cv.html` y después regenerá el PDF con `npm run assets`.
- **Año del footer:** se calcula automáticamente.

Si agregás redes sociales reales, actualizá también el JSON-LD de `index.html`
para que los datos estructurados coincidan con el contenido visible.

## Idiomas (ES / EN / PT)

El español es el idioma fuente y el valor por defecto. El botón **Idioma** de la
cabecera abre un desplegable con Español, English y Português; el menú móvil
incluye la misma selección en formato compacto. Al elegir un idioma se traduce
todo el contenido visible, los atributos accesibles (`aria-label`,
`placeholder`, `title`, `alt`) y los metadatos (`title`, description, keywords,
Open Graph y Twitter Card). La preferencia:

- se guarda en `localStorage` bajo `ngb-language`;
- se refleja en la URL como `?lang=en` o `?lang=pt` (el español limpia el
  parámetro);
- se aplica al recargar, incluso si se abre un enlace con `?lang=`;
- se puede compartir con enlaces del tipo `https://dominio/?lang=en`.

La traducción es 100 % cliente, sin dependencias. `i18n.js` recorre los nodos de
texto y traduce por coincidencia exacta normalizando espacios. Los módulos que
generan mensajes dinámicos usan `t()` y escuchan `languagechange`, por lo que los
errores del formulario, el estado de envío y el feedback de copiar email cambian
de idioma sin recargar. El selector funciona con teclado: flechas para recorrer
opciones, `Home`/`End`, `Escape` para cerrar y devolver el foco al botón.

### Cómo mantener las traducciones

El español vive directamente en `index.html` y no necesita diccionario. Al
editar textos hay que actualizar `assets/js/i18n/translations.js`:

1. **Texto simple:** agregar la misma cadena en español como clave dentro de
   `TRANSLATIONS.en.text` y `TRANSLATIONS.pt.text`.
2. **Bloques con marcado interno** (`<strong>`, enlaces): agregar
   `data-i18n-html="clave"` al elemento y crear la entrada en `html` con el
   HTML traducido.
3. **Atributos** (`aria-label`, `placeholder`, `title`, `alt`): agregar el valor
   original como clave en `attrs`.
4. **Mensajes generados por JavaScript:** agregar la cadena en `UI` y usarla
   con `t('clave')`.
5. **Contenido que no debe traducirse:** marcarlo con `data-i18n-ignore`.

Los nombres nativos de los idiomas del selector (Español, English, Português) y
los códigos ES/EN/PT se excluyen a propósito. El CV (`cv.html` y su PDF) se
mantiene en español y no forma parte del selector. El HTML base y el JSON-LD
permanecen en español para los buscadores; el título, la descripción y las
tarjetas sociales se actualizan en el navegador al cambiar de idioma. Si se
agregan idiomas, ampliar `LANGUAGES`, `META`, `UI` y los diccionarios de
`TRANSLATIONS`, y sumar los botones correspondientes en la cabecera y el drawer.

## Formulario de contacto

El formulario está conectado a **Formspree** mediante `data-endpoint`. El módulo
valida en el cliente y envía un `POST` con `FormData`; si el endpoint falla,
muestra un mensaje de error con el email de respaldo. Sin JavaScript, el
`action` del formulario apunta al mismo endpoint de Formspree, por lo que el
envío nativo sigue funcionando.

```html
<form
  class="contact-form"
  data-contact-form
  data-endpoint="https://formspree.io/f/mwllzwzr"
  action="https://formspree.io/f/mwllzwzr"
  method="post"
>
```

El endpoint recibe un `POST` con `FormData` y debe responder con un estado
`2xx`. Funciona con Formspree, una función serverless propia o cualquier API que
acepte ese formato. Si usás otro dominio, agregalo a `connect-src` y
`form-action` en `_headers`.

> **Formspree:** la primera vez que se envía el formulario, Formspree manda un
> correo de confirmación a la casilla asociada. Hay que abrirlo y confirmar el
> formulario para que las siguientes respuestas se entreguen. Revisá también
> spam/promociones y el panel de Formspree para ver el historial de envíos.

Opciones adicionales:

- `data-recipient="otro@email.com"` — cambia el destinatario del fallback.
- Campo honeypot `company` — los bots que lo completan son descartados.
- Campo oculto `_subject` — personaliza el asunto del correo en Formspree.

El formulario incluye validación accesible, mensajes de error asociados con
`aria-describedby`, foco en el primer campo inválido, contador de caracteres y
estado `aria-busy` durante el envío.

## Assets generados

```bash
npm run assets
```

Requiere Chrome o Edge. El script busca el ejecutable en ubicaciones habituales
de Windows, macOS y Linux. Si no lo encuentra, definí la ruta:

```bash
CHROME_PATH="C:\ruta\a\chrome.exe" npm run assets
```

Genera:

| Archivo                              | Tamaño     |
| ------------------------------------ | ---------- |
| `assets/img/og-image.png`            | 1200 × 630 |
| `assets/img/favicon-32.png`          | 32 × 32    |
| `assets/img/apple-touch-icon.png`    | 180 × 180  |
| `assets/img/icon-192.png`            | 192 × 192  |
| `assets/img/icon-512.png`            | 512 × 512  |
| `assets/cv/nicolas-g-borrelli-cv.pdf`| A4, 1 página |

La OG image y los iconos se capturan desde plantillas HTML locales
(`scripts/og-card.html` y `scripts/icon.html`), de modo que son reproducibles y
no dependen de imágenes generadas por IA. El PDF se imprime desde `cv.html` con
el modo headless de Chrome.

### CV imprimible

`cv.html` es un documento independiente con estilos de impresión propios:

- Formato A4 y una sola página.
- Layout de dos columnas con `display: table` para evitar problemas de
  fragmentación de flexbox en Chrome.
- Barra de acciones oculta al imprimir.
- Tipografía y escala ajustadas para lectura en papel.

Después de editar el contenido, ejecutá `npm run assets` y verificá que el PDF
siga teniendo una página.

## Fuentes

Se autoalojan en `assets/fonts/` para privacidad y rendimiento:

- **Playfair Display** (regular e itálica, subconjuntos latin y latin-ext).
- **Plus Jakarta Sans** (subconjuntos latin y latin-ext).

Ambas se distribuyen bajo la **SIL Open Font License 1.1**. Las licencias están
incluidas en:

- `assets/fonts/OFL-Playfair-Display.txt`
- `assets/fonts/OFL-Plus-Jakarta-Sans.txt`

Solo se precargan las dos caras críticas desde `index.html`.

## SEO, accesibilidad y rendimiento

- HTML5 semántico, un único `<h1>` y jerarquía de encabezados consistente.
- `lang="es"` por defecto, con cambio accesible a EN/PT y preferencia persistente.
- Título, descripción, canonical, Open Graph, Twitter Card y JSON-LD de tipo
  `Person`.
- `robots.txt`, `sitemap.xml` y `site.webmanifest`.
- Skip link, navegación por teclado, focus visible, focus trap en el drawer y
  cierre con `Escape`.
- `prefers-reduced-motion`: se desactivan transiciones y animaciones.
- Contraste de texto ajustado a WCAG AA.
- Sin imágenes decorativas pesadas: el diseño se apoya en tipografía, bordes,
  sombras y transiciones.
- Lighthouse local: **100 / 100 / 100** en Accesibilidad, Buenas Prácticas y
  SEO.

## Despliegue

El sitio es completamente estático. Compilá antes de publicar:

```bash
npm run build
```

Luego subí la raíz del proyecto a Netlify, Cloudflare Pages, Vercel, GitHub
Pages o cualquier hosting estático.

### Dominio de publicación

El sitio se publica con GitHub Pages en **`https://ngborrelli.github.io/`**
desde la rama `main` del repositorio `ngborrelli/ngborrelli.github.io`.
Si más adelante se usa un dominio propio, hay que reemplazar la URL en:

- `index.html` — `canonical`, `og:url`, `og:image`, `twitter:image` y `url` del
  JSON-LD.
- `robots.txt` — línea `Sitemap:`.
- `sitemap.xml` — `<loc>` y, si corresponde, `<lastmod>`.
- `scripts/og-card.html` — texto visible de la tarjeta Open Graph; luego
  regenerar la imagen con `npm run assets`.

También conviene revisar la fecha de `sitemap.xml` cuando cambie el contenido.

### Cabeceras y caché

`_headers` está preparado para Netlify y Cloudflare Pages:

- CSP restrictiva con `connect-src 'self' https://formspree.io`.
- `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy` y `Permissions-Policy`.
- HTML sin caché obsoleta; fuentes e imágenes con caché larga.

Si el hosting no soporta `_headers`, configurá las mismas reglas desde su panel.
Si cambiás el endpoint del formulario, actualizá `connect-src`.

### Notas

- `cv.html` está excluido en `robots.txt`, pero sigue enlazado desde el sitio.
- El PDF y las imágenes se pueden versionar; si preferís generarlos en CI,
  ejecutá `npm run assets` antes del deploy.
- El contenido personal y el CV pertenecen a Nicolás G. Borrelli. Las
  tipografías conservan su licencia OFL.
