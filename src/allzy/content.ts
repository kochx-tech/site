import type { Lang } from '../content'

/* Textos da página /allzy. Fatos e limites vêm do guia "Allzy, marca e marketing":
   não dizer que está disponível para baixar, não prometer resultado,
   estimativa aparece como estimativa, e deixar claro o que vai para o Claude. */

export type AreaId = 'hoje' | 'corpo' | 'rotina' | 'ingles' | 'financas' | 'devocional' | 'noticias'

export const COLORS: Record<AreaId, string> = {
  hoje: '#C6FF3D',
  corpo: '#FF6A33',
  rotina: '#9B8EFF',
  ingles: '#22D3EE',
  financas: '#FF6FB5',
  devocional: '#FFE3A3',
  noticias: '#5B9BFF',
}

export interface Area {
  id: AreaId
  name: string
  title: string
  points: string[]
  alt: string
  /** Segunda tela da mesma área. */
  screen?: 'carteira'
}
export interface Phrase {
  say: string
  out: { area: AreaId; t: string; d: string }[]
}

const pt = {
  meta: {
    title: 'Allzy — App que organiza o seu dia inteiro | KochX',
    description: 'Allzy é um app para iPhone que reúne dieta, treino, rotina, inglês, finanças, devocional e notícias. Você conta por voz, ele organiza. Em testes, pela KochX.',
  },
  back: 'KochX',
  backLabel: 'Voltar ao site da KochX',
  status: 'Em fase de testes',
  hero: {
    title: ['Seu dia,', 'montado.'],
    sub: 'Corpo, rotina, inglês, dinheiro, devocional e notícias em um app só. Você conta o que aconteceu. O Allzy organiza.',
    cta: 'Quero acompanhar',
    more: 'Ver como funciona',
    replay: 'Repetir abertura',
    canvas: 'Módulos coloridos chegam em espiral e formam uma pessoa de braços abertos, o símbolo do Allzy',
  },
  why: {
    title: 'Quantos apps para um dia?',
    p: 'Um para a dieta, outro para o treino, a agenda no calendário, um curso de inglês, as contas na planilha. Quando algo muda, ninguém avisa os outros. No Allzy, uma área sabe da outra.',
    links: [
      { from: 'corpo', a: 'Treinou?', to: 'corpo', b: 'A meta de comida acompanha.' },
      { from: 'rotina', a: 'Surgiu um compromisso?', to: 'ingles', b: 'O inglês muda de horário.' },
      { from: 'financas', a: 'Vai comprar?', to: 'financas', b: 'O app olha os próximos meses.' },
      { from: 'financas', a: 'Investiu?', to: 'financas', b: 'A sobra do mês já desconta.' },
    ] as { from: AreaId; a: string; to: AreaId; b: string }[],
  },
  how: {
    title: 'Fale, confira e confirme.',
    sub: 'Uma frase só pode misturar assuntos, e nada é gravado antes da confirmação.',
    steps: [
      { t: 'Fale do seu jeito.', d: 'Ou mande uma foto. A transcrição da voz acontece no iPhone.', alt: 'Tela Falar com uma frase ditada sobre almoço e treino' },
      { t: 'Confira.', d: 'O app mostra o que entendeu e marca o que é estimativa.', alt: 'Tela Entendi assim, com a refeição separada por alimento' },
      { t: 'Siga o dia.', d: 'O Hoje já aparece com as metas atualizadas.', alt: 'Tela Hoje com a próxima tarefa e as metas' },
    ],
    note: 'Nas telas desta página, pessoa e valores são de demonstração. As cotações de Notícias são reais, consultadas em 27/12/2026.',
  },
  phrases: {
    title: 'Conte o que aconteceu.',
    sub: 'Escolha uma frase e veja onde o Allzy registra.',
    list: [
      {
        say: 'Almocei arroz, feijão e 150 gramas de frango grelhado. No treino fiz supino reto, 3 séries de 10 com 60 quilos.',
        out: [
          { area: 'corpo', t: 'Refeição, 468 kcal', d: 'Depois dela, restam 1.541 kcal no dia. Arroz e feijão entram como quantidade estimada.' },
          { area: 'corpo', t: 'Supino reto, 3 × 10', d: '60 kg registrados no treino de hoje.' },
        ],
      },
      {
        say: 'Mercado hoje às 5 e amanhã não vou treinar.',
        out: [
          { area: 'rotina', t: 'Mercado, 17:00', d: 'O compromisso fica fixo e o resto do dia se encaixa em volta.' },
          { area: 'corpo', t: 'Amanhã sem treino', d: 'A meta de comida desce, até um limite seguro definido no app.' },
        ],
      },
      {
        say: 'Quero um celular de 2.400 em 10 vezes. Cabe?',
        out: [
          { area: 'financas', t: 'Cabe no orçamento', d: 'No mês mais apertado, sobram R$ 1.674. O app mostra o efeito mês a mês.' },
        ],
      },
    ] as Phrase[],
    note: 'Demonstração com valores fictícios.',
  },
  areas: {
    title: 'Seis áreas e um painel.',
    list: [
      { id: 'hoje', name: 'Hoje', title: 'Como está o dia e o que vem agora.', points: ['O estado do dia em uma frase, com o motivo.', 'Um quadrado por tarefa, na cor da área.', 'Feito, Adiar ou Pular. Ao pular, o app pergunta o motivo e oferece uma versão menor.'], alt: 'Tela Hoje: No ritmo, 3 de 10 tarefas feitas' },
      { id: 'corpo', name: 'Corpo', title: 'Treinou? A meta de hoje já mudou.', points: ['Refeição por voz, foto ou busca em uma lista de 409 alimentos, com calorias e macros.', 'Crie suas receitas e veja calorias e macros por porção.', '89 exercícios com desenho do movimento e do aparelho, fáceis de reconhecer na academia.', 'Concluiu a série, o descanso começa sozinho. No fim, só vibra.', 'Corpo em 3D montado pelas medidas da fita, para comparar com o início.'], alt: 'Tela Corpo com a figura em 3D e as medidas' },
      { id: 'rotina', name: 'Rotina', title: 'O dia mudou. A agenda também.', points: ['Trabalho e compromissos ficam fixos. O resto se encaixa em volta.', 'Quer outro horário? Escolha manhã, tarde, noite, uma hora sua ou deixe no automático.', 'O sono é protegido. Se não couber, o app avisa em vez de empilhar.', 'O despertador toca no silencioso e pede uma frase digitada para desligar de vez.'], alt: 'Tela Agenda com o dia inteiro em lista' },
      { id: 'ingles', name: 'Inglês', title: 'Dez minutos ainda contam.', points: ['Teste de nível e um plano por dia, no tempo que o dia tem.', 'Pronúncia palavra por palavra: o app escuta e só avança quando entende.', 'Conversa por voz: entrevista, reunião, aluguel, banco, imigração.', 'Cada erro vem com o porquê e volta dias depois, em outra frase.'], alt: 'Tela Inglês com o plano de hoje dividido em minutos' },
      { id: 'financas', name: 'Finanças', title: 'Cabe no mês? Pergunte antes.', points: ['Salário contra contas fixas, cartões e parcelas, com a sobra do mês.', 'Entrou um dinheiro extra? Lance como ganho só daquele mês.', 'Três respostas: cabe, aperta ou não cabe, e a partir de quando caberia.', 'A conta é feita pelo app. Não há ligação com bancos.'], alt: 'Simulação de compra de um celular em 10 vezes, com a sobra de cada mês' },
      { id: 'financas', name: 'Finanças, investimentos', title: 'Seu dinheiro já trabalha por você?', points: ['CDB, Tesouro, ações, fundos, bitcoin e dólar em uma carteira, com a evolução e o rendimento estimado.', 'Registrou um investimento, o orçamento do mês acompanha. Uma vez só.', 'O app estima quanto falta para o rendimento pagar o seu custo de vida.', 'A parcela anual do saque-aniversário do FGTS entra como receita prevista.'], alt: 'Tela Investimentos com o valor estimado e o gráfico de evolução', screen: 'carteira' },
      { id: 'devocional', name: 'Devocional', title: 'Termine o dia com a Palavra.', points: ['Quinze minutos em seis passos: Preparar, Ler, Entender, Refletir, Orar e Viver.', '56 lições em 8 trilhas, com lições próprias para datas como Natal e Páscoa.', 'Bíblia Livre completa no aparelho, com busca e leitura em voz alta.'], alt: 'Primeiro passo do devocional de Natal' },
      { id: 'noticias', name: 'Notícias', title: 'Seus assuntos, em uma tela.', points: ['Cinco seções: Mercado, Esporte, Brasil, Mundo e Exterior. Assuntos à sua escolha viram filtros.', 'Dólar, bolsa, Bitcoin, Selic e inflação, com gráfico de 30 dias nas cotações. Para acompanhar, não é recomendação de investimento.', 'O app mostra a manchete, com o nome do veículo, e abre o site original.'], alt: 'Tela Notícias com a cotação do dólar e o gráfico de 30 dias' },
    ] as Area[],
  },
  outside: {
    title: 'Também sem abrir o app.',
    items: [
      { t: 'Barra do topo', d: 'Descanso entre séries, os 5 minutos antes de cada horário da rotina, hora de sair de casa e sessão de inglês na Dynamic Island e na tela bloqueada, com botões.', alt: 'Dynamic Island expandida com a contagem do descanso' },
      { t: 'Widgets', d: 'Hoje e Palavra do dia, na tela inicial e na bloqueada. Feito e Adiar funcionam dali mesmo.', alt: 'Widget Hoje com o almoço das 12:00 e os botões Feito e Adiar' },
    ],
  },
  data: {
    title: 'Seus registros ficam no iPhone.',
    items: [
      { k: 'No aparelho', v: 'Os registros ficam no iPhone, sem cadastro e sem servidor da KochX. O backup é um arquivo que você guarda.' },
      { k: 'Vai para o Claude', v: 'Quando você fala ou envia uma foto, o pedido e os dados necessários para entendê-lo vão para a API do Claude, da Anthropic.' },
      { k: 'Vai para o Google Notícias', v: 'Só o assunto que você escolher acompanhar, para buscar as manchetes.' },
      { k: 'Vai para o Yahoo Finance', v: 'Só o código do ativo, como o de uma ação, para buscar o preço. Nunca quanto você tem.' },
      { k: 'Nunca é enviado', v: 'Orações e anotações do devocional.' },
    ],
    notTitle: 'O que o Allzy não faz',
    not: ['Não substitui nutricionista nem personal.', 'Não acerta calorias por foto: estima.', 'Não dá nota de sotaque: mostra quais palavras entendeu.', 'Não se conecta ao seu banco.', 'Não recomenda investimentos nem compra ou vende por você.', 'Não avisa quando sai uma notícia: a busca acontece ao abrir a aba.'],
  },
  faq: {
    title: 'Perguntas sobre o Allzy',
    items: [
      { q: 'O que é o Allzy?', a: 'O Allzy é um app pessoal para iPhone que organiza o dia inteiro: dieta, treino, rotina, inglês, finanças, devocional e notícias em um lugar só, com registro por voz, foto ou toque. É um produto da KochX Technologies, de Rolante-RS.' },
      { q: 'Já posso baixar?', a: 'Ainda não. O Allzy está em fase de testes e não está na App Store.' },
      { q: 'Vai ter para Android?', a: 'Hoje ele existe só para iPhone, com iOS 26.1 ou mais novo. Usa recursos próprios do aparelho, como a barra do topo e o alarme do sistema.' },
      { q: 'Quanto custa?', a: 'O preço ainda não foi definido.' },
      { q: 'Funciona sem internet?', a: 'Quase tudo. Só precisam dela interpretar fala ou foto, conversar com o Claude e buscar notícias, taxas e preços novos.' },
      { q: 'De onde vêm as notícias?', a: 'De veículos e órgãos públicos, como Agência Brasil, G1, BBC, ge, Câmara e Senado, e da busca do Google Notícias. As taxas vêm do Banco Central. As cotações podem atrasar.' },
      { q: 'O rendimento dos investimentos é exato?', a: 'Não. É uma estimativa, feita com as taxas do Banco Central e os preços do Yahoo Finance. Você pode corrigir com o valor que aparece no banco.' },
      { q: 'Qual Bíblia ele usa?', a: 'A Bíblia Livre, completa e sem internet. As explicações das lições foram escritas com ajuda de IA e não passaram por revisão pastoral.' },
    ],
  },
  end: {
    title: 'Acompanhe os próximos passos.',
    p: 'O Allzy está em fase de testes. Escreva para a KochX se quiser saber quando houver novidade.',
    cta: 'Quero acompanhar',
    subject: 'Quero acompanhar o Allzy',
    kochx: 'Quer um app feito para o seu problema?',
    kochxCta: 'Fale com a KochX',
  },
  credits:
    'Bíblia Livre, © 2018 Diego Santos, Mario Sérgio e Marco Teles. Licença Creative Commons Atribuição 3.0 Brasil. Claude é marca da Anthropic. Google Notícias é marca do Google. iPhone e Dynamic Island são marcas da Apple.',
}

const en: typeof pt = {
  meta: {
    title: 'Allzy — The app that organizes your whole day | KochX',
    description: 'Allzy is an iPhone app that brings together diet, workouts, routine, English, money, devotional and news. Say it and it organizes. In testing, by KochX.',
  },
  back: 'KochX',
  backLabel: 'Back to the KochX site',
  status: 'In testing',
  hero: {
    title: ['Your day,', 'assembled.'],
    sub: 'Body, routine, English, money, devotional and news in a single app. You say what happened. Allzy organizes it.',
    cta: 'Keep me posted',
    more: 'See how it works',
    replay: 'Replay opening',
    canvas: 'Colored modules spiral in and form a person with open arms, the Allzy symbol',
  },
  why: {
    title: 'How many apps for one day?',
    p: 'One for diet, another for workouts, the calendar for appointments, an English course, a spreadsheet for bills. When something changes, none of them tells the others. In Allzy, each area knows about the rest.',
    links: [
      { from: 'corpo', a: 'Worked out?', to: 'corpo', b: 'Your food target follows.' },
      { from: 'rotina', a: 'Something came up?', to: 'ingles', b: 'English moves to another time.' },
      { from: 'financas', a: 'About to buy?', to: 'financas', b: 'The app looks at the months ahead.' },
      { from: 'financas', a: 'Invested?', to: 'financas', b: 'This month’s balance already reflects it.' },
    ],
  },
  how: {
    title: 'Say it, check it, confirm.',
    sub: 'One sentence can mix subjects, and nothing is saved before you confirm.',
    steps: [
      { t: 'Say it your way.', d: 'Or send a photo. Speech is transcribed on the iPhone.', alt: 'Speak screen with a dictated sentence about lunch and training' },
      { t: 'Check it.', d: 'The app shows what it understood and marks what is an estimate.', alt: 'Review screen with the meal broken down by food' },
      { t: 'Carry on.', d: 'Today is already there with your targets updated.', alt: 'Today screen with the next task and targets' },
    ],
    note: 'The app is in Portuguese. The person and figures on these screens are for demonstration. The quotes in News are real, checked on December 27, 2026.',
  },
  phrases: {
    title: 'Say what happened.',
    sub: 'Pick a sentence and see where Allzy logs it.',
    list: [
      {
        say: 'I had rice, beans and 150 grams of grilled chicken for lunch. At the gym I did bench press, 3 sets of 10 with 60 kilos.',
        out: [
          { area: 'corpo', t: 'Meal, 468 kcal', d: '1,541 kcal left for the day. Rice and beans go in as estimated amounts.' },
          { area: 'corpo', t: 'Bench press, 3 × 10', d: '60 kg logged in today’s workout.' },
        ],
      },
      {
        say: 'Groceries today at 5, and I’m not training tomorrow.',
        out: [
          { area: 'rotina', t: 'Groceries, 17:00', d: 'The appointment stays fixed and the rest of the day fits around it.' },
          { area: 'corpo', t: 'No workout tomorrow', d: 'The food target goes down, to a safe limit set in the app.' },
        ],
      },
      {
        say: 'I want a 2,400 phone in 10 installments. Does it fit?',
        out: [
          { area: 'financas', t: 'It fits the budget', d: 'R$ 1,674 left in the tightest month. The app shows the effect month by month.' },
        ],
      },
    ],
    note: 'Demonstration with made-up figures.',
  },
  areas: {
    title: 'Six areas and one panel.',
    list: [
      { id: 'hoje', name: 'Today', title: 'How the day is going and what comes next.', points: ['The state of the day in one sentence, with the reason.', 'One square per task, in the color of its area.', 'Done, Postpone or Skip. When you skip, the app asks why and offers a smaller version.'], alt: 'Today screen: on track, 3 of 10 tasks done' },
      { id: 'corpo', name: 'Body', title: 'Worked out? Today’s target already changed.', points: ['Meals by voice, photo or search in a list of 409 foods, with calories and macros.', 'Create your own recipes and see calories and macros per serving.', '89 exercises, each with a drawing of the movement and the equipment, easy to spot at the gym.', 'Finish a set and the rest timer starts by itself. At the end, it only vibrates.', 'A 3D body built from tape measurements, to compare with day one.'], alt: 'Body screen with the 3D figure and measurements' },
      { id: 'rotina', name: 'Routine', title: 'The day changed. So did the schedule.', points: ['Work and appointments stay fixed. The rest fits around them.', 'Want another time? Pick morning, afternoon, evening, an exact time, or leave it on automatic.', 'Sleep is protected. If something does not fit, the app says so instead of piling up.', 'The alarm rings in silent mode and asks for a typed sentence to turn off for good.'], alt: 'Schedule screen with the whole day as a list' },
      { id: 'ingles', name: 'English', title: 'Ten minutes still count.', points: ['A placement test and one plan per day, in the time the day has.', 'Pronunciation word by word: the app listens and only moves on when it understands you.', 'Voice conversations: interview, meeting, rent, bank, immigration.', 'Every mistake comes with the reason and returns days later, in another sentence.'], alt: 'English screen with today’s plan split into minutes' },
      { id: 'financas', name: 'Money', title: 'Does it fit? Ask before you buy.', points: ['Salary against bills, cards and installments, with what is left each month.', 'Extra money came in? Log it as income for that month only.', 'Three answers: it fits, it’s tight or it doesn’t fit, and when it would.', 'The app does the math. There is no connection to banks.'], alt: 'Simulation of a phone bought in 10 installments, with what is left each month' },
      { id: 'financas', name: 'Money, investments', title: 'Is your money working for you yet?', points: ['Bank deposits, government bonds, stocks, funds, bitcoin and dollars in one portfolio, with its history and estimated return.', 'Log an investment and the monthly budget follows. Just once.', 'The app estimates how far you are from returns covering your cost of living.', 'The yearly birthday withdrawal from FGTS, Brazil’s severance fund, comes in as expected income.'], alt: 'Investments screen with the estimated value and the history chart', screen: 'carteira' },
      { id: 'devocional', name: 'Devotional', title: 'End the day with the Word.', points: ['Fifteen minutes in six steps: Prepare, Read, Understand, Reflect, Pray and Live.', '56 lessons in 8 tracks, with lessons for dates such as Christmas and Easter.', 'The complete Bíblia Livre on the device, with search and read-aloud.'], alt: 'First step of the Christmas devotional' },
      { id: 'noticias', name: 'News', title: 'Your topics, on one screen.', points: ['Five sections: Markets, Sports, Brazil, World and Abroad. Topics you choose become filters.', 'Dollar, stocks, Bitcoin, Brazil’s Selic rate and inflation, with 30-day charts for quotes. To keep up, not investment advice.', 'The app shows the headline with the outlet’s name and opens the original site.'], alt: 'News screen with the dollar rate and a 30-day chart' },
    ],
  },
  outside: {
    title: 'Without opening the app, too.',
    items: [
      { t: 'Top bar', d: 'Rest between sets, the 5 minutes before each routine item, time to leave home and English sessions in the Dynamic Island and on the Lock Screen, with buttons.', alt: 'Expanded Dynamic Island with the rest countdown' },
      { t: 'Widgets', d: 'Today and Word of the day, on the Home and Lock Screens. Done and Postpone work right there.', alt: 'Today widget with lunch at 12:00 and its two buttons' },
    ],
  },
  data: {
    title: 'Your records stay on the iPhone.',
    items: [
      { k: 'On the device', v: 'Records stay on the iPhone, with no sign-up and no KochX server. The backup is a file you keep.' },
      { k: 'Goes to Claude', v: 'When you speak or send a photo, the request and the data needed to understand it go to Anthropic’s Claude API.' },
      { k: 'Goes to Google News', v: 'Only the topic you choose to follow, to look up headlines.' },
      { k: 'Goes to Yahoo Finance', v: 'Only the asset code, such as a stock ticker, to look up its price. Never how much you own.' },
      { k: 'Never sent', v: 'Prayers and notes from the devotional.' },
    ],
    notTitle: 'What Allzy does not do',
    not: ['It does not replace a nutritionist or trainer.', 'It does not nail calories from a photo: it estimates.', 'It does not grade your accent: it shows which words it understood.', 'It does not connect to your bank.', 'It does not recommend investments, or buy or sell for you.', 'It does not alert you to breaking news: it searches when you open the tab.'],
  },
  faq: {
    title: 'Questions about Allzy',
    items: [
      { q: 'What is Allzy?', a: 'Allzy is a personal iPhone app that organizes your whole day: diet, workouts, routine, English, money, devotional and news in one place, logged by voice, photo or touch. It is made by KochX Technologies, from Rolante, Brazil.' },
      { q: 'Can I download it?', a: 'Not yet. Allzy is in testing and is not on the App Store.' },
      { q: 'Will there be an Android version?', a: 'Today it exists only for iPhone, on iOS 26.1 or later. It uses features of the device, such as the top bar and the system alarm.' },
      { q: 'How much does it cost?', a: 'The price has not been set yet.' },
      { q: 'Does it work offline?', a: 'Almost all of it. Only interpreting speech or photos, talking to Claude and fetching fresh news, rates and prices need a connection.' },
      { q: 'Where does the news come from?', a: 'From outlets and public bodies such as Agência Brasil, G1, BBC, ge and Brazil’s Congress, and from Google News search. Rates come from Brazil’s Central Bank. Quotes may be delayed.' },
      { q: 'Are investment returns exact?', a: 'No. They are estimates, based on rates from Brazil’s Central Bank and prices from Yahoo Finance. You can correct them with the amount your bank shows.' },
      { q: 'Which Bible does it use?', a: 'Bíblia Livre, in Portuguese, complete and offline. The lesson explanations were written with the help of AI and have not had pastoral review.' },
    ],
  },
  end: {
    title: 'Follow the next steps.',
    p: 'Allzy is in testing. Write to KochX if you want to hear when there is news.',
    cta: 'Keep me posted',
    subject: 'Keep me posted about Allzy',
    kochx: 'Want an app built for your problem?',
    kochxCta: 'Talk to KochX',
  },
  credits:
    'Bíblia Livre, © 2018 Diego Santos, Mario Sérgio and Marco Teles. Creative Commons Attribution 3.0 Brazil license. Claude is a trademark of Anthropic. Google News is a trademark of Google. iPhone and Dynamic Island are trademarks of Apple.',
}

export const allzy: Record<Lang, typeof pt> = { pt, en }
