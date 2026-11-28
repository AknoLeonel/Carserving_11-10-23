// Gera os arquivos derivados: fontes self-hosted, fotos em WebP, ícones e
// a imagem de compartilhamento (Open Graph) de cada região.
// Uso: npm install && npm run assets
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas';
import { REGIONS } from '../src/regions.mjs';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const A = (...p) => path.join(ROOT, 'assets', ...p);
fs.mkdirSync(A('fonts'), { recursive: true });
fs.mkdirSync(A('img'), { recursive: true });
fs.mkdirSync(A('og'), { recursive: true });
fs.mkdirSync(A('icons'), { recursive: true });

// 1. Fontes (OFL) — Montserrat para títulos, Inter para texto
const fontFiles = {
  '@fontsource/montserrat/files/montserrat-latin-800-italic.woff2': 'montserrat-800-italic.woff2',
  '@fontsource/montserrat/files/montserrat-latin-900-italic.woff2': 'montserrat-900-italic.woff2',
  '@fontsource/inter/files/inter-latin-400-normal.woff2': 'inter-400.woff2',
  '@fontsource/inter/files/inter-latin-600-normal.woff2': 'inter-600.woff2',
};
for (const [src, dst] of Object.entries(fontFiles)) fs.copyFileSync(require.resolve(src), A('fonts', dst));
GlobalFonts.registerFromPath(A('fonts', 'montserrat-900-italic.woff2'), 'Montserrat Black Italic');
GlobalFonts.registerFromPath(A('fonts', 'inter-600.woff2'), 'Inter SemiBold');

// 2. Fotos reais de atendimento → WebP redimensionado
const photos = {
  'imgr01.jpg': [['hero-1600', 1600], ['hero-900', 900]],
  'IMG-2025.jpg': [['atendimento-01', 800]],
  '1.jpg': [['atendimento-02', 800]],
  '9-768x1024.jpg': [['atendimento-03', 640]],
  '3.jpg': [['atendimento-04', 800]],
  '12-576x1024.jpg': [['atendimento-05', 576]],
  'bhg.jpg': [['atendimento-06', 800]],
  '2.jpg': [['atendimento-07', 800]],
  '8-819x1024.jpg': [['atendimento-08', 640]],
  'banner.jpg': [['sobre', 900]],
};
for (const [src, outs] of Object.entries(photos)) {
  const img = await loadImage(fs.readFileSync(A(src)));
  for (const [name, w] of outs) {
    const W = Math.min(w, img.width), H = Math.round(img.height * W / img.width);
    const c = createCanvas(W, H);
    c.getContext('2d').drawImage(img, 0, 0, W, H);
    fs.writeFileSync(A('img', `${name}.webp`), await c.encode('webp', 74));
    console.log('img', name, W, H);
  }
}

// Hero do celular: recorte vertical do lado do caminhão (a foto larga ficaria ampliada demais)
{
  const img = await loadImage(fs.readFileSync(A('imgr01.jpg')));
  const sw = Math.round(img.height * 0.86), sx = img.width - sw - 120;
  for (const [name, w] of [['hero-m-600', 600], ['hero-m-900', 740]]) {
    const W = Math.min(w, sw), H = Math.round(img.height * W / sw);
    const c = createCanvas(W, H);
    c.getContext('2d').drawImage(img, sx, 0, sw, img.height, 0, 0, W, H);
    fs.writeFileSync(A('img', `${name}.webp`), await c.encode('webp', 74));
    console.log('img', name, W, H);
  }
}

// 3. Ícones (favicon, apple-touch, manifest)
const symbol = await loadImage(fs.readFileSync(A('brand', 'simbolo.svg')));
const symbolNeg = await loadImage(fs.readFileSync(A('brand', 'simbolo-negativa.svg')));
// Favicon SVG: símbolo negativo sobre quadrado Preto Asfalto (visível em abas claras e escuras)
{
  const src = fs.readFileSync(A('brand', 'simbolo-negativa.svg'), 'utf8');
  const [vx, vy, vw, vh] = src.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const inner = src.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const k = 48 / Math.max(vw, vh), ox = (64 - vw * k) / 2, oy = (64 - vh * k) / 2;
  fs.writeFileSync(A('brand', 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111111"/><g transform="translate(${ox.toFixed(2)} ${oy.toFixed(2)}) scale(${k.toFixed(5)}) translate(${-vx} ${-vy})">${inner}</g></svg>`);
}
for (const [name, size, bg, pad] of [['icon-32', 32, '#111111', 0.1], ['apple-touch-icon', 180, '#111111', 0.16], ['icon-192', 192, '#111111', 0.16], ['icon-512', 512, '#111111', 0.16], ['icon-maskable-512', 512, '#111111', 0.26]]) {
  const c = createCanvas(size, size); const x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; x.fillRect(0, 0, size, size); }
  const inner = size * (1 - pad * 2); const s = inner / Math.max(symbol.width, symbol.height);
  const w = symbol.width * s, h = symbol.height * s;
  // no fundo escuro usa a versão negativa (estrada branca), como no manual
  x.drawImage(bg ? symbolNeg : symbol, (size - w) / 2, (size - h) / 2, w, h);
  fs.writeFileSync(A('icons', `${name}.png`), c.toBuffer('image/png'));
}

// 4. Imagem de compartilhamento por região (1200×630): placa regional sobre foto escurecida
const hero = await loadImage(fs.readFileSync(A('imgr01.jpg')));
const logoNeg = await loadImage(fs.readFileSync(A('brand', 'logo-horizontal-negativa.svg')));
for (const r of REGIONS) {
  const W = 1200, H = 630; const c = createCanvas(W, H); const x = c.getContext('2d');
  x.fillStyle = '#111111'; x.fillRect(0, 0, W, H);
  const s = Math.max(W / hero.width, H / hero.height);
  x.globalAlpha = 0.45; x.drawImage(hero, W - hero.width * s * 0.9, (H - hero.height * s) / 2, hero.width * s, hero.height * s); x.globalAlpha = 1;
  const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(17,17,17,1)'); g.addColorStop(0.55, 'rgba(17,17,17,.85)'); g.addColorStop(1, 'rgba(17,17,17,.2)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // placa: logo | barra | região
  const lh = 120; const lw = logoNeg.width * lh / logoNeg.height;
  const ly = 150;
  x.drawImage(logoNeg, 70, ly, lw, lh);
  if (r.plate) {
    // logo-horizontal já tem a barra; aqui vem a segunda barra da sub-marca + nome
    const bx = 70 + lw + 34;
    x.save(); x.fillStyle = '#fdbf02'; x.translate(bx, ly + 6); x.transform(1, 0, -0.155, 1, 0, 0); x.fillRect(0, 0, 7, lh - 12); x.restore();
    const lines = r.plate.split('\n');
    x.fillStyle = '#ffffff';
    const size = lines.length > 1 ? 54 : 64;
    x.font = `${size}px "Montserrat Black Italic"`;
    const tx = bx + 34;
    const total = lines.length * size * 0.98;
    lines.forEach((ln, i) => x.fillText(ln, tx, ly + lh / 2 - total / 2 + size * 0.82 + i * size * 0.98));
  }
  x.fillStyle = '#fdbf02';
  const headline = `GUINCHO 24H ${r.prep.toUpperCase()}`;
  let hs = 58; x.font = `${hs}px "Montserrat Black Italic"`;
  while (x.measureText(headline).width > W - 140 && hs > 30) { hs -= 2; x.font = `${hs}px "Montserrat Black Italic"`; }
  x.fillText(headline, 70, 395);
  x.fillStyle = '#ffffff'; x.font = '34px "Inter SemiBold"';
  x.fillText('Reboque, pane seca, bateria e pneu', 70, 455);
  x.fillStyle = '#fdbf02'; x.fillRect(70, 510, 64, 8);
  x.fillStyle = '#ffffff'; x.font = '36px "Montserrat Black Italic"';
  x.fillText('O socorro está mais perto.', 150, 528);
  const name = r.slug || 'guinchos-brasil';
  fs.writeFileSync(A('og', `${name}.jpg`), await c.encode('jpeg', 82));
  console.log('og', name);
}
