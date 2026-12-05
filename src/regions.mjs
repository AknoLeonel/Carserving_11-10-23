// Uma entrada por domínio. O build gera uma página estática por região
// (title, description, canonical, H1, JSON-LD e imagem de compartilhamento próprios).
//
// Campos:
//   slug        pasta gerada em /r/<slug>/ (vazio = página principal, gerada em /r/brasil/)
//   host        domínio (sem www; o canonical usa https://www.<host>/)
//   name        nome da região como aparece no texto
//   plate       nome na placa regional, em caixa alta. Regra do manual: mais de
//               10 letras quebra em duas linhas (use \n no ponto da quebra)
//   prep        preposição + nome ("no Guará", "em Taguatinga")
//   title       até 60 caracteres
//   description até 160 caracteres (o build confere)
//   intro       parágrafo único da região (evita conteúdo duplicado entre domínios)
//   places      vias, setores e pontos de referência DENTRO da região
//   nearby      regiões vizinhas (não repetir o que já está em places)
//   nearbyText  as vizinhas escritas com artigo, para usar no meio da frase

export const SITE = {
  brand: 'Guinchos Brasil',
  tagline: 'O socorro está mais perto.',
  phones: [
    { e164: '5561981849206', label: '(61) 9 8184-9206', main: true },
    { e164: '5561999998855', label: '(61) 9 9999-8855' },
    { e164: '5561999997853', label: '(61) 9 9999-7853' },
    { e164: '5561995541438', label: '(61) 9 9554-1438' },
  ],
  email: 'autosocorrodf@gmail.com',
  gadsId: 'AW-17648210471',
  // Conversão do Google Ads por tipo de clique. Hoje os dois usam o mesmo rótulo.
  // [CONFIRMAR] Crie no Google Ads uma ação "Clique no WhatsApp" e outra "Clique no telefone"
  // (Metas → Conversões → Site, configuração manual) e troque cada rótulo aqui.
  gadsConversions: {
    whatsapp: 'AW-17648210471/ULNbCLGY5sobEKekqd9B',
    phone: 'AW-17648210471/ULNbCLGY5sobEKekqd9B',
  },
  // [CONFIRMAR] ID de medição do GA4 (G-XXXXXXXXXX). Vazio: os eventos click_whatsapp e
  // click_phone não são enviados.
  ga4Id: '',
  // Números e depoimentos só entram com fonte confirmada: a IA repete o que está na
  // página. null ou lista vazia esconde o item. [CONFIRMAR] com a empresa.
  years: null, // ex.: 20 (anos de mercado)
  jobs: null, // ex.: '12 mil+' (atendimentos realizados)
  testimonials: [], // [['texto do cliente', 'Nome S.'], ...], só depoimentos reais e autorizados
  // Data da última revisão do conteúdo (aparece no rodapé e no JSON-LD). Atualize ao mudar o texto.
  updated: '2026-12-05',
  mainHost: 'guinchosbrasil.com.br',
};

export const canonical = (host) => `https://www.${host}/`;

// index: false em uma região → a página sai com <meta name="robots" content="noindex, follow">
// e um sitemap vazio. Serve para domínio que fica só como landing do Google Ads (o Ads não
// depende de indexação). Padrão: indexada. Decisão domínio a domínio, com o Pedro.
export const REGIONS = [
  {
    slug: '',
    host: 'guinchosbrasil.com.br',
    name: 'Distrito Federal',
    plate: '',
    prep: 'no DF',
    title: 'Guinchos Brasil | Guincho 24h no DF e Entorno',
    description:
      'Carro parou no DF? A Guinchos Brasil chama o guincho parceiro mais perto de você, 24h. Reboque de carro, moto e utilitário, pane seca, bateria e pneu.',
    intro:
      'A Guinchos Brasil conecta quem está com o carro parado ao guincho parceiro mais próximo. Atendemos todas as regiões administrativas do Distrito Federal e o Entorno, de dia, de noite, no fim de semana e no feriado.',
    places: ['Plano Piloto', 'Guará', 'Águas Claras', 'Taguatinga', 'Ceilândia', 'Vicente Pires', 'Lago Sul', 'Sudoeste', 'Núcleo Bandeirante', 'Recanto das Emas', 'Entorno do DF'],
    nearby: [],
    nearbyText: '',
  },
  {
    slug: 'guara',
    host: 'guinchoguaradf.com.br',
    name: 'Guará',
    plate: 'GUARÁ',
    prep: 'no Guará',
    title: 'Guincho 24h no Guará – DF | Guinchos Brasil',
    description:
      'Carro parou no Guará? Chame o guincho mais perto agora. Reboque 24h de carro, moto e utilitário, pane seca, bateria e pneu no Guará I, Guará II e SIA.',
    intro:
      'Do Guará I ao Guará II, passando pela EPTG, pela EPGU e pelo SIA, a nossa rede tem guincho circulando perto de você. Quem mora ou trabalha no Guará não precisa esperar um reboque vindo do outro lado do DF.',
    places: ['Guará I', 'Guará II', 'Lúcio Costa', 'SIA', 'Park Sul', 'EPTG', 'EPGU', 'Feira do Guará'],
    nearby: ['Águas Claras', 'Núcleo Bandeirante', 'Sudoeste', 'Park Way'],
    nearbyText: 'Águas Claras, o Núcleo Bandeirante, o Sudoeste e o Park Way',
  },
  {
    slug: 'aguas-claras',
    host: 'guinchoaguasclaras.com.br',
    name: 'Águas Claras',
    plate: 'ÁGUAS\nCLARAS',
    prep: 'em Águas Claras',
    title: 'Guincho 24h em Águas Claras – DF | Guinchos Brasil',
    description:
      'Carro parou em Águas Claras? Guincho 24h perto de você, inclusive em garagem de prédio. Reboque, pane seca, bateria e pneu na EPTG e em Arniqueira.',
    intro:
      'Em Águas Claras muita pane acontece na garagem do prédio ou na saída da EPTG. Nossos parceiros conhecem as avenidas Araucárias, Castanheiras e Pau-Brasil e sabem retirar o carro do subsolo com cuidado.',
    places: ['Av. das Araucárias', 'Av. das Castanheiras', 'Av. Pau-Brasil', 'EPTG', 'Areal', 'Estações do metrô'],
    nearby: ['Taguatinga', 'Vicente Pires', 'Guará', 'Arniqueira'],
    nearbyText: 'Taguatinga, Vicente Pires, o Guará e Arniqueira',
  },
  {
    slug: 'asa-norte',
    host: 'guinchoasanorte.com.br',
    name: 'Asa Norte',
    plate: 'ASA NORTE',
    prep: 'na Asa Norte',
    title: 'Guincho 24h na Asa Norte – Brasília | Guinchos Brasil',
    description:
      'Carro parou na Asa Norte? Chame o guincho mais perto agora. Reboque 24h, pane seca, bateria e troca de pneu na W3 Norte, L2 Norte, Eixão e UnB.',
    intro:
      'Na Asa Norte atendemos das quadras 100 às 900, na W3, na L2 e no Eixão. Também atendemos estudantes e servidores na UnB e no Setor de Autarquias, onde o carro fica parado o dia todo e a bateria costuma pedir socorro.',
    places: ['W3 Norte', 'L2 Norte', 'Eixão Norte', 'UnB', 'Setor Hoteleiro Norte', 'Setor de Autarquias Norte'],
    nearby: ['Asa Sul', 'Noroeste', 'Lago Norte', 'Cruzeiro'],
    nearbyText: 'a Asa Sul, o Noroeste, o Lago Norte e o Cruzeiro',
  },
  {
    slug: 'asa-sul',
    host: 'guinchoasasul.com.br',
    name: 'Asa Sul',
    plate: 'ASA SUL',
    prep: 'na Asa Sul',
    title: 'Guincho 24h na Asa Sul – Brasília | Guinchos Brasil',
    description:
      'Carro parou na Asa Sul? Guincho 24h perto de você. Reboque de carro e moto, pane seca, bateria e pneu na W3 Sul, L2 Sul, Eixão e Setor Comercial Sul.',
    intro:
      'Na Asa Sul a pane costuma aparecer no horário de pico da W3, na L2 ou no estacionamento do Setor Comercial e do Hospitalar. Nossos parceiros conhecem as quadras e chegam pelo caminho mais curto.',
    places: ['W3 Sul', 'L2 Sul', 'Eixão Sul', 'Setor Comercial Sul', 'Setor Hospitalar Sul', 'Parque da Cidade'],
    nearby: ['Asa Norte', 'Sudoeste', 'Lago Sul', 'Cruzeiro'],
    nearbyText: 'a Asa Norte, o Sudoeste, o Lago Sul e o Cruzeiro',
  },
  {
    slug: 'taguatinga',
    host: 'guinchotaguatinga.com.br',
    name: 'Taguatinga',
    plate: 'TAGUATINGA',
    prep: 'em Taguatinga',
    title: 'Guincho 24h em Taguatinga – DF | Guinchos Brasil',
    description:
      'Carro parou em Taguatinga? Chame o guincho mais perto agora. Reboque 24h, pane seca, bateria e pneu na Av. Comercial, nos Pistões e na EPTG.',
    intro:
      'Taguatinga tem trânsito pesado na Avenida Comercial, nos Pistões e na Hélio Prates. Com parceiros na própria cidade, o guincho não precisa atravessar o DF para chegar até você.',
    places: ['Taguatinga Centro', 'Taguatinga Norte', 'Taguatinga Sul', 'Av. Comercial', 'Pistão Sul', 'Pistão Norte', 'Av. Hélio Prates', 'EPTG'],
    nearby: ['Águas Claras', 'Ceilândia', 'Vicente Pires', 'Samambaia'],
    nearbyText: 'Águas Claras, Ceilândia, Vicente Pires e Samambaia',
  },
  {
    slug: 'vicente-pires',
    host: 'guinchovicentepires.com.br',
    name: 'Vicente Pires',
    plate: 'VICENTE\nPIRES',
    prep: 'em Vicente Pires',
    title: 'Guincho 24h em Vicente Pires – DF | Guinchos Brasil',
    description:
      'Carro parou em Vicente Pires? Guincho 24h perto de você. Reboque de carro, moto e utilitário, pane seca, bateria e pneu na EPTG e na Estrutural.',
    intro:
      'Em Vicente Pires as ruas internas e as chácaras exigem quem conhece o caminho. Atendemos todas as ruas e chácaras da cidade, a EPTG e a Via Estrutural, inclusive à noite.',
    places: ['Rua 3', 'Rua 4', 'Rua 8', 'Rua 10', 'Rua 12', 'EPTG', 'Via Estrutural', 'Colônia Agrícola Samambaia'],
    nearby: ['Taguatinga', 'Águas Claras', 'Guará', 'Estrutural'],
    nearbyText: 'Taguatinga, Águas Claras, o Guará e a Estrutural',
  },
  {
    slug: 'lago-sul',
    host: 'guincholagosul.com.br',
    name: 'Lago Sul',
    plate: 'LAGO SUL',
    prep: 'no Lago Sul',
    title: 'Guincho 24h no Lago Sul – Brasília | Guinchos Brasil',
    description:
      'Carro parou no Lago Sul? Guincho 24h com plataforma para carros de alto valor. Reboque, bateria e pneu nas QIs, na Ponte JK e perto do aeroporto.',
    intro:
      'No Lago Sul atendemos as QIs e QLs, a Ponte JK, a EPDB e o entorno do Aeroporto de Brasília. Carros de alto valor viajam em plataforma, com cinta nas rodas e sem arrastar.',
    places: ['QIs e QLs', 'Ponte JK', 'Ponte das Garças', 'EPDB', 'Aeroporto de Brasília', 'Dom Bosco'],
    nearby: ['Asa Sul', 'Jardim Botânico', 'São Sebastião', 'Paranoá'],
    nearbyText: 'a Asa Sul, o Jardim Botânico, São Sebastião e o Paranoá',
  },
  {
    slug: 'sudoeste',
    host: 'guinchosudoeste.com.br',
    name: 'Sudoeste',
    plate: 'SUDOESTE',
    prep: 'no Sudoeste',
    title: 'Guincho 24h no Sudoeste – Brasília | Guinchos Brasil',
    description:
      'Carro parou no Sudoeste? Chame o guincho mais perto agora. Reboque 24h, pane seca, bateria e pneu no Sudoeste, na Octogonal e no Eixo Monumental.',
    intro:
      'No Sudoeste e na Octogonal muita pane acontece na garagem do prédio ou na saída do Eixo Monumental. Nossos parceiros conhecem as quadras e chegam rápido pelo Parque da Cidade e pela EPIA.',
    places: ['Quadras do Sudoeste', 'Octogonal', 'Eixo Monumental', 'EPIA', 'Setor Militar Urbano'],
    nearby: ['Cruzeiro', 'Asa Sul', 'Asa Norte', 'Guará'],
    nearbyText: 'o Cruzeiro, a Asa Sul, a Asa Norte e o Guará',
  },
  {
    slug: 'ceilandia',
    host: 'guinchoceilandia.com.br',
    name: 'Ceilândia',
    plate: 'CEILÂNDIA',
    prep: 'em Ceilândia',
    title: 'Guincho 24h em Ceilândia – DF | Guinchos Brasil',
    description:
      'Carro parou em Ceilândia? Guincho 24h perto de você. Reboque de carro, moto e utilitário, pane seca, bateria e pneu na Hélio Prates e na BR-070.',
    intro:
      'Ceilândia é grande, e o guincho certo é o que já está por perto. Atendemos a Hélio Prates, a BR-070, o Setor O, o P Sul, o P Norte e o Setor de Indústria.',
    places: ['Av. Hélio Prates', 'BR-070', 'Setor O', 'P Sul', 'P Norte', 'Setor de Indústria'],
    nearby: ['Taguatinga', 'Sol Nascente', 'Samambaia', 'Brazlândia', 'Águas Lindas de Goiás'],
    nearbyText: 'Taguatinga, o Sol Nascente, Samambaia, Brazlândia e Águas Lindas de Goiás, no Entorno',
  },
  {
    slug: 'recanto-das-emas',
    host: 'guinchorecantodasemas.com.br',
    name: 'Recanto das Emas',
    plate: 'RECANTO\nDAS EMAS',
    prep: 'no Recanto das Emas',
    title: 'Guincho 24h no Recanto das Emas – DF | Guinchos Brasil',
    description:
      'Carro parou no Recanto das Emas? Chame o guincho mais perto agora. Reboque 24h, pane seca, bateria e pneu nas quadras, na DF-001 e na BR-060.',
    intro:
      'No Recanto das Emas atendemos as quadras da cidade, a Vargem da Bênção e as rodovias DF-001 e BR-060. Na rodovia, quebrar exige sinalização e rapidez: o guincho chega, isola a área e tira o carro da pista.',
    places: ['Quadras do Recanto', 'Vargem da Bênção', 'DF-001', 'BR-060'],
    nearby: ['Riacho Fundo II', 'Samambaia', 'Gama', 'Riacho Fundo'],
    nearbyText: 'o Riacho Fundo II, Samambaia, o Gama e o Riacho Fundo',
  },
  {
    slug: 'nucleo-bandeirante',
    host: 'guinchobandeirante.com.br',
    name: 'Núcleo Bandeirante',
    plate: 'NÚCLEO\nBANDEIRANTE',
    prep: 'no Núcleo Bandeirante',
    title: 'Guincho 24h no Núcleo Bandeirante | Guinchos Brasil',
    description:
      'Carro parou no Núcleo Bandeirante? Guincho 24h perto de você. Reboque, pane seca, bateria e pneu na Av. Central, na EPIA e na EPNB.',
    intro:
      'O Núcleo Bandeirante fica no cruzamento de vias que muita gente usa todo dia: a EPIA, a EPNB e a saída para o Park Way. Ali o guincho certo chega rápido e tira o carro da pista com segurança.',
    places: ['Av. Central', 'Metropolitana', 'EPIA', 'EPNB'],
    nearby: ['Park Way', 'Candangolândia', 'Riacho Fundo', 'Guará'],
    nearbyText: 'o Park Way, a Candangolândia, o Riacho Fundo e o Guará',
  },
  {
    slug: 'brasilia',
    host: 'guinchobrasilia.com.br',
    name: 'Brasília',
    plate: 'BRASÍLIA',
    prep: 'em Brasília',
    title: 'Guincho 24h em Brasília – Plano Piloto | Guinchos Brasil',
    description:
      'Carro parou no centro de Brasília? Guincho 24h perto de você na Esplanada, na Rodoviária, no Eixo Monumental e nos Setores Comercial e Bancário.',
    intro:
      'No centro de Brasília atendemos a Esplanada dos Ministérios, a Rodoviária, o Eixo Monumental e os Setores Comercial, Bancário e Hoteleiro. Mandamos o parceiro disponível mais perto do seu ponto.',
    places: ['Esplanada dos Ministérios', 'Rodoviária do Plano Piloto', 'Eixo Monumental', 'Setor Comercial', 'Setor Bancário', 'Setor Hoteleiro'],
    nearby: ['Asa Norte', 'Asa Sul', 'Sudoeste', 'Cruzeiro'],
    nearbyText: 'a Asa Norte, a Asa Sul, o Sudoeste e o Cruzeiro',
  },
  {
    slug: '24-horas-df',
    host: 'guincho24horasdf.com.br',
    name: 'DF',
    plate: '24 HORAS DF',
    prep: 'no DF',
    title: 'Guincho 24 Horas no DF, de Madrugada | Guinchos Brasil',
    description:
      'Precisa de guincho 24 horas no DF? Atendemos de madrugada, no fim de semana, no feriado e nas rodovias: BR-040, BR-060, BR-070 e DF-001.',
    intro:
      'Pane não marca hora. De madrugada, no domingo ou na rodovia, a rede mantém guinchos de plantão no DF. Você chama pelo WhatsApp ou por telefone e recebe a previsão de chegada.',
    places: ['BR-040', 'BR-060', 'BR-070', 'BR-020', 'DF-001', 'Via Estrutural'],
    nearby: [],
    nearbyText: '',
  },
];
