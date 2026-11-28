// Servidor local para conferir as páginas. Segue a mesma ordem da Vercel:
// primeiro arquivos que existem, depois os rewrites do vercel.json.
//   http://localhost:4173/?host=guinchoguaradf.com.br  (simula um domínio)
//   http://localhost:4173/                              (fallback: página principal)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT || 4173);
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json', '.json': 'application/json' };

const resolveFile = (p) => {
  if (p.endsWith('/')) p += 'index.html';
  const file = path.normalize(path.join(ROOT, p));
  const rel = path.relative(ROOT, file);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return null;
  return fs.existsSync(file) && fs.statSync(file).isFile() ? file : null;
};

http.createServer((req, res) => {
  const u = new URL(req.url, 'http://localhost');
  const host = u.searchParams.get('host') || (req.headers.host || '').split(':')[0];
  let p;
  try { p = decodeURIComponent(u.pathname); } catch { res.writeHead(400); return res.end('400'); }
  let file = resolveFile(p);
  if (!file) {
    const { rewrites } = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
    const rw = rewrites.find((r) => r.source === p && (r.has || []).every((h) => new RegExp(`^${h.value}$`).test(host)));
    if (rw) file = resolveFile(rw.destination);
  }
  if (!file) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
