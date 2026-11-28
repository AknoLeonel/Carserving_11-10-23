# Guinchos Brasil — landing pages regionais

Um mesmo projeto atende os 14 domínios da Guinchos Brasil. Cada domínio recebe uma
página estática própria (título, descrição, canonical, H1, textos da região, JSON-LD
e imagem de compartilhamento), gerada a partir de um template.

| Arquivo | O que é |
| --- | --- |
| `src/regions.mjs` | Dados de cada domínio: nome, placa regional, textos, vias atendidas, vizinhas |
| `src/page.mjs` | Template da página (HTML, meta tags, JSON-LD) |
| `styles.css`, `main.js` | Visual e interações (sem bibliotecas externas) |
| `scripts/build.mjs` | Gera `r/<região>/index.html`, `robots.txt`, `sitemap.xml` e o `vercel.json` |
| `scripts/assets.mjs` | Gera fontes, fotos WebP, ícones e as imagens de compartilhamento (`assets/og`) |
| `assets/brand/` | Logos vetorizados (positivo, negativo, símbolo, favicon) |

## Como alterar

```bash
npm install          # só na primeira vez
npm run pages        # depois de mudar src/ → regenera as páginas
npm run assets       # depois de mudar fotos, logo ou nome de região → regenera imagens
node scripts/serve.mjs   # http://localhost:4173/?host=guinchoguaradf.com.br
```

O build confere o conteúdo e para com erro se: a description passar de 160
caracteres, o title passar de 60, uma vizinha repetir um local de `places`, ou a
placa não seguir a regra do manual (mais de 10 letras quebra em duas linhas).

**Adicionar um domínio:** inclua uma entrada em `src/regions.mjs`, rode
`npm run assets && npm run pages`, faça o commit e adicione o domínio no projeto da Vercel.

## Como o domínio escolhe a página

O `vercel.json` (gerado) tem um rewrite por domínio: `/`, `/robots.txt` e
`/sitemap.xml` de `guinchoguaradf.com.br` servem os arquivos de `r/guara/`, e assim
por diante. Qualquer outro host (ex.: `*.vercel.app`) cai na página principal
(`r/brasil/`). Não deve existir `index.html` na raiz: na Vercel o arquivo estático
tem prioridade sobre o rewrite e seria servido em todos os domínios.

O canonical de cada página usa `https://www.<domínio>/`. Na Vercel, deixe o `www`
como domínio principal e o domínio sem `www` redirecionando para ele.

## Identidade visual

Amarelo Socorro `#FDBF02`, Preto Asfalto `#111111`, Cinza Estrada `#929294`, Branco.
Títulos em Montserrat ExtraBold/Black Italic, textos em Inter. Assinatura:
"O socorro está mais perto."
