import type { Era, SyncRow } from './types';

// Linha do Tempo Completa e Sincronizada de Odav (Eras I a IV + tabela paralela de 363 d.R.)
// Fonte: Enciclopédia Magna de Odav — Parte 3.

export const eras: Era[] = [
  {
    id: 'era-1',
    numeral: 'ERA I',
    name: 'A Criação, os Impérios Esquecidos e a Primeira Aliança',
    span: 'Pré-Cataclismo · c. 3427 anos após a Cisão',
    intro:
      'Do Caos Elemental organizado pela palavra escrita d\'O Escritor até a construção do forte de Emberhold pela Primeira Aliança.',
    events: [
      {
        id: 't-cisao',
        date: '0 D.C. (Cisão)',
        title: 'O Alvorecer do Cosmos e a Cisão',
        text: 'O Escritor organiza o Caos Elemental, escreve os Nomes Verdadeiros em Celestial e separa o Leste do Oeste, isolando Odav no centro de bolsões planares.',
        spoiler: 0,
        related: ['escritor', 'limiar'],
      },
      {
        id: 't-nagas-gigantes',
        date: 'Pré-Cataclismo',
        title: 'Era das Nagas e Era dos Gigantes',
        text: 'Antigos impérios de Nagas governam a superfície. Os Gigantes dominam a Cronomancia e a Onomancia; quatro líderes são venerados no templo hoje soterrado sob Fossofundo: Alator, Siga, Vac e Drzor.',
        spoiler: 35,
        related: ['obra-templo-gigantes'],
      },
      {
        id: 't-traicao-alator',
        date: 'Pré-Cataclismo',
        title: 'A Traição dos Gigantes',
        text: 'Os irmãos de Alator (Drazor, Bravak e Sigvir) o traem e o assassinam por comando d\'O Escritor. Um aliado próximo — a encarnação passada de Rhodes — morre no subsolo com tábuas onomânticas.',
        spoiler: 75,
        campaign: 'ecos',
        related: ['rhodes', 'obra-templo-gigantes'],
      },
      {
        id: 't-emberhold',
        date: 'Pré-Cataclismo',
        title: 'Emberhold e a Primeira Aliança',
        text: 'Representantes de todas as raças constroem Emberhold sob a tutela d\'O Escritor: Elyndria e Elred Whisperwind, Baal Shadowscar, Lily Goodfoot, Abraham Belrose, A Senhora das Profundezas, Balin, Archie e Arik.',
        spoiler: 0,
        related: ['conhecedora', 'errante', 'corruptora'],
      },
    ],
  },
  {
    id: 'era-2',
    numeral: 'ERA II',
    name: 'O Grande Cataclismo e os 700 Anos de Paz',
    span: '0 d.C. – 704 d.C.',
    intro:
      'A vitória d\'O Escritor sobre o Caos Elemental, o surgimento da Shadowfell, da Feywild e de Aetherion, e sete séculos de prosperidade.',
    events: [
      {
        id: 't-cataclismo',
        date: '0 d.C.',
        title: 'O Grande Cataclismo e os Três Tremores',
        text: 'Elyndria transporta o Monte Quillpeak para um plano próprio (criando Fossofundo) e ascende como A Conhecedora. Os três tremores criam a Shadowfell, a Feywild e Aetherion. O Escritor entrega seu livro a Baal Shadowscar e se retira.',
        spoiler: 0,
        related: ['conhecedora', 'aetherion', 'fossofundo'],
      },
      {
        id: 't-escolha-subterraneo',
        date: '0 d.C.',
        title: 'A Escolha no Subterrâneo',
        text: 'Elred Whisperwind decide subir à superfície para ajudar a irmã, mas sua companheira — A Senhora das Profundezas — permanece para proteger os povos subterrâneos, fundando a guarda de Drahal-Tuur.',
        spoiler: 35,
        campaign: 'ecos',
        related: ['senhora-profundezas', 'drahal-tuur'],
      },
      {
        id: 't-vitius',
        date: '8º Dia Pós-Cataclismo',
        title: 'Origem de Vitius',
        text: 'Primeira aparição registrada d\'A Corruptora, instituindo o 8º dia de cada semana como dia de reclusão e vigília com velas acesas.',
        spoiler: 0,
        related: ['corruptora'],
      },
      {
        id: 't-fundacoes',
        date: 'Primeiros Anos d.C.',
        title: 'Fundação de Dobrarrio, Aeloria e o Primeiro Eclipse',
        text: 'Elred cria Aetherion; o marinheiro Thalrim descobre Aquilisar e funda Dobrarrio; um ritual falho congela eternamente as noites nas Areias de Eclipsia; Abraham Belrose ergue travas elementais e projeta Aeloria.',
        spoiler: 0,
        related: ['dobrarrio', 'areias-eclipsia', 'aeloria'],
      },
      {
        id: 't-tharion-nasce',
        date: '568 d.C.',
        title: 'Nascimento de Tharion Veylak',
        text: 'Tharion nasce no clã drow Baan\'hak sob o Monte Gorath. Por volta de 668 d.C., torna-se O Carrasco de Aetherion na Guarda do Dragão em Drakeswatch, ao lado de Allain.',
        spoiler: 20,
        campaign: 'ecos',
        related: ['tharion', 'allain'],
      },
    ],
  },
  {
    id: 'era-3',
    numeral: 'ERA III',
    name: 'A Ruptura e as Guerras Dracônicas',
    span: '704 d.C. (0 d.R.) – 362 d.R.',
    intro:
      'O assassinato de Aetherion, a década de guerra divina, a Trégua dos Gigantes e o Xadrez Dracônico que divide o continente.',
    events: [
      {
        id: 't-ruptura',
        date: '704 d.C. / 0 d.R.',
        title: 'A Ruptura e a Apoteose de Galamar',
        text: 'Com a Rompe-Céus, Galamar Flameheart divide Aetherion em Bahamut, Tiamat, Engur e Prismar. Tiamat o mata nos degraus do Monte Gor e O Déspota reclama sua alma na primeira Apoteose. A Praga da Ruptura assola Odav.',
        spoiler: 0,
        related: ['aetherion', 'galamar', 'rompe-ceus', 'refugio-silencio'],
      },
      {
        id: 't-tregua',
        date: '0 – 10 d.R.',
        title: 'A Trégua dos Gigantes e o Êxodo Élfico',
        text: 'Após uma década e um dia de guerra, os Quatro Deuses Dragões se retiram aos planos exteriores. Kaladwen (Kala) sacrifica-se mantendo portais à Feywild abertos e ascende como A Protetora. Allain fica preso na Feywild.',
        spoiler: 0,
        related: ['protetora', 'allain'],
      },
      {
        id: 't-flametide',
        date: '32 d.R.',
        title: 'Morte de Thalasson',
        text: 'Flametide mata o dragão prateado Thalasson. Seu sangue fertiliza a Coroa da Campina e gera a Clareira dos Sussurros, onde Zarannis funda o Enclave da Folha Dourada.',
        spoiler: 0,
        related: ['coroa-campina', 'clareira-sussurros'],
      },
      {
        id: 't-garra-escorpiao',
        date: '77 d.R.',
        title: 'Fundação d\'A Garra do Escorpião',
        text: 'Nasce em Dunasul a mais proeminente guilda criminosa de Odav, comandada pel\'O Escorpião do Oásis sob a taxa de manutenção de Khallius.',
        spoiler: 0,
        related: ['dunasul', 'agente-escorpioes'],
      },
      {
        id: 't-quillpeak-feywild',
        date: '98 d.R. – 107 d.R.',
        title: 'Avistamento do Monte Quillpeak na Feywild',
        text: 'Uma montanha maior que o Monte Gor — teorizada como o perdido Quillpeak — é avistada na Feywild em 98 d.R. antes de sumir novamente; elfos retornados em 107 d.R. confirmam o relato.',
        spoiler: 0,
        related: ['conhecedora', 'fossofundo', 'feywild'],
      },
      {
        id: 't-drakeswatch',
        date: '117 d.R.',
        title: 'Zynthradyx toma Drakeswatch',
        text: 'O Dragão Vermelho conquista o Monte Gor e Drakeswatch, nomeando o Dragão Azul Hyndrax como regente da cidade.',
        spoiler: 0,
        related: ['drakeswatch', 'monte-gor'],
      },
      {
        id: 't-vida-oculta-tharion',
        date: 'c. 150 d.R. – 350 d.R.',
        title: 'A Vida Oculta de Tharion Veylak e o Assassinato de Aedric',
        text: 'Após 100 anos como mercenário e 50 anos na Marcha Índigo de Baerylis, Tharion deserta por amor à humana Elira Doven. Vive em PortoPedra até perder a esposa, os filhos e ter o neto Aedric (14 anos) assassinado com uma adaga de pedra.',
        spoiler: 20,
        campaign: 'ecos',
        related: ['tharion', 'portopedra', 'thornbrook'],
      },
      {
        id: 't-selene-alianca',
        date: '171 – 191 d.R.',
        title: 'Morte de Selene e Fundação da Segunda Aliança',
        text: 'Selene expulsa Voranax sozinha antes de morrer (171 d.R.). Vinte anos depois (191 d.R.), nasce a Segunda Aliança e A Insurgência contra os Reis Dragões.',
        spoiler: 0,
        related: ['porto-selene'],
      },
      {
        id: 't-vyron-oitava-runa',
        date: '344 – 354 d.R.',
        title: 'Sequestro de Vyron & Desastre da Oitava Runa',
        text: 'Agentes de Baerylis sequestram o bebê humano que se tornará Vyron em Thornbrook (344 d.R.). Nas Ruínas de Vaess-Thalara, Dimitri Ackermann conduz o ritual em que Ydras se sacrifica para selar Z\'oridan.',
        spoiler: 75,
        related: ['vyron', 'dimitri', 'linhagem-derek'],
      },
      {
        id: 't-aeloria-livre',
        date: '355 d.R.',
        title: 'Queda de Voranax e Libertação de Aeloria',
        text: 'A Segunda Aliança abate o primeiro dragão da história e liberta Aeloria; manifesta-se O Unificador. No mesmo ano, uma garota morre no Festival de Dobrarrio.',
        spoiler: 0,
        related: ['aeloria', 'unificador', 'dobrarrio'],
      },
      {
        id: 't-ritual-johanna',
        date: 'c. 355 – 362 d.R.',
        title: 'O Ritual Proibido de Johanna Taschel',
        text: 'Após a morte de seu marido Kashen (professor élfico do Aurum Sanctum) no Véu do Dragão, Johanna realiza um ritual proibido em sua cabana que funde a alma e consciência de Kashen à sua própria mente.',
        spoiler: 35,
        campaign: 'ecos',
        related: ['johanna', 'veu-do-dragao', 'aurum-sanctum'],
      },
    ],
  },
  {
    id: 'era-4',
    numeral: 'ERA IV',
    name: 'O Presente Sincronizado — As Duas Campanhas',
    span: 'Ano 363 d.R.',
    intro:
      'O Segredo de Aquilisar (superfície e mares, 0%–100%) e Ecos do Passado (Fossofundo e Underdark, em paralelo até 85%).',
    events: [
      {
        id: 't-363-inicio',
        date: '363 d.R. · 0–20%',
        title: 'As Luzes de Aquilisar se Apagam',
        text: 'Em Dobrarrio, heróis investigam o enfraquecimento de Aquilisar e os mortos com penas negras. Em Fossofundo, Ayla Taschel foge com Darwin levando o livro criptografado de Baerylis.',
        spoiler: 0,
        related: ['aquilisar', 'fossofundo'],
      },
      {
        id: 't-363-desaparecimento',
        date: '363 d.R. · 75–82%',
        title: 'Morte de Dimitri e Sumiço dos Três Reis Dragões',
        text: 'Arzadan possui Salazar e mata Dimitri em Drakeswatch. Zynthradyx, Voltarix e Crysalith desaparecem misteriosamente da superfície; no acampamento rebelde, Ayla revela que foram levados por Kash\'Zalk.',
        spoiler: 82,
        related: ['dimitri', 'zalkesh', 'salazar'],
      },
      {
        id: 't-363-lago-profano',
        date: '363 d.R. · 85%',
        title: 'O Lago Profano (Limite de Ecos do Passado)',
        text: 'Wilfas cai diante das torres dos Arquivistas; o grupo faz acordo com o dragão Ivras e alcança o Lago Profano enquanto Thallys foge com o livro de Baerylis e o osso de Alator.',
        spoiler: 85,
        campaign: 'ecos',
        related: ['lago-profano', 'ivras'],
      },
      {
        id: 't-363-finale',
        date: '363 d.R. · 92–100%',
        title: 'Season Finale — A Piscina Estrelada',
        text: 'Sob Aquilisar, os heróis enfrentam Zal\'kesh e Arzadan onde os Três Reis Dragões têm seus Nomes Verdadeiros reescritos. Hathor usa o Fragmento da Rompe-Céus para arrancar o voo da aberração.',
        spoiler: 92,
        campaign: 'aquilisar',
        related: ['piscina-estrelada', 'hathor', 'zalkesh'],
      },
    ],
  },
];

/** Tabela de sincronização paralela das duas campanhas em 363 d.R. */
export const sync363: SyncRow[] = [
  {
    range: '0% – 20%',
    spoiler: 20,
    aquilisar: {
      title: 'Atos Iniciais em Dobrarrio (S1–15)',
      text: 'Investigação do enfraquecimento de Aquilisar, famílias Belmont e Lysandre, zumbis com penas negras, sumiço de Tia Aveline e encontro de Hathor com Aardinar no Refúgio do Silêncio.',
    },
    ecos: {
      title: 'Antecedentes em Fossofundo',
      text: 'Ayla Taschel foge com Darwin (que rouba o livro de safira de Baerylis). Ambos recebem a Marca da Montanha Invertida e se unem à Rebelião de Drahal-Tuur.',
    },
  },
  {
    range: '20% – 35%',
    spoiler: 35,
    aquilisar: {
      title: 'A Queda de Dobrarrio e a Visão de Zal\'kesh (S16–23)',
      text: 'Treinamento com Zarannis na Clareira dos Sussurros. Retorno a Dobrarrio tomada por mortos-vivos; combate contra Harzak; visão de Arzadan abrindo a fenda verde para três olhos amarelos.',
    },
    ecos: {
      title: 'Descida pela Garganta de Aelric (S1–5)',
      text: 'Expedição de Thallys Nivalen com Tharion, Rhodes, Krauser e demais membros. Armadura milenar de Quillpeak e cachoeira de gravidade invertida.',
    },
  },
  {
    range: '35% – 60%',
    spoiler: 60,
    aquilisar: {
      title: 'O Mar, Farol de Dorovar e Tartaruga-Dragão (S24–52)',
      text: 'Descoberta de que Lily Goodfoot é a Corruptora; cura de Vivienne; aliança com Marlow e Agnan; invasão à Tartaruga-Dragão e conquista do Fragmento da Rompe-Céus.',
    },
    ecos: {
      title: 'Drahal-Tuur e as Três Fendas (S6–14)',
      text: 'Marca da Montanha Invertida. Rhodes encontra a Senhora das Profundezas aprisionada. Johanna e Vyron entram no grupo. Assassinato de Lisef nas Três Fendas.',
    },
  },
  {
    range: '60% – 75%',
    spoiler: 75,
    aquilisar: {
      title: 'Porto de Selene, O Limiar e Drakeswatch (S53–62)',
      text: 'Conselho das Ondas, viagem planar ao Limiar (3427 D.C.), entrada de Garon. Chegada a Drakeswatch sob ataque de Hyndrax; encontro com Dimitri Ackermann e Kassandra.',
    },
    ecos: {
      title: 'Pântano de Cogumelos, "O Pai" e Templo dos Gigantes (S15–23)',
      text: 'Naga de ossos, aranha temporal, osso de Alator. Visita ao Arquivista dissidente "O Pai" (Capuz do Carrasco). Fratura temporal revela o Templo dos Quatro Gigantes e o esqueleto ancestral de Rhodes.',
    },
  },
  {
    range: '75% – 82%',
    spoiler: 82,
    aquilisar: {
      title: 'Morte de Dimitri, Marlow e Sumiço dos 3 Dragões (S63–65)',
      text: 'Salazar abre o cubo; Arzadan o possui, revela "Tal pai, tal filha" e mata Dimitri. Libertação de Marlow. Zynthradyx, Voltarix e Crysalith somem da superfície.',
    },
    ecos: {
      title: 'Reencontro Rebelde e o Segredo de Vyron (Ep. 24 / S25)',
      text: 'Reencontro com Elder, Ayla e Darwin. Ayla revela que os 3 dragões foram devorados por Kash\'Zalk. Johanna traduz o livro de Baerylis e descobre o sequestro de Vyron em Thornbrook.',
    },
  },
  {
    range: '82% – 85%',
    spoiler: 85,
    aquilisar: {
      title: 'Muralha da Vigia e Retorno a Dobrarrio (S66)',
      text: 'Na Mansão Scaleskin, Gideon e Brynn recrutam o grupo. Na Muralha da Vigia, encontram a bruxa empalada em gelo eterno e partem para Aquilisar.',
    },
    ecos: {
      title: '🔴 Limite de Ecos: O Lago Profano (Ep. 26–28 / S27–29)',
      text: 'Devoradores de Intelecto, papel divino "Cinzas", morte de Wilfas, acordo com Ivras (Crysalith era Dragão de Cristal) e chegada ao Lago Profano enquanto Thallys foge.',
    },
  },
  {
    range: '85% – 92%',
    spoiler: 92,
    aquilisar: {
      title: 'Season Finale — Ato I: A Piscina Estrelada',
      text: 'Derrota de Addie; aparição d\'O Errante; reanimação de Tia Aveline com o Nome "Vingança". Descida à Piscina Estrelada onde os 3 Reis Dragões estão cativos; Hathor arranca o voo de Zal\'kesh.',
    },
  },
  {
    range: '92% – 100%',
    spoiler: 100,
    aquilisar: {
      title: '🔥 Season Finale — Ato II (100% da Timeline)',
      text: 'Desfecho do confronto apocalíptico sob Aquilisar contra Zal\'kesh e Arzadan, decidindo o destino dos Três Reis Dragões, do Fragmento da Rompe-Céus e da barreira planar de Odav.',
    },
  },
];
