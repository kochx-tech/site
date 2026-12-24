export type Lang = 'pt' | 'en'

export type ProductState = 'live' | 'demo' | 'paused' | 'idea'

export interface Product {
  n: string
  name: string
  kind: string
  d: string
  points?: string[]
  status: string
  state: ProductState
  href?: string
  steps?: string[]
}

const pt = {
  meta: {
    title: 'KochX Technologies — Software sob medida',
    description: 'Software sob medida: web, mobile e APIs. Escopo fechado, prazo real. Excelência como padrão.',
  },
  nav: [
    { id: 'marca', label: 'A marca' },
    { id: 'servicos', label: 'O que fazemos' },
    { id: 'produtos', label: 'Produtos' },
    { id: 'processo', label: 'Como trabalhamos' },
    { id: 'contato', label: 'Contato' },
  ],
  menu: 'Menu',
  cta: 'Fale com a gente',
  hero: {
    label: 'KOCHX TECHNOLOGIES',
    lines: ['Excelência', 'como padrão.'],
    sub: 'Software sob medida — web, mobile e APIs. Escopo fechado, prazo real.',
    primary: 'Fale com a gente',
    secondary: 'O que fazemos',
    scroll: 'ROLE',
    ticker: ['Web apps', 'Apps mobile', 'APIs e integrações', 'Escopo fechado', 'Prazo real', 'Testes e documentação junto da entrega'],
  },
  brand: {
    label: '01 — A MARCA / THE BRAND',
    title: ['Um nome,', 'duas heranças.'],
    p1: ['Koch', ' é sobrenome alemão — pronunciado ', 'Kôh', '. Traz origem, ofício e a ideia de trabalho bem-feito passado adiante.'],
    p2: ['X', ' é ', 'Chi', ', a primeira letra de ', 'Χριστός', '. Em código, é também o cruzamento de > e <: a marca do desenvolvedor.'],
    p3: 'O símbolo leva essa raiz adiante no hexagrama — dois triângulos idênticos e invertidos, construção modular pura, e a forma hexagonal que a engenharia adotou como sua.',
    caption: 'German surname · Greek Chi · a hexagram built from twelve identical modules.',
    symbolNote: 'Doze módulos idênticos. O símbolo não é desenhado: é montado.',
  },
  positioning: {
    label: '02 — POSICIONAMENTO / POSITIONING',
    title: 'Excelência como padrão.',
    sub: 'Excellence by default. — Colossenses 3:23',
    cols: [
      { k: 'O QUE ENTREGAMOS', v: 'Web apps sob medida, aplicativos mobile e APIs e integrações de backend.' },
      { k: 'COMO TRABALHAMOS', v: 'Poucos projetos por vez, escopo claro, código que outro time consegue manter.' },
      { k: 'O QUE NOS MOVE', v: 'Fazer bem feito porque é certo fazer bem feito — não porque alguém está olhando.' },
    ],
  },
  services: {
    label: '03 — O QUE FAZEMOS / WHAT WE DO',
    title: ['Software', 'sob medida.'],
    sub: 'Uma software house enxuta. Escopo fechado, prazo real e código que outro time consegue manter depois.',
    items: [
      { n: '01', glyph: '</>', t: 'Web apps', k: 'SISTEMAS SOB MEDIDA', d: 'Sistemas web desenhados para o seu processo, não adaptados de um modelo pronto.' },
      { n: '02', glyph: '[ ]', t: 'Apps mobile', k: 'IOS E ANDROID', d: 'Aplicativos para iOS e Android, com a mesma disciplina de escopo e de entrega.' },
      { n: '03', glyph: '{ }', t: 'APIs e integrações', k: 'BACKEND E DADOS', d: 'APIs, integrações e backend documentados e testados, prontos para evoluir.' },
    ],
  },
  products: {
    label: '04 — PRODUTOS / PRODUCTS',
    title: ['Produtos', 'próprios.'],
    sub: 'Projetos da KochX, fora do trabalho para clientes. Um já no ar, os outros em demonstração, pausados ou ainda no papel.',
    open: 'Ver no GitHub',
    soon: 'Mais detalhes em breve.',
    items: [
      {
        n: '01',
        name: 'DevFlow',
        kind: 'FERRAMENTA PARA DEVS · CÓDIGO ABERTO',
        d: 'Fluxos de desenvolvimento com agentes de IA para o Claude Code. Cinco etapas, três fluxos: feature, correção de bug e tarefas sem escopo claro. O modelo mais barato que dá conta de cada etapa.',
        status: 'NO AR · V1.0',
        state: 'live',
        href: 'https://github.com/kochx-tech/devflow',
        steps: ['Planejar', 'Construir', 'Testar', 'Revisar', 'Explicar'],
      },
      {
        n: '02',
        name: 'Kovy',
        kind: 'DELIVERY PARA O COMÉRCIO LOCAL',
        d: 'Delivery para mercados, padarias, sorveterias e outros comércios, com controle de estoque dentro do app e custo previsível para o estabelecimento.',
        points: [
          'Estoque integrado: o app inativa um produto ou lanche quando falta ingrediente.',
          'Entrega do seu jeito: entregadores gerais ou frota própria, com assalariados ou freelancers.',
          'Sem comissão por venda ou entrega. Taxa de ativação por funcionalidade e mensalidade, com o plano montado pela loja.',
          'Rastreio do entregador em tempo real no mapa, para o cliente não ficar sem saber onde está o pedido.',
          'Atendimento por IA no WhatsApp: gera pedidos e responde dúvidas.',
        ],
        status: 'EM DEMONSTRAÇÃO',
        state: 'demo',
      },
      {
        n: '03',
        name: 'Growly',
        kind: 'FINANÇAS PESSOAIS',
        d: 'Centraliza ganhos e gastos de uma pessoa em um só lugar, para entender o orçamento e planejar as próximas compras.',
        points: [
          'Sugestões de investimento com IA.',
          'Gráfico de quando as contas dão alívio.',
          'Simulação de uma nova conta ou compra, para ver como fica o orçamento.',
          'Meta: importar ganhos e gastos direto dos bancos via Open Finance, sem cadastro manual.',
        ],
        status: 'PAUSADO · AGUARDA OPEN FINANCE',
        state: 'paused',
      },
      {
        n: '04',
        name: 'Mahlzy',
        kind: 'NUTRIÇÃO',
        d: 'App para registrar e acompanhar a dieta com o mínimo de esforço.',
        points: [
          'Tire uma foto da refeição e o app reconhece o que está no prato.',
          'Perguntas sobre o modo de preparo, para o registro ficar certo.',
          'Dicas de ajuste na dieta para melhorar os resultados.',
        ],
        status: 'EM PLANEJAMENTO',
        state: 'idea',
      },
    ] as Product[],
  },
  process: {
    label: '05 — COMO TRABALHAMOS / HOW WE WORK',
    title: ['Poucos projetos', 'por vez.'],
    steps: [
      { t: 'Escopo e prazo por escrito, antes de começar.', d: 'Você sabe o que será entregue e quando, antes da primeira linha de código.' },
      { t: 'Testes e documentação junto da entrega.', d: 'Não é um extra no fim: faz parte do que é entregue, no mesmo prazo.' },
      { t: 'Sem surpresa no final.', d: 'Dizemos o que não dá para fazer antes de dizerem por nós.' },
    ],
    voiceLabel: 'TOM DE VOZ / PRINCÍPIOS',
    voice: [
      { k: 'Direto', v: 'Frase curta. Verbo antes de adjetivo. Sem rodeio.' },
      { k: 'Concreto', v: 'Prazo, escopo e número no lugar de promessa vaga.' },
      { k: 'Honesto', v: 'Dizemos o que não dá para fazer antes de dizerem por nós.' },
      { k: 'Sóbrio', v: 'Sem emoji, sem hype, sem jargão de venda.' },
    ],
  },
  name: {
    label: '06 — O NOME / THE NAME',
    lines: [
      { a: 'Koch', b: ', sobrenome alemão.' },
      { a: 'X', b: ', o Chi de ' },
      { a: '', b: 'E, em código, o cruzamento de > e <.' },
    ],
    greek: 'Χριστός',
    hint: 'ARRASTE O MOUSE · > + < = X',
  },
  contact: {
    label: '07 — CONTATO / CONTACT',
    title: ['Tem um projeto?', 'Vamos conversar.'],
    email: 'contato@kochx.com.br',
    copy: 'COPIAR',
    copied: 'COPIADO',
    quote: 'Tudo o que fizerem, façam de todo o coração.',
    quoteRef: 'Colossenses 3:23 — a origem da nossa tagline.',
  },
  footer: {
    rights: '© 2026 KochX Technologies. Todos os direitos reservados.',
    top: 'VOLTAR AO TOPO',
    company: [
      { k: 'RAZÃO SOCIAL', v: 'KochX Technologies LTDA' },
      { k: 'CNPJ', v: '63.918.303/0001-08' },
      { k: 'ABERTURA', v: '03/12/2025' },
      { k: 'ENDEREÇO', v: 'Rua Tancredo Neves, 1326 · Rio Branco · Rolante/RS · CEP 95690-000' },
      { k: 'ATIVIDADE', v: '62.02-3-00 · Desenvolvimento e licenciamento de programas de computador customizáveis' },
    ],
  },
}

const en: typeof pt = {
  meta: {
    title: 'KochX Technologies — Custom software',
    description: 'Custom software: web, mobile and APIs. Fixed scope, real deadlines. Excellence by default.',
  },
  nav: [
    { id: 'marca', label: 'The brand' },
    { id: 'servicos', label: 'What we do' },
    { id: 'produtos', label: 'Products' },
    { id: 'processo', label: 'How we work' },
    { id: 'contato', label: 'Contact' },
  ],
  menu: 'Menu',
  cta: 'Get in touch',
  hero: {
    label: 'KOCHX TECHNOLOGIES',
    lines: ['Excellence', 'by default.'],
    sub: 'Custom software — web, mobile and APIs. Fixed scope, real deadlines.',
    primary: 'Get in touch',
    secondary: 'What we do',
    scroll: 'SCROLL',
    ticker: ['Web apps', 'Mobile apps', 'APIs and integrations', 'Fixed scope', 'Real deadlines', 'Tests and documentation delivered together'],
  },
  brand: {
    label: '01 — THE BRAND / A MARCA',
    title: ['One name,', 'two legacies.'],
    p1: ['Koch', ' is a German surname — pronounced ', 'Kôh', '. It carries origin, craft and the idea of well-made work passed on.'],
    p2: ['X', ' is ', 'Chi', ', the first letter of ', 'Χριστός', '. In code, it is also the crossing of > and <: the developer’s mark.'],
    p3: 'The symbol carries that root forward in the hexagram — two identical, inverted triangles, pure modular construction, and the hexagonal shape engineering adopted as its own.',
    caption: 'German surname · Greek Chi · a hexagram built from twelve identical modules.',
    symbolNote: 'Twelve identical modules. The symbol is not drawn: it is assembled.',
  },
  positioning: {
    label: '02 — POSITIONING / POSICIONAMENTO',
    title: 'Excellence by default.',
    sub: 'Excelência como padrão. — Colossians 3:23',
    cols: [
      { k: 'WHAT WE DELIVER', v: 'Custom web apps, mobile applications, and backend APIs and integrations.' },
      { k: 'HOW WE WORK', v: 'Few projects at a time, clear scope, code another team can maintain.' },
      { k: 'WHAT DRIVES US', v: 'Doing it well because it is right to do it well — not because someone is watching.' },
    ],
  },
  services: {
    label: '03 — WHAT WE DO / O QUE FAZEMOS',
    title: ['Custom', 'software.'],
    sub: 'A lean software house. Fixed scope, real deadlines and code another team can maintain later.',
    items: [
      { n: '01', glyph: '</>', t: 'Web apps', k: 'CUSTOM SYSTEMS', d: 'Web systems designed around your process, not adapted from an off-the-shelf template.' },
      { n: '02', glyph: '[ ]', t: 'Mobile apps', k: 'IOS AND ANDROID', d: 'iOS and Android applications, with the same discipline in scope and delivery.' },
      { n: '03', glyph: '{ }', t: 'APIs and integrations', k: 'BACKEND AND DATA', d: 'Documented, tested APIs, integrations and backend, ready to evolve.' },
    ],
  },
  products: {
    label: '04 — PRODUCTS / PRODUTOS',
    title: ['Our own', 'products.'],
    sub: 'KochX projects, outside client work. One live, the others in demo, paused or still on paper.',
    open: 'View on GitHub',
    soon: 'More details soon.',
    items: [
      {
        n: '01',
        name: 'DevFlow',
        kind: 'DEVELOPER TOOL · OPEN SOURCE',
        d: 'Development workflows with AI agents for Claude Code. Five stages, three flows: feature, bug fix and tasks with no clear scope. The cheapest model that gets each stage done.',
        status: 'LIVE · V1.0',
        state: 'live',
        href: 'https://github.com/kochx-tech/devflow',
        steps: ['Plan', 'Build', 'Test', 'Review', 'Explain'],
      },
      {
        n: '02',
        name: 'Kovy',
        kind: 'DELIVERY FOR LOCAL BUSINESSES',
        d: 'Delivery for supermarkets, bakeries, ice cream shops and other local businesses, with stock control built into the app and predictable costs for the store.',
        points: [
          'Integrated stock: the app deactivates a product or dish when an ingredient runs out.',
          'Delivery your way: general couriers or your own fleet, salaried or freelance.',
          'No commission on sales or deliveries. An activation fee per feature plus a monthly fee, with the plan built by the store.',
          'Live courier tracking on a map, so customers are never left wondering where the order is.',
          'AI support on WhatsApp: creates orders and answers questions.',
        ],
        status: 'IN DEMO',
        state: 'demo',
      },
      {
        n: '03',
        name: 'Growly',
        kind: 'PERSONAL FINANCE',
        d: 'Brings a person’s income and expenses into one place, to understand the budget and plan the next purchases.',
        points: [
          'AI investment suggestions.',
          'A chart of when the bills ease up.',
          'Simulation of a new bill or purchase, to see how the budget would look.',
          'Goal: import income and expenses straight from banks through Open Finance, with no manual entry.',
        ],
        status: 'PAUSED · WAITING ON OPEN FINANCE',
        state: 'paused',
      },
      {
        n: '04',
        name: 'Mahlzy',
        kind: 'NUTRITION',
        d: 'An app to log and follow a diet with as little effort as possible.',
        points: [
          'Take a photo of the meal and the app recognizes what is on the plate.',
          'Questions about how it was prepared, so the log is accurate.',
          'Diet adjustment tips to improve results.',
        ],
        status: 'PLANNING',
        state: 'idea',
      },
    ] as Product[],
  },
  process: {
    label: '05 — HOW WE WORK / COMO TRABALHAMOS',
    title: ['Few projects', 'at a time.'],
    steps: [
      { t: 'Scope and deadline in writing, before we start.', d: 'You know what will be delivered and when, before the first line of code.' },
      { t: 'Tests and documentation delivered together.', d: 'Not an extra at the end: part of what is delivered, on the same deadline.' },
      { t: 'No surprises at the end.', d: 'We say what cannot be done before others say it for us.' },
    ],
    voiceLabel: 'TONE OF VOICE / PRINCIPLES',
    voice: [
      { k: 'Direct', v: 'Short sentences. Verb before adjective. No detours.' },
      { k: 'Concrete', v: 'Deadlines, scope and numbers instead of vague promises.' },
      { k: 'Honest', v: 'We say what cannot be done before others say it for us.' },
      { k: 'Sober', v: 'No emoji, no hype, no sales jargon.' },
    ],
  },
  name: {
    label: '06 — THE NAME / O NOME',
    lines: [
      { a: 'Koch', b: ', a German surname.' },
      { a: 'X', b: ', the Chi of ' },
      { a: '', b: 'And, in code, the crossing of > and <.' },
    ],
    greek: 'Χριστός',
    hint: 'MOVE THE MOUSE · > + < = X',
  },
  contact: {
    label: '07 — CONTACT / CONTATO',
    title: ['Have a project?', 'Let’s talk.'],
    email: 'contato@kochx.com.br',
    copy: 'COPY',
    copied: 'COPIED',
    quote: 'Whatever you do, work at it with all your heart.',
    quoteRef: 'Colossians 3:23 — the origin of our tagline.',
  },
  footer: {
    rights: '© 2026 KochX Technologies. All rights reserved.',
    top: 'BACK TO TOP',
    company: [
      { k: 'LEGAL NAME', v: 'KochX Technologies LTDA' },
      { k: 'CNPJ', v: '63.918.303/0001-08' },
      { k: 'FOUNDED', v: '12/03/2025' },
      { k: 'ADDRESS', v: 'Rua Tancredo Neves, 1326 · Rio Branco · Rolante/RS · Brazil · ZIP 95690-000' },
      { k: 'ACTIVITY', v: '62.02-3-00 · Custom software development and licensing' },
    ],
  },
}

export const content: Record<Lang, typeof pt> = { pt, en }
export type Content = typeof pt
