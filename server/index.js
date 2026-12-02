import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogResponse } from './catalog.js';
const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const port = Number(process.env.PORT || 4173);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
};
const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/api/catalog') {
      const { status, body } = catalogResponse(url.searchParams);
      res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
      });
      res.end(req.method === 'HEAD' ? undefined : JSON.stringify(body));
      return;
    }
    const pathname = decodeURIComponent(url.pathname);
    // Only the front-end entry point and public asset/source directories are served.
    if (
      pathname !== '/' &&
      pathname !== '/index.html' &&
      !/^\/(assets|src)\/[\w./-]+$/.test(pathname)
    ) {
      res.writeHead(404).end('Not found');
      return;
    }
    const target = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!(
      target === path.join(root, 'index.html') ||
      target.startsWith(path.join(root, 'assets') + path.sep) ||
      target.startsWith(path.join(root, 'src') + path.sep)
    )) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    if (!(await stat(target)).isFile()) {
      res.writeHead(404).end('Not found');
      return;
    }
    const type = types[path.extname(target)];
    if (!type) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, {
      'Content-Type': type,
      'Cache-Control': pathname.startsWith('/assets/') ? 'public, max-age=3600' : 'no-cache',
    });
    res.end(req.method === 'HEAD' ? undefined : await readFile(target));
  } catch (error) {
    if (!res.headersSent) res.writeHead(error.code === 'ENOENT' ? 404 : 400);
    res.end('Not found');
  }
});
server.listen(port, () => console.log('Gaja Wanshaya LK listening at http://localhost:' + port));
