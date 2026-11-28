/**
 * Generación de assets rasterizados y del CV en PDF.
 *
 * Requiere Google Chrome (o Microsoft Edge) instalado. No usa dependencias
 * externas: aprovecha el modo headless para capturar HTML local.
 *
 * Uso:
 *   npm run assets
 *   CHROME_PATH="C:\ruta\a\chrome.exe" npm run assets
 *
 * Genera:
 *   assets/img/og-image.png          1200 × 630
 *   assets/img/favicon-32.png          32 × 32
 *   assets/img/apple-touch-icon.png   180 × 180
 *   assets/img/icon-192.png           192 × 192
 *   assets/img/icon-512.png           512 × 512
 *   assets/cv/nicolas-g-borrelli-cv.pdf
 */

import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const IMG_DIR = join(ROOT, 'assets', 'img');
const CV_DIR = join(ROOT, 'assets', 'cv');

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  process.env.LOCALAPPDATA
    ? join(process.env.LOCALAPPDATA, 'Google', 'Chrome', 'Application', 'chrome.exe')
    : null,
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

const findBrowser = () => {
  const match = CHROME_CANDIDATES.find((candidate) => existsSync(candidate));

  if (!match) {
    throw new Error(
      [
        'No se encontró Chrome ni Edge.',
        'Instalá Google Chrome o definí la variable CHROME_PATH con la ruta al ejecutable.',
      ].join('\n'),
    );
  }

  return match;
};

const runBrowser = (browser, profileDir, args, label) =>
  new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(
      browser,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--mute-audio',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-extensions',
        '--disable-background-networking',
        '--disable-component-update',
        '--disable-sync',
        '--metrics-recording-only',
        '--allow-file-access-from-files',
        '--font-render-hinting=none',
        `--user-data-dir=${profileDir}`,
        ...args,
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] },
    );

    let stderr = '';
    child.stderr.setEncoding('utf8');
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
    });

    const timer = setTimeout(() => {
      child.kill('SIGKILL');
      rejectPromise(new Error(`${label}: Chrome excedió el tiempo de espera.`));
    }, 90_000);

    child.on('error', (error) => {
      clearTimeout(timer);
      rejectPromise(error);
    });

    child.on('close', (code) => {
      clearTimeout(timer);

      if (code !== 0) {
        rejectPromise(
          new Error(`${label}: Chrome terminó con código ${code}.\n${stderr.trim()}`),
        );
        return;
      }

      resolvePromise();
    });
  });

const screenshot = async (browser, profileDir, page, output, width, height, extra = []) => {
  const pageUrl = page.startsWith('file:') ? page : pathToFileURL(page).href;

  await runBrowser(
    browser,
    profileDir,
    [
      '--window-size=' + width + ',' + height,
      '--force-device-scale-factor=1',
      '--virtual-time-budget=6000',
      '--run-all-compositor-stages-before-draw',
      '--screenshot=' + output,
      ...extra,
      pageUrl,
    ],
    `Captura ${width}×${height}`,
  );
};

const printPdf = async (browser, profileDir, page, output) => {
  await runBrowser(
    browser,
    profileDir,
    [
      '--no-pdf-header-footer',
      '--print-to-pdf=' + output,
      '--print-to-pdf-no-header',
      '--virtual-time-budget=10000',
      '--run-all-compositor-stages-before-draw',
      pathToFileURL(page).href,
    ],
    'Exportación a PDF',
  );
};

const pngDimensions = async (file) => {
  const buffer = await readFile(file);

  if (buffer.length < 24 || buffer.toString('ascii', 1, 4) !== 'PNG') {
    throw new Error(`El archivo ${file} no es un PNG válido.`);
  }

  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
    bytes: buffer.length,
  };
};

const assertDimensions = async (file, width, height) => {
  const info = await pngDimensions(file);

  if (info.width !== width || info.height !== height) {
    throw new Error(
      `${file}: se esperaban ${width}×${height} y se obtuvieron ${info.width}×${info.height}.`,
    );
  }

  return info;
};

const formatBytes = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

const main = async () => {
  const browser = findBrowser();
  const profileDir = await mkdtemp(join(tmpdir(), 'portfolio-chrome-'));

  console.log(`\n  Navegador: ${browser}`);
  console.log(`  Perfil temporal: ${profileDir}\n`);

  try {
    await mkdir(IMG_DIR, { recursive: true });
    await mkdir(CV_DIR, { recursive: true });

    const ogPage = join(ROOT, 'scripts', 'og-card.html');
    const iconPage = join(ROOT, 'scripts', 'icon.html');
    const iconUrl = (query = '') => pathToFileURL(iconPage).href + query;
    const cvPage = join(ROOT, 'cv.html');

    // Open Graph: fondo opaco y tamaño exacto que consumen LinkedIn/WhatsApp.
    const ogFile = join(IMG_DIR, 'og-image.png');
    await screenshot(browser, profileDir, ogPage, ogFile, 1200, 630);
    const og = await assertDimensions(ogFile, 1200, 630);
    console.log(`  ✓ og-image.png                ${og.width}×${og.height}  ${formatBytes(og.bytes)}`);

    // Favicon PNG: esquinas transparentes.
    const faviconFile = join(IMG_DIR, 'favicon-32.png');
    await screenshot(browser, profileDir, iconUrl(), faviconFile, 32, 32, [
      '--default-background-color=00000000',
    ]);
    const favicon = await assertDimensions(faviconFile, 32, 32);
    console.log(`  ✓ favicon-32.png              ${favicon.width}×${favicon.height}  ${formatBytes(favicon.bytes)}`);

    // Apple touch icon: iOS prefiere fondo opaco y sin transparencia.
    const appleFile = join(IMG_DIR, 'apple-touch-icon.png');
    await screenshot(browser, profileDir, iconUrl('?bg=1'), appleFile, 180, 180);
    const apple = await assertDimensions(appleFile, 180, 180);
    console.log(`  ✓ apple-touch-icon.png        ${apple.width}×${apple.height}  ${formatBytes(apple.bytes)}`);

    // Iconos PWA / manifest.
    for (const size of [192, 512]) {
      const iconFile = join(IMG_DIR, `icon-${size}.png`);
      await screenshot(browser, profileDir, iconUrl('?bg=1'), iconFile, size, size);
      const icon = await assertDimensions(iconFile, size, size);
      console.log(`  ✓ icon-${size}.png`.padEnd(32) + `${icon.width}×${icon.height}  ${formatBytes(icon.bytes)}`);
    }

    // CV en PDF, a partir del HTML autónomo optimizado para impresión.
    const cvFile = join(CV_DIR, 'nicolas-g-borrelli-cv.pdf');
    await printPdf(browser, profileDir, cvPage, cvFile);
    const cvStat = await stat(cvFile);

    if (cvStat.size < 10_000) {
      throw new Error(`El PDF parece vacío o incompleto (${formatBytes(cvStat.size)}).`);
    }

    console.log(`  ✓ nicolas-g-borrelli-cv.pdf   ${formatBytes(cvStat.size)}`);

    console.log('\n  Assets generados correctamente.\n');
  } finally {
    await rm(profileDir, { recursive: true, force: true }).catch(() => {});
  }
};

main().catch((error) => {
  console.error(`\n  Error: ${error.message}\n`);
  process.exitCode = 1;
});
