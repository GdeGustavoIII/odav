import type { LoreDocument } from './types';

// Documentos in-world e Relíquias de Odav.
// Fonte: As Crônicas de Odav (Diário de Dimitri Ackermann, Caderno de Milo, Diário de Matthias, Conto de Gideon e Relíquias).

export const documents: LoreDocument[] = [
  // ───────────── Diários & Cadernos ─────────────
  {
    id: 'diario-dimitri',
    name: 'Diário de Dimitri Ackermann',
    subtitle: 'Artífice do Deserto da Miragem Carmesim · Pai de Kalliana... e de uma mentira',
    kind: 'diario',
    author: 'Dimitri Ackermann',
    sigil: '⚙',
    summary:
      'Relato íntimo das viagens de Dimitri após a morte de Kalliana, sua obsessão pel\'O Peregrino, a amizade com Derek Vaelthorn e o Desastre da Oitava Runa.',
    pages: [
      {
        heading: 'Abertura — Cobre, engrenagens honestas e uma mentira',
        text: [
          'Ainda consigo ver Kalliana empoleirada na bancada, mexendo em pistões e válvulas como se fosse brincadeira. Ela ria quando o vapor escapava pelas juntas mal apertadas, e dizia que meus inventos faziam cócegas no mundo. Era um tempo de cobre, de engrenagens honestas. De ciência pura.',
          'Mas Kalliana nunca foi inteiramente minha. Quando ela morreu — quando o mundo perdeu sua única centelha que fazia sentido — descobri. Ela não era feita apenas de mim e Alanna. O sangue que corria nela vinha de além das histórias e do tempo. Eu fui apenas um peão. Um fantoche. Nunca mais.',
        ],
      },
      {
        heading: 'Aeloria & Snowcloak — A arma e o espelho',
        text: [
          'Na Biblioteca da Guardiã encontrei papéis carbonizados em línguas que se reconfiguram: fusões vapor-éter, metal-mana. Até então, eu rejeitava a magia. Agora... eu planejo usá-la como arma.',
          'Em Snowcloak, a neve silencia até os próprios pensamentos. Sonhei com Kalliana não como filha, mas como espelho. Ela me dizia para parar. Que o Peregrino não se destrói: se suplanta. Que quanto mais eu crio, mais eu o imito.',
        ],
      },
      {
        heading: 'Bilhete a Derek Vaelthorn',
        spoiler: 60,
        text: [
          'Derek, se você estiver lendo isso, é porque alguma das vozes venceu. Espero que tenha sido a sua. Você é o que resta de nobre em mim... Se algum dia as vozes se calarem, me diga qual era a sua. Queria ter tido tempo para ter feito de você padrinho de Kalliana.',
        ],
      },
      {
        heading: 'O Desastre da Oitava Runa & O Pulso Silencioso',
        spoiler: 75,
        text: [
          'Nas Ruínas de Vaess-Thalara, Z\'oridan riu: "Ouve o canto, Vaelthorn? Tudo o que você fez para me afastar só me deixou mais perto." Então Ydras ergueu a lança-pena e disse: "Ele não pode cair... então, eu caio." O selo imperfeito segurou o demônio; o anjo se foi.',
          'Construí O Pulso Silencioso em minha oficina sob Drakeswatch. O Ouvinte grava todas as palavras e as apaga no dia seguinte — nunca grava a minha voz. Em sua última visita, Derek disse: "Obrigado por lembrar por mim." E então ele se foi.',
        ],
      },
    ],
    tags: ['Artífice', 'Peregrino', 'Oitava Runa'],
    spoiler: 60,
    campaign: 'aquilisar',
    related: ['dimitri', 'obra-pulso-silencioso', 'linhagem-derek'],
  },
  {
    id: 'caderno-milo',
    name: 'Caderno de Milo',
    subtitle: 'Escrito para Mira · Gangue dos Penitentes',
    kind: 'caderno',
    author: 'Milo',
    sigil: '🔥',
    summary:
      'Diário de um irmão mais velho drow destinado à irmã caçula Mira — das brincadeiras na floresta à noite em que o fogo mudou suas vidas.',
    pages: [
      {
        heading: 'Entrada 01',
        text: [
          'Oi Mira, Papai e Mamãe. Resolvi usar esse caderninho que o papai me deu. Pra escrever umas coisas, sabe? O que vocês acham? ;) Hoje eu e a Mira fomos brincar perto da floresta. Foi muuuito legal! Ela ficou com medo das vespas, mas eu protegi ela… jogando ela no rio. Kkkkk. Ela não sabe nadar, mas isso é só um detalhe. XD',
        ],
      },
      {
        heading: 'Entrada 29 — Seis meses sem a mamãe',
        text: [
          'Seis meses. A mamãe não voltou. Acho que não vai mais voltar. Semana que vem é aniversário da Mira. Falei disso com o papai e ele brigou comigo. Disse que não vai fazer nada. Eu vou fazer. Nunca fiz bolo, mas o livro de receitas da mamãe tá no armário de cima. Vou pegar com a magia da mãozinha. Só não posso deixar queimar.',
        ],
      },
      {
        heading: 'Entrada 31 — O fogo',
        text: [
          'Oi, Mira… Eu preciso escrever isso. Um dia você vai ler. Quando fui cortar o bolo, ele puxou a toalha e derrubou tudo. Ele disse que éramos aberrações. E então pegou uma faca. Ele tentou arrancar você de mim. Eu lutei, e então ele cortou seu rosto. Naquele momento… eu não pensei. Foi só… fogo.',
          'Me desculpa, Mira. Por tudo. Eu prometo: ninguém nunca mais vai encostar em você. Nunca mais vou largar sua mão.',
        ],
      },
      {
        heading: 'Entrada 81 — Aniversário de 20 anos (Entrada 82 em aberto)',
        text: [
          'Feliz aniversário de 20 anos. Você é adulta agora. Me dói pensar que viveu sua vida inteira nessa gangue de desgraçados. Mas você cresceu forte. Mais forte do que eu. Seu presente tá no lugar de sempre.',
          'Recebi carta do líder da gangue. O Kerrigan foi preso em Fossofundo. Tenho que ir buscar ele… de novo. Volto antes do fim do mês. Te amo. Sempre.',
        ],
      },
    ],
    tags: ['Gangue dos Penitentes', 'Drow'],
    spoiler: 0,
    campaign: 'mundo',
    related: ['milo', 'mira'],
  },
  {
    id: 'diario-matthias',
    name: 'Diário de Matthias Drachenfels',
    subtitle: 'Drachenfels, Vitius 13 · Propriedade Carstens-Drachenfels',
    kind: 'diario',
    author: 'Matthias Theobald von Dämmerlicht-Carstens Drachenfels',
    sigil: '🕯',
    summary:
      'Diário pessoal sob custódia da Dra. Elsbeth (e, em caso de morte, da reitora Auriphos). Registra o velório do irmão primogênito Friedrich no 9º aniversário de Matthias.',
    pages: [
      {
        heading: 'Cláusula de Custódia',
        text: [
          'Este volume pertence à família Carstens-Drachenfels e é confiado à Dra. Elsbeth Carstens-Drachenfels. Em caso de morte do autor, passa diretamente à reitora Auriphos, a Dragão de Ouro, para o arquivo do Aurum Sanctum. Diário pessoal, não acadêmico.',
        ],
      },
      {
        heading: "Drachenfels, Vitius 13'",
        text: [
          'No meu nono aniversário foi velado meu irmão primogênito, Friedrich, consumido por uma doença maligna do sangue. Observei cada sintoma: cansaço, palidez, olhos fundos, vômito de qualquer alimento, sede incessante que o fazia cuspir a própria água, pele quebradiça, fotossensibilidade e febre alta.',
          'Na véspera da chegada de Auriphos, Friedrich pediu perdão por não estar no meu aniversário. Foi enterrado no cemitério da família diante da Dragão de Ouro e dos nobres do Conselho (Hetzékimmer, Drachenfels e Friedman).',
        ],
      },
    ],
    tags: ['Aurum Sanctum', 'Medicina Arcana'],
    spoiler: 0,
    campaign: 'mundo',
    related: ['aurum-sanctum'],
  },
  {
    id: 'primeira-visao-gideon',
    name: 'A Primeira Visão de Gideon Scaleskin',
    subtitle: 'Gnosis, Aurus · Casebre Kobold',
    kind: 'carta',
    author: 'Crônica da Caravana da Coragem',
    sigil: '☾',
    summary:
      'Memória de infância de Gideon, Kalliana, Lucien, Nell e Revan na noite de Gnosis — o primeiro beijo na casa da árvore, dias antes da tragédia.',
    pages: [
      {
        heading: 'A casa da árvore na noite de Gnosis',
        text: [
          '"É meio difícil se sentir diferente de todo mundo... é uma espécie de prisão, sabe?" — disse Gideon.',
          '"Não existe isso de uma pessoa ser prisioneira do que ela é, e quem discorda pode me encontrar atrás da taverna do Bob à meia-noite." — respondeu Kalliana, sorrindo sob a lua de Gnosis.',
          'Gideon preparou um presente para a garota e planejava entregá-lo no dia seguinte, mas infelizmente, O Escritor havia pensado em uma história diferente para eles.',
        ],
      },
    ],
    tags: ['Caravana da Coragem', 'Gnosis'],
    spoiler: 20,
    campaign: 'aquilisar',
    related: ['gideon', 'salazar', 'guardia-segredos'],
  },

  // ───────────── Relíquias & Artefatos ─────────────
  {
    id: 'rompe-ceus',
    name: 'Rompe-Céus (e seu Fragmento)',
    subtitle: 'Relíquia · A Lâmina da Ruptura',
    kind: 'reliquia',
    sigil: '🗡',
    summary:
      'Espada lendária entregue pel\'O Déspota a Galamar Flameheart para dividir Aetherion em quatro partes. Zal\'kesh a chama de "a lâmina de meu pai".',
    body: [
      'Após a Ruptura, Galamar nunca mais foi visto empunhando a espada inteira. Um Fragmento da Rompe-Céus foi recuperado nos mares do sul pelo grupo de Aquilisar e hoje é empunhado por Hathor.',
    ],
    properties: [
      'Golpeia o Nome Verdadeiro e a própria essência de um ser.',
      'Pode arrancar uma habilidade inata diretamente da ficha do alvo ao custo de Dados de Vida do portador.',
      'Usada por Hathor para cortar a habilidade de voo de Zal\'kesh na Piscina Estrelada.',
    ],
    tags: ['Ruptura', 'Artefato'],
    spoiler: 0,
    related: ['aetherion', 'galamar', 'hathor', 'zalkesh'],
  },
  {
    id: 'anel-executor',
    name: 'O Anel do Executor',
    subtitle: 'Relíquia · Item Incomum (Sintonização) · Conjunto do Carrasco',
    kind: 'reliquia',
    sigil: '💍',
    summary:
      'Parte do Conjunto do Carrasco de Aetherion (junto ao Capuz/Manto), hoje portado por Tharion Veylak. Converte Dados de Vida em violência pura.',
    properties: [
      '4 cargas máximas (não recupera normalmente).',
      'Promessa de Violência (1x/dia, ação bônus): abastece o anel com seus próprios Dados de Vida (máx. igual ao nº de itens do Carrasco sintonizados). Ao atingir alvo não voluntário, gaste cargas para somar ao dano.',
      'O Preço da Paz: terminar descanso longo com 1+ cargas faz perdê-las e sofrer o dano equivalente (necrótico, irredutível, ignora resistências).',
      'Até o Último Fôlego: usar um Dado de Vida para qualquer fim que não curar PV concede +1 na CA até o próximo descanso longo.',
    ],
    tags: ['Conjunto do Carrasco', 'Tharion'],
    spoiler: 20,
    campaign: 'ecos',
    related: ['tharion'],
  },
  {
    id: 'cubo-salazar',
    name: 'O Cubo de Salazar',
    subtitle: 'Relíquia · Artefato de Linhagem',
    kind: 'reliquia',
    sigil: '⬡',
    summary:
      'Cubo arcano encontrado com um origami de borboleta. Muda conforme as emoções de Salazar, brilha amarelo e azul e carrega padrões das anotações de Derek Vaelthorn.',
    properties: [
      'Detectado pelo Sentido Divino de Allain como "um pouco divino".',
      'Atrelado ao demônio Arzadan e à conexão espiritual entre Salazar e Hathor.',
      'Tentá-lo abrir matou Salazar na Sessão 64, permitindo a possessão de Arzadan.',
    ],
    spoiler: 35,
    campaign: 'aquilisar',
    related: ['salazar', 'arzadan', 'linhagem-hathor'],
  },
  {
    id: 'luthienar',
    name: 'Luthienar',
    subtitle: 'Relíquia · Lâmina da Balança de Ordem e Caos',
    kind: 'reliquia',
    sigil: '⚔',
    summary:
      'Lâmina mutável forjada pelos pais celestiais de Hathor quando seu nascimento foi anunciado. Sua base escurece conforme o caos cresce.',
    properties: [
      'Oscila espiritualmente entre Ordem (Guiding Bolt) e Caos (Bane, Hex, Armor of Agathys).',
    ],
    spoiler: 0,
    campaign: 'aquilisar',
    related: ['hathor'],
  },
];

export const DOCUMENT_KINDS: Record<LoreDocument['kind'], { label: string; glyph: string }> = {
  diario: { label: 'Diários', glyph: '📖' },
  caderno: { label: 'Cadernos', glyph: '📓' },
  carta: { label: 'Crônicas & Cartas', glyph: '✉' },
  reliquia: { label: 'Relíquias & Artefatos', glyph: '🗡' },
};
