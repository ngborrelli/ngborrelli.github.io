/**
 * Servidor estático mínimo para desarrollo y previsualización local.
 *
 * Uso:
 *   npm run serve
 *   PORT=8080 npm run serve
 *
 * No requiere dependencias. Sirve el directorio raíz del proyecto con los
 * MIME types necesarios para HTML, CSS, JavaScript, fuentes, imágenes y PDF.
 */

import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const PORT = Number.parseInt(process.env.PORT ?? '4173', 10);
const HOST = process.env.HOST ?? '127.0.0.1';

const MIME_TYPES = {
  '.avif': 'image/avif',
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

/**
 * Resuelve una URL a un archivo dentro de ROOT, impidiendo path traversal.
 *
 * @param {string} pathname Ruta URL ya decodificada.
 * @returns {string|null} Ruta absoluta segura o null si intenta salir de ROOT.
 */
const resolveSafePath = (pathname) => {
  const relative = normalize(pathname).replace(/^([/\\])+/, '');
  const absolute = resolve(join(ROOT, relative));

  if (absolute !== ROOT && !absolute.startsWith(ROOT + sep)) {
    return null;
  }

  return absolute;
};

const sendText = (response, statusCode, message) => {
  const body = `${message}\n`;

  response.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  response.end(body);
};

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    sendText(response, 405, 'Método no permitido.');
    return;
  }

  let pathname;

  try {
    pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  } catch {
    sendText(response, 400, 'URL inválida.');
    return;
  }

  let filePath = resolveSafePath(pathname);

  if (!filePath) {
    sendText(response, 403, 'Acceso denegado.');
    return;
  }

  try {
    let fileStat = await stat(filePath);

    if (fileStat.isDirectory()) {
      filePath = join(filePath, 'index.html');
      fileStat = await stat(filePath);
    }

    if (!fileStat.isFile()) {
      sendText(response, 404, 'Recurso no encontrado.');
      return;
    }

    const contentType = MIME_TYPES[extname(filePath).toLowerCase()] ?? 'application/octet-stream';

    response.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': contentType,
      'Content-Length': fileStat.size,
      'Cache-Control': 'no-cache',
    });

    if (request.method === 'HEAD') {
      response.end();
      return;
    }

    createReadStream(filePath)
      .on('error', () => {
        if (!response.headersSent) {
          sendText(response, 500, 'Error al leer el archivo.');
        } else {
          response.destroy();
        }
      })
      .pipe(response);
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      sendText(response, 404, 'Recurso no encontrado.');
      return;
    }

    console.error(error);
    sendText(response, 500, 'Error interno del servidor.');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`\n  Portfolio disponible en http://${HOST}:${PORT}/\n`);
  console.log('  Presioná Ctrl+C para detener el servidor.\n');
});

server.on('error', (error) => {
  if (error && typeof error === 'object' && 'code' in error && error.code === 'EADDRINUSE') {
    console.error(`El puerto ${PORT} ya está en uso. Probá con: PORT=8080 npm run serve`);
    process.exitCode = 1;
    return;
  }

  console.error(error);
  process.exitCode = 1;
});
