import type { Lang } from '../content'

/* Textos da página /kovy. Fonte: "Kovy — Apresentação para comerciantes de Rolante-RS" e o protótipo kovy-web.
   Sem valores: os preços da demonstração ainda serão definidos com os primeiros parceiros.
   O Kovy ganha só com a ativação e a mensalidade: nada sobre vendas e nada sobre entregas, inclusive na frota aberta. */

export interface Module {
  id: string
  name: string
  d: string
  /** módulos que precisam estar ligados antes */
  needs?: string
  required?: boolean
}

const pt = {
  meta: {
    title: 'Kovy — Delivery sem comissão para o comércio local | KochX',
    description: 'Kovy é o delivery sem comissão por venda ou entrega para o comércio de Rolante-RS: estoque integrado, rastreio e WhatsApp com IA. Um projeto KochX.',
  },
  back: 'KochX',
  backLabel: 'Voltar ao site da KochX',
  status: 'Em validação com o comércio',
  hero: {
    title: 'O delivery que cabe no bolso do comércio de Rolante',
    sub: 'Estoque que se cuida sozinho, entrega do seu jeito, rastreio em tempo real e atendimento pelo WhatsApp. Sem comissão por venda ou entrega.',
    cta: 'Quero conversar',
    more: 'Montar meu plano',
    map: 'Mapa das ruas de Rolante com uma entrega saindo da padaria até o bairro Morada do Sol',
    from: 'Padaria',
    to: 'Cliente',
    card: 'Pedido a caminho',
    cardSub: 'Rota simulada pelas ruas da cidade',
  },
  film: {
    title: 'O Kovy em 2 minutos',
    p: 'O próprio pedido conta a história: o que dá errado na loja, na rua e em casa, e como o Kovy junta tudo.',
    list: ['Várias lojas num pedido só', 'Reforma tributária sem se afogar em papel', 'O cliente vê o pedido chegando, ao vivo, no mapa'],
    play: 'Assistir ao vídeo, 2 minutos, com som',
    label: 'Vídeo animado de apresentação do Kovy',
    note: 'As telas são do protótipo; notas fiscais e WhatsApp são simulados.',
  },
  pains: {
    title: 'Onde o delivery pesa para quem vende',
    before: 'Hoje',
    after: 'No Kovy',
    list: [
      { a: 'Comissão a cada pedido. O custo muda de mês para mês.', b: 'Ativação e mensalidade fixa. Vender mais não aumenta a mensalidade.' },
      { a: 'O cliente pede o que já acabou e a loja cancela.', b: 'Acabou o ingrediente, o item sai do cardápio sozinho.' },
      { a: 'Entregador próprio, freelancer e terceiros misturados.', b: 'Frota própria, frota aberta ou as duas, com repasse claro.' },
      { a: '“Cadê meu pedido?” o dia inteiro.', b: 'O cliente acompanha a entrega no mapa.' },
    ],
  },
  plan: {
    title: 'Monte o seu plano',
    sub: 'Ative só o que a sua loja usa. O Kovy ganha só com a ativação e a mensalidade de cada funcionalidade. Nada sobre vendas, nada sobre entregas.',
    included: 'Em todo plano',
    needs: 'Precisa de',
    box: 'O plano da sua loja',
    count: ['funcionalidade', 'funcionalidades'],
    rows: [
      ['Comissão sobre as vendas', 'Zero'],
      ['Taxa sobre as entregas', 'Zero'],
      ['Ativação', 'Taxa única'],
      ['Mensalidade', 'Fixa'],
    ],
    note: 'Os valores serão definidos com os primeiros parceiros. Nada está sendo cobrado agora. No Pix e no cartão pelo app, a tarifa da operadora de pagamento é da loja.',
    cta: 'Enviar este plano para conversar',
    subject: 'Quero conversar sobre o Kovy',
    body: 'Olá! Montei este plano no site do Kovy:',
    bodyEnd: 'Minha loja:\nCidade:\nMelhor horário para conversar:',
    modules: [
      { id: 'orders', name: 'Pedidos e catálogo', d: 'Vitrine, carrinho, painel de pedidos e comanda impressa.', required: true },
      { id: 'stock', name: 'Estoque integrado', d: 'Insumos, ficha técnica e alerta de mínimo.' },
      { id: 'pause', name: 'Pausa por ingrediente', d: 'O produto sai do ar quando falta insumo.', needs: 'stock' },
      { id: 'couriers', name: 'Gestão de entregadores', d: 'Cadastro, atribuição e repasses.' },
      { id: 'own', name: 'Frota própria', d: 'Assalariados ou freelancers da loja.', needs: 'couriers' },
      { id: 'open', name: 'Frota aberta', d: 'Publica corridas para os entregadores da cidade.', needs: 'couriers' },
      { id: 'track', name: 'Rastreio em tempo real', d: 'Mapa e previsão de chegada para o cliente.', needs: 'couriers' },
      { id: 'wpp', name: 'WhatsApp com IA', d: 'Recebe pedidos e tira dúvidas.' },
      { id: 'coupons', name: 'Cupons', d: 'Desconto em percentual ou valor fixo.' },
      { id: 'fiscal', name: 'Fiscal em dia', d: 'Nota a cada pedido, classificação dos produtos e pasta do contador.' },
      { id: 'reports', name: 'Relatórios', d: 'Vendas, despesas e lucro.' },
    ] as Module[],
  },
  stock: {
    title: 'O item acaba, o cardápio se ajusta',
    sub: 'Cada produto conhece os seus ingredientes. Toque em um deles para simular que acabou.',
    ing: 'Ingredientes',
    menu: 'Cardápio',
    on: 'Disponível',
    off: 'Indisponível',
    out: 'Acabou',
    ok: 'Em estoque',
    items: ['Massa', 'Queijo', 'Calabresa', 'Refrigerante'],
    dishes: [
      { n: 'Pizza marguerita', r: [0, 1] },
      { n: 'Pizza calabresa', r: [0, 1, 2] },
      { n: 'Refrigerante 2 L', r: [3] },
    ],
  },
  multi: {
    title: 'Um pedido, várias lojas da cidade',
    p: 'O cliente compra na padaria e no mercado de uma vez. O pedido é dividido: cada loja recebe só a sua parte, com entrega e pagamento próprios.',
    order: 'Pedido do cliente',
    parts: [
      { s: 'Padaria', i: ['Pão francês', 'Bolo de cenoura'] },
      { s: 'Mercado', i: ['Café 500 g', 'Leite 1 L'] },
    ],
    own: 'Entrega e pagamento próprios',
  },
  delivery: {
    title: 'Sua equipe, a cidade inteira, ou os dois',
    list: [
      { t: 'Frota própria', d: 'Seus entregadores, assalariados ou freelancers. Você define o repasse e acompanha cada corrida.' },
      { t: 'Frota aberta', d: 'Entregadores da cidade aceitam corridas pelo app. O Kovy não retém nada da taxa de entrega.' },
      { t: 'Os dois juntos', d: 'A equipe própria no dia a dia e a frota aberta nos horários de pico, sem trocar de sistema.' },
    ],
    codeT: 'Código de recebimento',
    codeD: 'Quem paga pelo app recebe um código. A entrega só é concluída com ele.',
  },
  wpp: {
    title: 'WhatsApp que atende e anota o pedido',
    points: ['Mostra o cardápio, o horário e a taxa de entrega.', 'Recebe o pedido sem o cliente sair da conversa.', 'Chama uma pessoa da equipe quando você definir.'],
    label: 'Conversa de demonstração',
    chat: [
      { me: false, t: 'Oi! Sou o atendente virtual da Padaria. Em que posso ajudar?' },
      { me: true, t: 'Tem bolo de cenoura hoje?' },
      { me: false, t: 'Tem sim. Quer que eu anote um para entrega ou retirada?' },
      { me: true, t: 'Entrega, por favor' },
      { me: false, t: 'Anotado. Me confirma o endereço?' },
    ],
  },
  screens: {
    title: 'O protótipo já navega',
    sub: 'Telas de lojista, cliente, entregador e administração, com dados de demonstração.',
    list: ['Fila de pedidos do lojista', 'App do entregador'],
  },
  road: {
    title: 'Em que pé estamos',
    list: [
      { k: 'Feito', t: 'Protótipo navegável', d: 'Todas as telas funcionando com dados de demonstração.' },
      { k: 'Agora', t: 'Conversa com comerciantes', d: 'Ouvir quem vende em Rolante para validar o que faz sentido e o que falta.' },
      { k: 'Próximo', t: 'Piloto na cidade', d: 'Começar com poucas lojas parceiras, ajustar com o uso real e então lançar.' },
    ],
  },
  faq: {
    title: 'Perguntas sobre o Kovy',
    items: [
      { q: 'O que é o Kovy?', a: 'O Kovy é uma plataforma de delivery para o comércio local: padarias, mercados, restaurantes, lanchonetes e lojas. Reúne pedidos, estoque, entrega, rastreio e atendimento pelo WhatsApp. É um projeto da KochX Technologies, de Rolante-RS.' },
      { q: 'O Kovy cobra comissão?', a: 'Não. O Kovy ganha só com a ativação e a mensalidade das funcionalidades que a loja escolhe. Nada sobre vendas e nada sobre entregas.' },
      { q: 'Quem paga a tarifa do Pix e do cartão no app?', a: 'A loja. É a tarifa da operadora de pagamento e não fica com o Kovy.' },
      { q: 'O Kovy ajuda com a nota fiscal e a reforma tributária?', a: 'É o plano. O protótipo já mostra como: CPF opcional no pedido, sugestão da classificação de cada produto para o contador confirmar e um arquivo do mês pronto para ele. Por enquanto as notas são simuladas, sem envio à Sefaz.' },
      { q: 'O Kovy já está funcionando?', a: 'Ainda não. O protótipo está pronto e o projeto está em validação com comerciantes. O próximo passo é um piloto em Rolante.' },
      { q: 'Quanto custa?', a: 'Os valores serão definidos com os primeiros parceiros.' },
    ],
  },
  end: {
    title: 'Queremos ouvir você',
    p: 'Sem custo e sem compromisso. O que importa agora é a opinião de quem conhece o comércio daqui.',
    qs: ['Você já vende por delivery? Por quais canais?', 'Quanto isso pesa hoje: comissão, taxas, tempo da equipe?', 'Qual função faria mais diferença na sua loja?'],
    cta: 'Quero conversar',
    by: 'Um projeto da KochX Technologies, de Rolante-RS.',
    osm: 'Ruas do mapa: © colaboradores do OpenStreetMap. Lojas, pedidos e pessoas das telas são fictícios. WhatsApp é marca da Meta.',
  },
}

const en: typeof pt = {
  meta: {
    title: 'Kovy — Commission-free delivery for local stores | KochX',
    description: 'Kovy is delivery with no commission on sales or deliveries for local stores in Rolante, Brazil: integrated stock, tracking and AI on WhatsApp. By KochX.',
  },
  back: 'KochX',
  backLabel: 'Back to the KochX site',
  status: 'In validation with local stores',
  hero: {
    title: 'Delivery that fits the budget of local stores in Rolante',
    sub: 'Stock that looks after itself, delivery your way, live tracking and service over WhatsApp. No commission on sales or deliveries.',
    cta: 'Let’s talk',
    more: 'Build my plan',
    map: 'Map of the streets of Rolante with a delivery going from the bakery to the Morada do Sol district',
    from: 'Bakery',
    to: 'Customer',
    card: 'Order on its way',
    cardSub: 'Simulated route on the city’s streets',
  },
  film: {
    title: 'Kovy in 2 minutes',
    p: 'The order itself tells the story: what goes wrong at the store, on the street and at home, and how Kovy brings it all together.',
    list: ['Several stores in a single order', 'Tax reform without drowning in paperwork', 'The customer watches the order arrive, live on the map'],
    play: 'Watch the video, 2 minutes, with sound',
    label: 'Animated video introducing Kovy, in Portuguese with English subtitles',
    note: 'In Portuguese, with English subtitles. The screens are from the prototype; invoices and WhatsApp are simulated.',
  },
  pains: {
    title: 'Where delivery weighs on those who sell',
    before: 'Today',
    after: 'With Kovy',
    list: [
      { a: 'Commission on every order. The cost changes from month to month.', b: 'Activation and a fixed monthly fee. Selling more does not raise the monthly fee.' },
      { a: 'Customers order what has run out and the store cancels.', b: 'When an ingredient runs out, the item leaves the menu by itself.' },
      { a: 'In-house couriers, freelancers and third parties all mixed up.', b: 'Your own fleet, the open fleet or both, with clear payouts.' },
      { a: '“Where’s my order?” all day long.', b: 'Customers follow the delivery on the map.' },
    ],
  },
  plan: {
    title: 'Build your plan',
    sub: 'Turn on only what your store uses. Kovy earns only from each feature’s activation and monthly fee. Nothing on sales, nothing on deliveries.',
    included: 'In every plan',
    needs: 'Needs',
    box: 'Your store’s plan',
    count: ['feature', 'features'],
    rows: [
      ['Commission on sales', 'Zero'],
      ['Fee on deliveries', 'Zero'],
      ['Activation', 'One-time fee'],
      ['Monthly fee', 'Fixed'],
    ],
    note: 'Prices will be set with the first partners. Nothing is being charged now. For Pix and card payments in the app, the store pays the payment provider’s fee.',
    cta: 'Send this plan and talk',
    subject: 'I want to talk about Kovy',
    body: 'Hi! I built this plan on the Kovy site:',
    bodyEnd: 'My store:\nCity:\nBest time to talk:',
    modules: [
      { id: 'orders', name: 'Orders and catalog', d: 'Storefront, cart, order board and printed order tickets.', required: true },
      { id: 'stock', name: 'Integrated stock', d: 'Ingredients, recipes and low-stock alerts.' },
      { id: 'pause', name: 'Pause by ingredient', d: 'The product goes offline when an input runs out.', needs: 'stock' },
      { id: 'couriers', name: 'Courier management', d: 'Registration, assignment and payouts.' },
      { id: 'own', name: 'Own fleet', d: 'The store’s employees or freelancers.', needs: 'couriers' },
      { id: 'open', name: 'Open fleet', d: 'Publishes deliveries to couriers around the city.', needs: 'couriers' },
      { id: 'track', name: 'Live tracking', d: 'Map and arrival estimate for the customer.', needs: 'couriers' },
      { id: 'wpp', name: 'WhatsApp with AI', d: 'Takes orders and answers questions.' },
      { id: 'coupons', name: 'Coupons', d: 'Percentage or fixed discounts.' },
      { id: 'fiscal', name: 'Tax paperwork', d: 'A receipt for each order, product tax classes and a monthly file for the accountant.' },
      { id: 'reports', name: 'Reports', d: 'Sales, expenses and profit.' },
    ],
  },
  stock: {
    title: 'The item runs out, the menu adjusts',
    sub: 'Each product knows its ingredients. Tap one to simulate that it ran out.',
    ing: 'Ingredients',
    menu: 'Menu',
    on: 'Available',
    off: 'Unavailable',
    out: 'Ran out',
    ok: 'In stock',
    items: ['Dough', 'Cheese', 'Pepperoni', 'Soft drink'],
    dishes: [
      { n: 'Margherita pizza', r: [0, 1] },
      { n: 'Pepperoni pizza', r: [0, 1, 2] },
      { n: 'Soft drink 2 L', r: [3] },
    ],
  },
  multi: {
    title: 'One order, several stores in town',
    p: 'Customers buy from the bakery and the supermarket at once. The order is split: each store gets only its part, with its own delivery and payment.',
    order: 'Customer’s order',
    parts: [
      { s: 'Bakery', i: ['Bread rolls', 'Carrot cake'] },
      { s: 'Supermarket', i: ['Coffee 500 g', 'Milk 1 L'] },
    ],
    own: 'Own delivery and payment',
  },
  delivery: {
    title: 'Your team, the whole city, or both',
    list: [
      { t: 'Own fleet', d: 'Your couriers, employees or freelancers. You set the payout and follow every delivery.' },
      { t: 'Open fleet', d: 'City couriers accept deliveries in the app. Kovy keeps nothing from the delivery fee.' },
      { t: 'Both together', d: 'Your own team day to day and the open fleet at peak times, without changing systems.' },
    ],
    codeT: 'Delivery code',
    codeD: 'Customers who pay in the app get a code. The delivery is only completed with it.',
  },
  wpp: {
    title: 'WhatsApp that answers and takes the order',
    points: ['Shows the menu, opening hours and delivery fee.', 'Takes the order without leaving the chat.', 'Calls someone from your team when you decide it should.'],
    label: 'Demonstration chat',
    chat: [
      { me: false, t: 'Hi! I’m the bakery’s virtual assistant. How can I help?' },
      { me: true, t: 'Do you have carrot cake today?' },
      { me: false, t: 'We do. Shall I put one down for delivery or pickup?' },
      { me: true, t: 'Delivery, please' },
      { me: false, t: 'Noted. Can you confirm the address?' },
    ],
  },
  screens: {
    title: 'The prototype already works',
    sub: 'Merchant, customer, courier and admin screens, in Portuguese, with demonstration data.',
    list: ['Merchant’s order board', 'Courier app'],
  },
  road: {
    title: 'Where we are',
    list: [
      { k: 'Done', t: 'Clickable prototype', d: 'Every screen working with demonstration data.' },
      { k: 'Now', t: 'Talking to store owners', d: 'Hearing those who sell in Rolante to validate what makes sense and what is missing.' },
      { k: 'Next', t: 'Pilot in the city', d: 'Start with a few partner stores, adjust with real use and then launch.' },
    ],
  },
  faq: {
    title: 'Questions about Kovy',
    items: [
      { q: 'What is Kovy?', a: 'Kovy is a delivery platform for local businesses: bakeries, supermarkets, restaurants, snack bars and shops. It brings together orders, stock, delivery, tracking and WhatsApp service. It is a project by KochX Technologies, from Rolante, Brazil.' },
      { q: 'Does Kovy charge commission?', a: 'No. Kovy earns only from the activation and monthly fee of the features each store chooses. Nothing on sales and nothing on deliveries.' },
      { q: 'Who pays the Pix and card fee in the app?', a: 'The store. It is the payment provider’s fee and Kovy does not keep it.' },
      { q: 'Does Kovy help with tax receipts and Brazil’s tax reform?', a: 'That is the plan. The prototype already shows how: optional taxpayer ID at checkout, a suggested tax class for each product for the accountant to confirm, and a monthly file ready to send. For now the receipts are simulated and nothing goes to the tax authority.' },
      { q: 'Is Kovy already running?', a: 'Not yet. The prototype is ready and the project is being validated with store owners. The next step is a pilot in Rolante.' },
      { q: 'How much does it cost?', a: 'Prices will be set with the first partners.' },
    ],
  },
  end: {
    title: 'We want to hear you',
    p: 'No cost and no commitment. What matters now is the opinion of those who know local commerce.',
    qs: ['Do you already sell by delivery? Through which channels?', 'How much does it weigh today: commission, fees, team time?', 'Which feature would make the biggest difference in your store?'],
    cta: 'Let’s talk',
    by: 'A project by KochX Technologies, from Rolante, Brazil.',
    osm: 'Map streets: © OpenStreetMap contributors. Stores, orders and people on the screens are fictional. WhatsApp is a trademark of Meta.',
  },
}

export const kovy: Record<Lang, typeof pt> = { pt, en }
