# CLAUDE.md

Landing pages da **Guinchos Brasil** (guincho 24h no DF). Um único código gera uma
página estática por domínio (14 domínios). Site estático servido pela Vercel, sem
framework e sem etapa de build no deploy: os HTMLs gerados são commitados.

## Mapa do código

- `src/regions.mjs` — **fonte de verdade do conteúdo**: `SITE` (telefones, e-mail, IDs do Google Ads) e `REGIONS` (um objeto por domínio).
- `src/page.mjs` — template: `render(region)` devolve o HTML completo (meta, canonical, OG, JSON-LD, sprite de ícones SVG, seções).
- `scripts/build.mjs` — gera `r/<slug>/{index.html,robots.txt,sitemap.xml}`, `vercel.json` e `site.webmanifest`. Valida o conteúdo antes.
- `scripts/assets.mjs` — gera `assets/fonts`, `assets/img/*.webp`, `assets/icons`, `assets/brand/favicon.svg` e `assets/og/*.jpg` (usa `@napi-rs/canvas`).
- `scripts/serve.mjs` — servidor local que imita o roteamento da Vercel.
- `styles.css`, `main.js` — na raiz, escritos à mão, sem dependências.
- `assets/*.jpg` na raiz de `assets/` — fotos originais, usadas só como entrada do `assets.mjs`.

## Comandos

```bash
npm install                 # dependências só para gerar imagens
npm run pages               # regenera r/, vercel.json e manifest (sem dependências)
npm run assets              # regenera fontes, WebP, ícones e imagens OG
node scripts/serve.mjs      # http://localhost:4173/?host=guinchoguaradf.com.br
```

Não há testes automatizados. Para verificar, rode `npm run pages` (que falha se o
conteúdo quebrar as regras) e abra as páginas no `serve.mjs`.

## Regras que não podem ser quebradas

- **Arquivos gerados não se editam à mão.** `r/**`, `vercel.json` e `site.webmanifest` vêm do `npm run pages`, e `assets/img`, `assets/og`, `assets/icons`, `assets/fonts` e `assets/brand/favicon.svg` vêm do `npm run assets`. Mude `src/` ou `scripts/` e regenere. Commite os arquivos gerados junto com a mudança.
- **Nunca coloque `index.html`, `robots.txt` ou `sitemap.xml` na raiz.** Na Vercel, o arquivo estático tem prioridade sobre os rewrites. Um `index.html` na raiz seria servido em todos os domínios. A página principal fica em `r/brasil/`, e o build apaga esses arquivos da raiz.
- O roteamento por domínio é feito por `rewrites` com `has: host` no `vercel.json`. O último bloco, sem `has`, é o fallback para `r/brasil/`. Se mudar `serve.mjs`, mantenha a ordem da Vercel: arquivo existente primeiro, rewrite depois.
- **Não adicione header `X-Robots-Tag: noindex` em `/r/`.** Se ele for aplicado depois do rewrite, desindexa todos os domínios. O canonical já resolve as cópias.
- Canonical, OG e sitemap usam `canonical(host)` = `https://www.<host>/`. Isso pressupõe o `www` como domínio principal na Vercel.
- Assets são referenciados com caminho absoluto (`/assets/...`, `/styles.css`), porque a mesma página é servida em `/` de domínios diferentes.

## Conteúdo (`src/regions.mjs`)

O build para com erro se:
- `description` passar de 160 caracteres ou `title` passar de 60;
- algum item de `nearby` também estiver em `places`;
- `plate` não seguir o manual: mais de 10 letras quebra em duas linhas (`\n`), 10 ou menos fica em uma.

Outras convenções:
- `SITE.years`, `SITE.jobs` e `SITE.testimonials` só recebem valor com fonte confirmada pela empresa; `null` ou lista vazia escondem o item (a IA repete o que está na página). `SITE.updated` é a data visível no rodapé, no `dateModified` e no `lastmod` do sitemap: atualize ao mudar o texto.
- `index: false` numa região gera `noindex, follow` e sitemap vazio, para domínio que fica só como landing do Google Ads.
- `prep` é a preposição mais o nome ("no Guará", "em Taguatinga", "na Asa Sul"). `nearbyText` é a lista de vizinhas já com artigos ("o Guará, a Candangolândia e o Riacho Fundo"). Não monte frases com `join(', ')`.
- Cada região precisa de `intro` e `places` próprios: os 14 domínios não podem ter texto igual. Não invente endereço, coordenadas, prazos de chegada ou avaliações.
- **Novo domínio:** adicione a entrada, rode `npm run assets && npm run pages`, commite e adicione o domínio no projeto da Vercel.
- O JSON-LD tem uma única empresa (`AutomotiveBusiness` + `EmergencyService`, `@id` no domínio principal). Cada página regional tem um `Service` com `provider` apontando para ela. Não crie um LocalBusiness por região.

## Identidade visual (manual da marca)

- Cores: Amarelo Socorro `#FDBF02`, Preto Asfalto `#111111`, Cinza Estrada `#929294`, Branco. O preto domina o fundo, e o amarelo marca só o que importa: símbolo, chamada e botão.
- Fontes: títulos e chamadas em Montserrat 800/900 itálico e caixa alta; textos em Inter 400/600. As fontes são self-hosted em `assets/fonts`, sem Google Fonts.
- Logos em `assets/brand/`: em fundo escuro, use sempre a versão `-negativa`. A placa regional é logo + barra amarela inclinada + NOME DA REGIÃO, e só o nome muda.
- Assinatura: "O socorro está mais perto." Tom de voz: frase curta, verbo de ação, região no começo ("Carro parou no Guará? Chame o guincho mais perto agora."). Nunca use hype do tipo "a melhor e mais barata do DF!!!". Para parceiros: "Seu guincho no mapa de quem precisa."
- Todo o texto do site é em português do Brasil.

## Front-end

- Não adicione bibliotecas de CDN (ScrollReveal, Swiper e Remixicon foram removidos de propósito). Os ícones são `<symbol>` no sprite de `page.mjs`: use `icon('id')`.
- `main.js` é ES5 dentro de uma IIFE e cuida do menu, da animação de entrada e da conversão do Ads. A classe `reveal-ready`, que esconde os `.reveal`, é adicionada pelo próprio `main.js`: sem JS, o conteúdo continua visível.
- Conversão do Google Ads: links com `data-conv` disparam `gtag('event','conversion', { transport_type: 'beacon' })`, com o rótulo de `SITE.gadsConversions.whatsapp` ou `.phone` conforme o `href` (`tel:` é telefone). Se `SITE.ga4Id` estiver preenchido, também vão ao GA4 os eventos `click_whatsapp` e `click_phone` com `region` e `link_location`. A configuração chega ao `main.js` por `window.GB_TRACK`. **Nunca** use `preventDefault` nem navegue pelo callback: com bloqueador de anúncios o botão de WhatsApp para de funcionar.
- Telefone sempre como `tel:+55...`, e WhatsApp com `https://wa.me/<e164>?text=...` codificado. A mensagem termina com "Vim pelo site <domínio>." e, se a URL trouxer `gclid` ou `utm_campaign`, o `main.js` acrescenta o código do anúncio e a campanha (guardados no `sessionStorage`).
- Breakpoints: 420px (logo e placa menores), 600px, 900px (grades) e 1180px (menu completo; abaixo dele, hambúrguer e barra fixa `.dock`). Teste em 320px: nenhuma página pode ter rolagem horizontal.
- A imagem do hero (LCP) não pode ter `loading="lazy"`. Ela tem preload com `media` separado para celular (`hero-m-*`) e desktop (`hero-*`). Todas as imagens levam `width` e `height`.
- Um único `<h1>` por página, no hero.

## Git

- Branch de trabalho, PR para `main`. Não commite `.claude/` nem `node_modules/`.
