// Gera as páginas estáticas (uma por domínio), robots.txt, sitemap.xml e o
// vercel.json com os rewrites por host. Sem dependências: `npm run pages`.
//
// Estrutura gerada (nada fica na raiz com nome "index.html", "robots.txt" ou
// "sitemap.xml": na Vercel os arquivos estáticos têm prioridade sobre os
// rewrites, então um index.html na raiz seria servido em todos os domínios):
//   r/<slug>/index.html, robots.txt, sitemap.xml   (uma pasta por domínio)
//   r/brasil/...                                    (guinchosbrasil.com.br e fallback)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { REGIONS, SITE, canonical } from '../src/regions.mjs';
import { render } from '../src/page.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const year = new Date().getFullYear();
const MAIN_DIR = 'brasil';
const dirOf = (r) => r.slug || MAIN_DIR;

// Conferências do conteúdo antes de gerar
const problems = [];
const letters = (s) => (s.match(/\p{L}/gu) || []).length;
for (const r of REGIONS) {
  const id = r.slug || 'principal';
  if (r.description.length > 160) problems.push(`${id}: description com ${r.description.length} caracteres (máx. 160)`);
  if (r.title.length > 60) problems.push(`${id}: title com ${r.title.length} caracteres (máx. 60)`);
  const dup = r.nearby.filter((n) => r.places.includes(n));
  if (dup.length) problems.push(`${id}: ${dup.join(', ')} está em places e em nearby`);
  if (r.plate) {
    const lines = r.plate.split('\n');
    const total = letters(r.plate);
    if (total > 10 && lines.length < 2) problems.push(`${id}: placa "${r.plate}" tem ${total} letras e deve quebrar em duas linhas`);
    if (total <= 10 && lines.length > 1) problems.push(`${id}: placa "${r.plate}" tem ${total} letras e deve ficar em uma linha`);
  }
}
if (problems.length) {
  console.error('Corrija em src/regions.mjs:\n- ' + problems.join('\n- '));
  process.exit(1);
}

const write = (rel, content) => {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log('wrote', rel);
};

// Recria /r do zero (remove regiões que saíram da lista)
fs.rmSync(path.join(ROOT, 'r'), { recursive: true, force: true });
// Versões antigas geravam a página principal na raiz; ela não pode existir lá
for (const f of ['index.html', 'robots.txt', 'sitemap.xml']) fs.rmSync(path.join(ROOT, f), { force: true });

const robots = (host) => `User-agent: *\nAllow: /\n\nSitemap: ${canonical(host)}sitemap.xml\n`;
// Região com index: false fica fora do sitemap (a página tem noindex)
const sitemap = (r) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${r.index === false ? '' : `  <url>
    <loc>${canonical(r.host)}</loc>
    <lastmod>${SITE.updated}</lastmod>
  </url>
`}</urlset>
`;

const FILES = [['/', 'index.html'], ['/robots.txt', 'robots.txt'], ['/sitemap.xml', 'sitemap.xml']];
const rewrites = [];
for (const r of REGIONS) {
  const dir = `r/${dirOf(r)}/`;
  write(`${dir}index.html`, render(r, { year }));
  write(`${dir}robots.txt`, robots(r.host));
  write(`${dir}sitemap.xml`, sitemap(r));
  const has = [{ type: 'host', value: `(?:www\\.)?${r.host.replace(/\./g, '\\.')}` }];
  for (const [source, file] of FILES) rewrites.push({ source, has, destination: `/${dir}${file}` });
}
// Qualquer outro host (ex.: *.vercel.app) cai na página principal
for (const [source, file] of FILES) rewrites.push({ source, destination: `/r/${MAIN_DIR}/${file}` });

const vercel = {
  $schema: 'https://openapi.vercel.sh/vercel.json',
  // Os HTMLs já estão commitados: o deploy só serve arquivos estáticos.
  rewrites,
  headers: [
    { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
  ],
  // Sem noindex em /r/: se o header fosse aplicado depois do rewrite, tiraria
  // todas as páginas do Google. O canonical de cada página já resolve as cópias.
};
write('vercel.json', JSON.stringify(vercel, null, 2) + '\n');

write('site.webmanifest', JSON.stringify({
  name: 'Guinchos Brasil',
  short_name: 'Guinchos Brasil',
  description: 'Guincho 24h no DF. O socorro está mais perto.',
  lang: 'pt-BR',
  start_url: '/',
  display: 'standalone',
  background_color: '#111111',
  theme_color: '#111111',
  icons: [
    { src: '/assets/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/assets/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/assets/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 2) + '\n');
