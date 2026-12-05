// Template da landing page. render(region) devolve o HTML completo, já com
// title, meta, canonical, Open Graph e JSON-LD próprios da região.
import { SITE, REGIONS, canonical } from './regions.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MAIN = SITE.phones.find((p) => p.main);
const wa = (text) => `https://wa.me/${MAIN.e164}?text=${encodeURIComponent(text)}`;
const tel = (p) => `tel:+${p.e164}`;
const icon = (id, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></symbol>
    <symbol id="i-move" viewBox="0 0 24 24"><path d="M3 19c6-1 11-5 15-13"/><path d="M8 20c5-1 9-4 12-9"/><path d="M14 5h4.5V9.5"/></symbol>
    <symbol id="i-net" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.2 6.3 15.8M13.2 7.2l4.5 8.6M7.5 18h9"/></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></symbol>
    <symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></symbol>
    <symbol id="i-wa" viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.5c0 3.5 2.8 6.5 6.5 6.5l1-1.6-2.2-1-1 .9a4.6 4.6 0 0 1-2.6-2.6l.9-1-1-2.2z"/></symbol>
    <symbol id="i-tow" viewBox="0 0 24 24"><path d="M2 17V8h8l3 4h6l3 2v3"/><path d="M10 8V5M13 12l5-7"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/></symbol>
    <symbol id="i-fuel" viewBox="0 0 24 24"><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10"/><path d="M14 8h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3"/></symbol>
    <symbol id="i-battery" viewBox="0 0 24 24"><rect x="2" y="7" width="17" height="11" rx="2"/><path d="M21.5 11v3M6 12.5h4M8 10.5v4M13 12.5h3"/></symbol>
    <symbol id="i-tire" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3v5.5M12 15.5V21M3 12h5.5M15.5 12H21"/></symbol>
    <symbol id="i-moto" viewBox="0 0 24 24"><circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h5l3-6H13l-2 3H6.5M16.5 10.5 15 6h-2.5"/></symbol>
    <symbol id="i-car" viewBox="0 0 24 24"><path d="M3 16.5V13l2-5h14l2 5v3.5z"/><path d="M3.5 13h17"/><circle cx="7" cy="16.5" r="2"/><circle cx="17" cy="16.5" r="2"/></symbol>
    <symbol id="i-van" viewBox="0 0 24 24"><path d="M2 17V6h12l4 4h4v7z"/><path d="M14 6v4h4"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
    <symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
    <symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></symbol>
  </defs>
</svg>`;

const SERVICES = [
  ['tow', 'Guincho 24 horas', 'Reboque em plataforma para carro, moto e utilitário, a qualquer hora, até a oficina, a concessionária ou a sua casa.'],
  ['fuel', 'Pane seca', 'Ficou sem combustível? Levamos combustível até você ou rebocamos até o posto mais próximo.'],
  ['battery', 'Carga de bateria', 'Bateria arriou? Fazemos a chupeta no local e, se não resolver, o reboque já está ali.'],
  ['tire', 'Troca de pneu', 'Pneu furou na pista? Trocamos pelo estepe com sinalização e segurança, para você seguir viagem.'],
];

const VEHICLES = [
  ['moto', 'Moto', 'Motos de todas as cilindradas, presas com cinta e calço para viajar firmes.', 'uma moto', 'moto'],
  ['car', 'Carro', 'Hatch, sedan, SUV e picape. Plataforma para carros rebaixados e de alto valor.', 'um carro', 'carro', true],
  ['van', 'Van e utilitário', 'Vans, furgões e utilitários leves, com plataforma adequada ao peso.', 'uma van ou utilitário', 'van'],
];

const PHOTOS = [
  ['atendimento-01', 800, 600, 'Caminhão-plataforma transportando SUV prata em atendimento'],
  ['atendimento-03', 640, 853, 'Guincho-plataforma com dois carros em via urbana do DF'],
  ['atendimento-02', 800, 600, 'Carro preso com cinta sobre a plataforma do guincho'],
  ['atendimento-05', 576, 1024, 'Guincho fazendo transporte de veículo à noite'],
  ['atendimento-04', 800, 600, 'SUV prata embarcado no guincho para remoção'],
  ['atendimento-08', 640, 800, 'Carro branco subindo na rampa da plataforma'],
  ['atendimento-06', 800, 600, 'Hatch prata rebocado com segurança'],
  ['atendimento-07', 800, 600, 'Trator transportado em caminhão-plataforma'],
];

const listPt = (a) => new Intl.ListFormat('pt-BR', { type: 'conjunction' }).format(a);

function faqs(r) {
  const isMain = !r.slug;
  const where = r.prep;
  return [
    [`Quanto tempo o guincho demora para chegar ${where}?`, `Depende da distância e do trânsito no momento. Acionamos o guincho parceiro mais perto do seu ponto exato e passamos a previsão de chegada pelo WhatsApp antes de confirmar o atendimento.`],
    [`O atendimento ${where} funciona de madrugada, fim de semana e feriado?`, `Sim. O atendimento é 24 horas, todos os dias do ano, inclusive madrugadas, domingos e feriados.`],
    ['Quanto custa o guincho?', `O valor depende da distância até o destino, do tipo de veículo e da situação (garagem, rodovia, carro sem rodar). Mande sua localização e o destino pelo WhatsApp e passamos o valor antes de sair, sem surpresa.`],
    ['Vocês rebocam moto, van e carro rebaixado?', 'Sim. Rebocamos motos, carros de passeio, SUVs, picapes, vans e utilitários leves. Para carros rebaixados ou de alto valor usamos plataforma com rampa e cinta nas rodas.'],
    r.nearbyText
      ? ['Quais regiões vizinhas vocês atendem?', `Além do atendimento ${where}, atendemos ${r.nearbyText} e todo o Distrito Federal.`]
      : ['Quais regiões vocês atendem?', isMain
        ? 'Atendemos todo o Distrito Federal e o Entorno: Plano Piloto, Guará, Águas Claras, Taguatinga, Ceilândia, Vicente Pires, Lago Sul, Sudoeste, Núcleo Bandeirante, Recanto das Emas e as demais regiões.'
        : `Atendemos todas as regiões do DF, inclusive nas rodovias e vias expressas: ${listPt(r.places)}.`],
  ];
}

function jsonLd(r) {
  const url = canonical(r.host);
  const mainUrl = canonical(SITE.mainHost);
  const ogImg = `${url}assets/og/${r.slug || 'guinchos-brasil'}.jpg`;
  // Uma única empresa (no domínio principal). As páginas regionais descrevem o
  // serviço naquela área, sem inventar endereço ou coordenadas por região.
  const business = {
    '@type': ['AutomotiveBusiness', 'EmergencyService'],
    '@id': `${mainUrl}#business`,
    name: SITE.brand,
    slogan: SITE.tagline,
    url: mainUrl,
    logo: `${mainUrl}assets/icons/icon-512.png`,
    image: `${mainUrl}assets/og/guinchos-brasil.jpg`,
    telephone: `+${MAIN.e164}`,
    email: SITE.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Brasília', addressRegion: 'DF', addressCountry: 'BR' },
    areaServed: { '@type': 'AdministrativeArea', name: 'Distrito Federal' },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    contactPoint: SITE.phones.map((p) => ({ '@type': 'ContactPoint', telephone: `+${p.e164}`, contactType: 'customer service', areaServed: 'BR', availableLanguage: 'Portuguese' })),
  };
  const area = r.slug && r.name !== 'DF'
    ? { '@type': 'AdministrativeArea', name: r.name, containedInPlace: { '@type': 'AdministrativeArea', name: 'Distrito Federal' } }
    : { '@type': 'AdministrativeArea', name: 'Distrito Federal' };
  const graph = [
    business,
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: `Guincho 24h ${r.prep}`,
      serviceType: 'Guincho e auto socorro',
      description: r.description,
      url,
      image: ogImg,
      provider: { '@id': `${mainUrl}#business` },
      areaServed: area,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Serviços de guincho e auto socorro',
        itemListElement: SERVICES.map(([, n, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, description: d } })),
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: r.title,
      description: r.description,
      inLanguage: 'pt-BR',
      about: { '@id': `${url}#service` },
      dateModified: SITE.updated,
      publisher: { '@id': `${mainUrl}#business` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs(r).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];
  // "</" nunca aparece no JSON (evita fechar o <script> por acidente)
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function plate(r, cls = '') {
  if (!r.plate) return '';
  const lines = r.plate.split('\n');
  return `<span class="plate${lines.length > 1 ? ' plate--2l' : ''} ${cls}" aria-hidden="true">${lines.map(esc).join('<br>')}</span>`;
}

export function render(r, { year }) {
  const url = canonical(r.host);
  const ogImg = `${url}assets/og/${r.slug || 'guinchos-brasil'}.jpg`;
  const regionLabel = r.slug ? r.name : 'DF e Entorno';
  const waText = (v) => `Olá! Preciso de guincho${v ? ` para ${v}` : ''} ${r.prep}. Vim pelo site ${r.host}.`;
  const waMain = wa(waText());
  // Página principal lista todas as regiões; as regionais linkam a principal e as vizinhas
  const others = r.slug
    ? REGIONS.filter((o) => o.host !== r.host && (!o.slug || r.nearby.includes(o.name)))
    : REGIONS.filter((o) => o.slug);
  const conv = `data-conv`;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(r.title)}</title>
<meta name="description" content="${esc(r.description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${r.index === false ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<meta name="theme-color" content="#111111">
<meta name="geo.region" content="BR-DF">
<meta name="geo.placename" content="${esc(r.slug ? `${r.name}, Distrito Federal` : 'Distrito Federal')}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Guinchos Brasil">
<meta property="og:title" content="${esc(`Guincho 24h ${r.prep} | Guinchos Brasil`)}">
<meta property="og:description" content="${esc(`Carro parou ${r.prep}? Chame o guincho mais perto agora. ${SITE.tagline}`)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(`Guinchos Brasil ${regionLabel} – guincho 24 horas`)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(`Guincho 24h ${r.prep} | Guinchos Brasil`)}">
<meta name="twitter:description" content="${esc(`Carro parou ${r.prep}? Chame o guincho mais perto agora.`)}">
<meta name="twitter:image" content="${ogImg}">
<link rel="icon" href="/assets/brand/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/icons/icon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/montserrat-900-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" as="image" href="/assets/img/hero-m-600.webp" imagesrcset="/assets/img/hero-m-600.webp 600w, /assets/img/hero-m-900.webp 900w" imagesizes="100vw" media="(max-width: 599px)" fetchpriority="high">
<link rel="preload" as="image" href="/assets/img/hero-1600.webp" imagesrcset="/assets/img/hero-900.webp 900w, /assets/img/hero-1600.webp 1600w" imagesizes="100vw" media="(min-width: 600px)" fetchpriority="high">
<script>document.documentElement.classList.add('js');</script>
<link rel="stylesheet" href="/styles.css">
<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.gadsId}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${SITE.gadsId}');${SITE.ga4Id ? `
  gtag('config', '${SITE.ga4Id}');` : ''}
  window.GB_TRACK = ${JSON.stringify({ region: r.slug || 'brasil', ga4: SITE.ga4Id || '', conv: SITE.gadsConversions })};
</script>
<script type="application/ld+json">${jsonLd(r)}</script>
</head>
<body>
${SPRITE}
<a class="skip" href="#conteudo">Pular para o conteúdo</a>

<header class="topbar" id="topo">
  <div class="wrap topbar__in">
    <a class="brand" href="/" aria-label="${esc(r.slug ? `Guinchos Brasil ${r.name}` : 'Guinchos Brasil')} – início">
      <img src="/assets/brand/logo-horizontal-negativa.svg" alt="Guinchos Brasil" width="236" height="80" class="brand__logo">
      ${plate(r, 'plate--nav')}
    </a>
    <nav class="nav" aria-label="Principal">
      <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu">${icon('menu')}</button>
      <ul class="nav__list" id="menu">
        <li><a href="#servicos">Serviços</a></li>
        <li><a href="#como-funciona">Como funciona</a></li>
        <li><a href="#atendimentos">Atendimentos</a></li>
        <li><a href="#duvidas">Dúvidas</a></li>
        <li><a href="#parceiro">Seja parceiro</a></li>
        <li class="nav__cta"><a class="btn btn--yellow btn--sm" href="${tel(MAIN)}" ${conv}>${icon('phone')}Ligar agora</a></li>
      </ul>
    </nav>
  </div>
</header>

<main id="conteudo">
  <section class="hero" aria-labelledby="hero-title">
    <picture class="hero__bg">
      <source media="(max-width: 599px)" type="image/webp" srcset="/assets/img/hero-m-600.webp 600w, /assets/img/hero-m-900.webp 900w" sizes="100vw">
      <source type="image/webp" srcset="/assets/img/hero-900.webp 900w, /assets/img/hero-1600.webp 1600w" sizes="100vw">
      <img src="/assets/img/hero-1600.webp" alt="" width="1600" height="718" fetchpriority="high" decoding="async">
    </picture>
    <div class="wrap hero__in">
      <p class="chip">${icon('clock')}Atendimento 24 horas · ${esc(regionLabel)}</p>
      <h1 id="hero-title" class="hero__title">Guincho 24h <span>${esc(r.prep)}</span></h1>
      <p class="hero__lead">Carro parou ${esc(r.prep)}? Chame o guincho mais perto agora. Mandamos o parceiro da rede que está mais próximo de você.</p>
      <div class="hero__ctas">
        <a class="btn btn--yellow btn--lg" href="${waMain}" target="_blank" rel="noopener" ${conv}>${icon('wa')}Solicitar socorro${icon('arrow', 'ic ic--end')}</a>
        <a class="btn btn--ghost btn--lg" href="${tel(MAIN)}" ${conv}>${icon('phone')}${esc(MAIN.label)}</a>
      </div>
      <ul class="hero__trust">
        <li><strong>24h</strong><span>todos os dias</span></li>
        ${SITE.years ? `<li><strong>${SITE.years} anos</strong><span>de estrada</span></li>` : '<li><strong>Plataforma</strong><span>com rampa e cinta</span></li>'}
        ${SITE.jobs ? `<li><strong>${esc(SITE.jobs)}</strong><span>atendimentos</span></li>` : `<li><strong>Todo o DF</strong><span>${r.slug ? 'e região' : 'e Entorno'}</span></li>`}
      </ul>
    </div>
  </section>

  <section class="pillars" aria-label="Por que a Guinchos Brasil">
    <ul class="wrap pillars__grid">
      <li>${icon('pin', 'ic ic--lg')}<div><strong>Localização</strong><span>O guincho mais perto de quem precisa.</span></div></li>
      <li>${icon('move', 'ic ic--lg')}<div><strong>Movimento</strong><span>Saída rápida até o seu ponto.</span></div></li>
      <li>${icon('net', 'ic ic--lg')}<div><strong>Rede</strong><span>Parceiros em todo o DF.</span></div></li>
      <li>${icon('shield', 'ic ic--lg')}<div><strong>Segurança</strong><span>Padrão de qualidade em cada chamado.</span></div></li>
    </ul>
  </section>

  <section class="section" id="servicos" aria-labelledby="servicos-title">
    <div class="wrap">
      <p class="kicker">Serviços</p>
      <h2 class="title" id="servicos-title">Socorro rápido e seguro ${esc(r.prep)}</h2>
      <p class="lead">Do reboque à troca de pneu: o que o seu carro precisar para sair da pista ou voltar a rodar.</p>
      <div class="cards">
        ${SERVICES.map(([ic, h, p]) => `<article class="card reveal">
          <span class="card__icon">${icon(ic, 'ic ic--lg')}</span>
          <h3>${esc(h)}</h3>
          <p>${esc(p)}</p>
        </article>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section section--alt" id="orcamento" aria-labelledby="orcamento-title">
    <div class="wrap">
      <p class="kicker">Orçamento pelo WhatsApp</p>
      <h2 class="title" id="orcamento-title">Qual veículo precisa de guincho?</h2>
      <p class="lead">Escolha o tipo e mande sua localização. Passamos o valor antes de sair.</p>
      <div class="vehicles">
        ${VEHICLES.map(([ic, h, p, v, btn, pop]) => `<article class="vehicle reveal${pop ? ' vehicle--pop' : ''}">
          ${pop ? '<span class="vehicle__tag">Mais pedido</span>' : ''}
          <span class="vehicle__icon">${icon(ic, 'ic ic--xl')}</span>
          <h3>${esc(h)}</h3>
          <p>${esc(p)}</p>
          <a class="btn ${pop ? 'btn--yellow' : 'btn--outline'}" href="${wa(waText(v))}" target="_blank" rel="noopener" ${conv}>${icon('wa')}Pedir guincho para ${esc(btn)}</a>
        </article>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section" id="como-funciona" aria-labelledby="como-title">
    <div class="wrap">
      <p class="kicker">Como funciona</p>
      <h2 class="title" id="como-title">Três passos até o socorro chegar</h2>
      <ol class="steps">
        <li class="reveal"><span class="steps__n">1</span><h3>Chame pelo WhatsApp ou telefone</h3><p>Mande sua localização, o tipo de veículo e o que aconteceu.</p></li>
        <li class="reveal"><span class="steps__n">2</span><h3>Acionamos o guincho mais perto</h3><p>A rede escolhe o parceiro mais próximo de você e confirma o valor e a previsão.</p></li>
        <li class="reveal"><span class="steps__n">3</span><h3>Socorro a caminho</h3><p>Você acompanha pelo WhatsApp até o guincho chegar e levar o veículo ao destino.</p></li>
      </ol>
    </div>
  </section>

  <section class="section section--region" id="regiao" aria-labelledby="regiao-title">
    <div class="wrap region">
      <div class="region__text">
        <p class="kicker">${r.slug ? 'Atendimento regional' : 'Cobertura'}</p>
        <h2 class="title" id="regiao-title">Guincho ${esc(r.prep)}, perto de você</h2>
        <p>${esc(r.intro)}</p>
        <h3 class="region__sub">Onde atendemos</h3>
        <ul class="tags">${r.places.map((p) => `<li>${icon('pin', 'ic ic--sm')}${esc(p)}</li>`).join('')}</ul>
        ${r.nearbyText ? `<p class="region__near">Também atendemos ${esc(r.nearbyText)} e todo o DF.</p>` : ''}
      </div>
      <figure class="region__img">
        <img src="/assets/img/sobre.webp" alt="Guincho-plataforma da rede transportando carro em Brasília" width="900" height="600" loading="lazy" decoding="async">
        <figcaption>${SITE.years ? `${SITE.years} anos de estrada no DF` : 'Guincho-plataforma da rede no DF'}</figcaption>
      </figure>
    </div>
  </section>

  <section class="stats" aria-label="Números">
    <ul class="wrap stats__grid">
      ${[
        SITE.jobs && [esc(SITE.jobs), 'atendimentos realizados'],
        SITE.years && [SITE.years, 'anos de experiência'],
        ['24/7', 'atendimento sem pausa'],
        [SERVICES.length, 'serviços de socorro'],
        [VEHICLES.length, 'tipos de veículo'],
        [SITE.phones.length, 'linhas de atendimento'],
      ].filter(Boolean).slice(0, 4).map(([n, t]) => `<li><strong>${n}</strong><span>${t}</span></li>`).join('\n      ')}
    </ul>
  </section>

  <section class="section" id="atendimentos" aria-labelledby="atend-title">
    <div class="wrap">
      <p class="kicker">Atendimentos reais</p>
      <h2 class="title" id="atend-title">Fotos de quem já foi socorrido</h2>
      <p class="lead">Registros de atendimentos da rede no DF.</p>
    </div>
    <ul class="gallery" tabindex="0" aria-label="Galeria de atendimentos">
      ${PHOTOS.map(([f, w, h, alt]) => `<li><img src="/assets/img/${f}.webp" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></li>`).join('\n      ')}
    </ul>
  </section>

  ${SITE.testimonials.length ? `<section class="section section--alt" id="depoimentos" aria-labelledby="dep-title">
    <div class="wrap">
      <p class="kicker">Depoimentos</p>
      <h2 class="title" id="dep-title">Quem chamou, recomenda</h2>
      <div class="quotes">
        ${SITE.testimonials.map(([t, n]) => `<figure class="quote reveal">
          <div class="quote__stars" role="img" aria-label="5 de 5 estrelas">${icon('star', 'ic ic--star').repeat(5)}</div>
          <blockquote><p>${esc(t)}</p></blockquote>
          <figcaption><span class="quote__avatar" aria-hidden="true">${esc(n[0])}</span>${esc(n)}</figcaption>
        </figure>`).join('\n        ')}
      </div>
    </div>
  </section>` : ''}

  <section class="section partner" id="parceiro" aria-labelledby="parceiro-title">
    <div class="wrap partner__in">
      <div>
        <p class="kicker">Para donos de guincho</p>
        <h2 class="title" id="parceiro-title">Seu guincho no mapa de quem precisa</h2>
        <p class="lead">Entre para a rede Guinchos Brasil ${r.slug ? esc(r.prep) : 'da sua região'}. Receba chamados perto de onde você já roda, com uma marca que dá orgulho de vestir.</p>
      </div>
      <a class="btn btn--yellow btn--lg" href="${wa(`Olá! Tenho guincho e quero ser parceiro da Guinchos Brasil ${r.prep}.`)}" target="_blank" rel="noopener">${icon('users')}Quero ser parceiro${icon('arrow', 'ic ic--end')}</a>
    </div>
  </section>

  <section class="section" id="duvidas" aria-labelledby="faq-title">
    <div class="wrap wrap--narrow">
      <p class="kicker">Dúvidas frequentes</p>
      <h2 class="title" id="faq-title">Perguntas sobre guincho ${esc(r.prep)}</h2>
      <div class="faq">
        ${faqs(r).map(([q, a], i) => `<details${i === 0 ? ' open' : ''}>
          <summary>${esc(q)}</summary>
          <p>${esc(a)}</p>
        </details>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="final" aria-labelledby="final-title">
    <div class="wrap final__in">
      <h2 id="final-title">Ninguém fica parado sozinho na estrada.</h2>
      <p>Guincho 24h ${esc(r.prep)}. ${SITE.tagline}</p>
      <div class="hero__ctas">
        <a class="btn btn--dark btn--lg" href="${waMain}" target="_blank" rel="noopener" ${conv}>${icon('wa')}Chamar no WhatsApp</a>
        <a class="btn btn--dark-outline btn--lg" href="${tel(MAIN)}" ${conv}>${icon('phone')}Ligar ${esc(MAIN.label)}</a>
      </div>
    </div>
  </section>
</main>

<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__brand">
      <a class="brand" href="/" aria-label="Guinchos Brasil – início">
        <img src="/assets/brand/logo-horizontal-negativa.svg" alt="Guinchos Brasil" width="236" height="80" loading="lazy" class="brand__logo">
        ${plate(r, 'plate--nav')}
      </a>
      <p>Plataforma de socorro e conexão por geolocalização. ${r.slug && r.name !== 'DF' ? `Guincho 24h ${esc(r.prep)} e em todo o Distrito Federal.` : 'Guincho 24h em todo o Distrito Federal e no Entorno.'}</p>
      <p class="footer__sign">${SITE.tagline}</p>
    </div>
    <div>
      <h2 class="footer__h">Atendimento 24h</h2>
      <ul class="footer__list">
        ${SITE.phones.map((p) => `<li><a href="${tel(p)}" ${conv}>${icon('phone', 'ic ic--sm')}${esc(p.label)}</a> <a class="footer__wa" href="https://wa.me/${p.e164}" target="_blank" rel="noopener" aria-label="WhatsApp ${esc(p.label)}" ${conv}>${icon('wa', 'ic ic--sm')}</a></li>`).join('\n        ')}
        <li><a href="mailto:${SITE.email}">${icon('mail', 'ic ic--sm')}${esc(SITE.email)}</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer__h">Serviços</h2>
      <ul class="footer__list">
        ${SERVICES.map(([, n]) => `<li><a href="#servicos">${esc(n)}</a></li>`).join('\n        ')}
        <li><a href="#parceiro">Seja parceiro</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer__h">${r.slug ? 'Regiões próximas' : 'Regiões atendidas'}</h2>
      <ul class="footer__list footer__list--cols">
        ${others.map((o) => `<li><a href="https://${o.host}/">${o.slug ? `Guincho ${esc(o.prep)}` : 'Guinchos Brasil'}</a></li>`).join('\n        ')}
      </ul>
    </div>
  </div>
  <p class="footer__bar">© ${year} Guinchos Brasil. Todos os direitos reservados. · Página atualizada em <time datetime="${SITE.updated}">${new Date(`${SITE.updated}T12:00:00Z`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time>.</p>
</footer>

<div class="dock" role="group" aria-label="Chamar guincho">
  <a class="dock__btn dock__btn--call" href="${tel(MAIN)}" ${conv}>${icon('phone')}Ligar</a>
  <a class="dock__btn dock__btn--wa" href="${waMain}" target="_blank" rel="noopener" ${conv}>${icon('wa')}WhatsApp</a>
</div>

<script src="/main.js" defer></script>
</body>
</html>
`;
}
