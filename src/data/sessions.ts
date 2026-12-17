import type { Moment, Session } from './types';

// Diários de Sessões (amostra representativa das duas campanhas) e Melhores Momentos.

export const sessions: Session[] = [
  // ───────────── O Segredo de Aquilisar ─────────────
  {
    id: 'aq-s01',
    number: 1,
    campaign: 'aquilisar',
    name: 'O Festival e o Rio',
    subtitle: 'Sessão 1 · Dobrarrio',
    summary:
      'Na Taverna Internius, o halfling Augusto revela que 8 anos atrás uma garota morreu no Festival de Dobrarrio, fechando o Campo Verde. O grupo recebe pistas sobre o Camarão Malcriado.',
    locations: ['Dobrarrio', 'Taverna Internius'],
    spoiler: 20,
  },
  {
    id: 'aq-s04',
    number: 4,
    campaign: 'aquilisar',
    name: 'O Orfanato da Praga',
    subtitle: 'Sessão 4 · Refúgio do Silêncio',
    summary:
      'Investigação no Retiro do Silêncio (monges de bocas costuradas) e no orfanato da Praga da Ruptura. Zumbis com penas negras, puzzle de caixas musicais e o sumiço de Tia Aveline.',
    locations: ['Refúgio do Silêncio', 'Orfanato da Praga'],
    spoiler: 20,
  },
  {
    id: 'aq-s10',
    number: 10,
    campaign: 'aquilisar',
    name: 'Aardinar e o Livro das Linhagens',
    subtitle: 'Sessão 10 · Refúgio do Silêncio',
    summary:
      'Hathor conversa com o Arconte Aardinar (417 anos) sobre "Destino", a lâmina que escurece e os três pontos no mapa de Odav.',
    locations: ['Refúgio do Silêncio'],
    spoiler: 20,
  },
  {
    id: 'aq-s22',
    number: 22,
    campaign: 'aquilisar',
    name: 'A Queda de Dobrarrio e Harzak',
    subtitle: 'Sessões 21–23 · Dobrarrio & Aquilisar',
    summary:
      'Retorno a uma Dobrarrio tomada por mortos-vivos; combate contra o meio-dragão Harzak. Em sonho compartilhado, Arzadan abre uma fenda verde para três olhos amarelos.',
    locations: ['Dobrarrio', 'Aquilisar'],
    spoiler: 35,
  },
  {
    id: 'aq-s43',
    number: 43,
    campaign: 'aquilisar',
    name: 'A Névoa de Memórias de Dorovar',
    subtitle: 'Sessões 43–44 · Farol de Dorovar',
    summary:
      'Visões de Tiamat, Bahamut, Galamar e Kaladwen. O grupo descobre que Lily Goodfoot, da Primeira Aliança, é A Corruptora e executa o ritual para curar a bruxa Vivienne.',
    locations: ['Farol de Dorovar'],
    spoiler: 60,
  },
  {
    id: 'aq-s51',
    number: 51,
    campaign: 'aquilisar',
    name: 'A Tartaruga-Dragão e o Rei do Mar',
    subtitle: 'Sessão 51 · Mares do Sul',
    summary:
      'Caldeirão das bruxas destruído, Tartaruga-Dragão liberta e Fragmento da Rompe-Céus obtido. Agnan, o Rei do Mar, retorna e executa Andraste diante de todos.',
    locations: ['Tartaruga-Dragão'],
    spoiler: 60,
  },
  {
    id: 'aq-s54',
    number: 54,
    campaign: 'aquilisar',
    name: 'Viagem ao Limiar (3427 D.C.)',
    subtitle: 'Sessão 54 · Porto de Selene & O Limiar',
    summary:
      'Em Porto de Selene, o grupo atravessa para O Limiar, descobrindo a datação Depois da Cisão e reencontrando Dorovar Stonehelm. Garon junta-se ao bando pouco depois.',
    locations: ['Porto de Selene', 'O Limiar'],
    spoiler: 75,
  },
  {
    id: 'aq-s64',
    number: 64,
    campaign: 'aquilisar',
    name: 'A Morte de Dimitri e a Tomada de Arzadan',
    subtitle: 'Sessão 64 · Drakeswatch',
    summary:
      'Salazar tenta abrir o cubo e morre; Arzadan possui seu corpo, diz "Tal pai, tal filha" a Allain e vaporiza Dimitri Ackermann. Kassandra e O Errante trazem Salazar e Hathor de volta.',
    locations: ['Drakeswatch', 'Oficina de Dimitri'],
    spoiler: 82,
  },
  {
    id: 'aq-s67',
    number: 67,
    campaign: 'aquilisar',
    name: 'Season Finale — A Piscina Estrelada',
    subtitle: 'Atos I & II · Sob Aquilisar',
    summary:
      'Reanimação de Tia Aveline com o Nome "Vingança". Descida à Piscina Estrelada, onde Zynthradyx, Voltarix e Crysalith estão cativos. Hathor arranca o voo de Zal\'kesh.',
    locations: ['Aquilisar', 'A Piscina Estrelada'],
    spoiler: 92,
  },

  // ───────────── Ecos do Passado ─────────────
  {
    id: 'ec-s01',
    number: 1,
    campaign: 'ecos',
    name: 'Um Começo Tenso na Garganta de Aelric',
    subtitle: 'Sessões 1–3 · Fossofundo',
    summary:
      'Salvos pela cúpula arcana de Thallys Nivalen, os heróis aceitam a missão nos níveis inferiores. Baerylis sentença Tharion; Ignis Holt finge ser A Conhecedora diante da armadura de Quillpeak.',
    locations: ['Fossofundo', 'Garganta de Aelric'],
    spoiler: 35,
  },
  {
    id: 'ec-s06',
    number: 6,
    campaign: 'ecos',
    name: 'Drahal-Tuur, a Cidade Sem Volta',
    subtitle: 'Sessões 6–10 · Underdark',
    summary:
      'O grupo recebe a Marca da Montanha Invertida, conhece a silenciosa Drahal-Tuur e a Rainha Nhaerys T\'sathar. Rhodes aparece na sala restrita e resgatam a druida Nimue.',
    locations: ['Drahal-Tuur'],
    spoiler: 60,
  },
  {
    id: 'ec-s11',
    number: 11,
    campaign: 'ecos',
    name: 'O Toque do Errante',
    subtitle: 'Sessões 11–14 · Três Fendas',
    summary:
      'Num altar sombrio, Rhodes enxerga O Errante (com feições de Tharion) e o impede de levar Krauser. Johanna e Vyron unem-se ao grupo; Lisef é assassinado nas Três Fendas.',
    locations: ['Três Fendas'],
    spoiler: 60,
  },
  {
    id: 'ec-s21',
    number: 21,
    campaign: 'ecos',
    name: 'O Carrasco de Aetherion & Templo dos Gigantes',
    subtitle: 'Sessões 20–23 · Pântano de Cogumelos',
    summary:
      'Obtenção do osso de Alator. Na cabana do Arquivista dissidente "O Pai", Tharion veste o Capuz do Carrasco e revê o jovem Galamar. Uma fratura temporal revela o esqueleto ancestral de Rhodes.',
    locations: ['Cabana do Pai', 'Templo dos Quatro Gigantes'],
    spoiler: 75,
  },
  {
    id: 'ec-s29',
    number: 29,
    campaign: 'ecos',
    name: 'O Acordo com Ivras e o Lago Profano',
    subtitle: 'Sessões 25–29 · Profundezas',
    summary:
      'Johanna descobre a origem humana de Vyron no livro de Baerylis. Wilfas cai; o grupo negocia com o dragão subterrâneo Ivras e alcança o Lago Profano enquanto Thallys foge.',
    locations: ['Lago Profano'],
    spoiler: 85,
  },
];

export const moments: Moment[] = [
  // Clímax, Tragédias e Reviravoltas
  {
    id: 'm-duelo-ceus',
    title: 'A Queda de Drakeswatch e o Duelo nos Céus',
    text: 'Hyndrax e Vordak duelam nos céus enquanto o grupo foge pelo portal de Kalliana — e Vordak encontra os ossos do filho Harzak na mansão, soltando um rugido de ódio ouvido por toda Odav.',
    category: 'climax',
    campaign: 'aquilisar',
    spoiler: 82,
    session: 'Aquilisar · Arco de Drakeswatch',
  },
  {
    id: 'm-morte-dimitri',
    title: 'A Morte de Dimitri e a Tomada de Arzadan',
    text: 'Salazar morre abrindo o cubo; Arzadan o possui, diz "Tal pai, tal filha" a Allain e vaporiza Dimitri com Fire Bolt. Gideon peita O Errante e Kassandra revive Salazar com esferas elétricas.',
    category: 'climax',
    campaign: 'aquilisar',
    spoiler: 82,
    session: 'Aquilisar · Sessão 64',
  },
  {
    id: 'm-passado-tharion',
    title: 'A Revelação do Passado de Tharion',
    text: 'Ao vestir o Capuz do Carrasco, Tharion revê uma execução sob Aetherion — e reconhece na multidão os olhos do jovem genasi Galamar Flameheart.',
    category: 'climax',
    campaign: 'ecos',
    spoiler: 75,
    session: 'Ecos · Sessão 21',
  },

  // Combates Cinematográficos
  {
    id: 'm-flechada-garon',
    title: 'A Flechada Lendária de Garon',
    text: 'De centenas de metros, guiada pela bênção espectral d\'O Peregrino, a flecha de Garon atravessa o campo e oblitera o ponto vital do amálgama infernal/celestial de Dimitri.',
    category: 'combate',
    campaign: 'aquilisar',
    spoiler: 75,
    session: 'Aquilisar · Sessão 62',
  },
  {
    id: 'm-dedos-decepados',
    title: 'O Combate dos Dedos Decepados',
    text: 'No resgate de Nimue, Tharion decepa os dois braços da líder inimiga à beira do abismo enquanto Rhodes saca o escudo "como o Capitão América no Ultimato" e parte um inimigo ao meio.',
    category: 'combate',
    campaign: 'ecos',
    spoiler: 60,
    session: 'Ecos · Episódio 10',
  },
  {
    id: 'm-banimento-tozak',
    title: 'O Banimento "Photoshop Invertido" de Thozac',
    text: 'Um soco de Salazar ativa um Glyph of Warding gravado no peito do diabo Thozac, mandando-o de volta aos Planos Inferiores numa explosão de chama negra.',
    category: 'combate',
    campaign: 'aquilisar',
    spoiler: 75,
    session: 'Aquilisar · Arco Marítimo',
  },

  // Lore Drops e Mind Bends
  {
    id: 'm-drazor',
    title: 'O Encontro com Drazor, o Fulminante',
    text: 'Irmão de Alator, de uma era anterior à Ruptura e aos dragões: Drazor, Bravak e Sigvir executaram Alator sob comando direto d\'O Escritor.',
    category: 'lore',
    campaign: 'ecos',
    spoiler: 75,
    session: 'Ecos · Templo dos Gigantes',
  },
  {
    id: 'm-esqueleto-rhodes',
    title: 'O Esqueleto de Cinco Olhos de Rhodes',
    text: 'No Templo dos Gigantes, Rhodes encontra um esqueleto de cinco olhos vestindo a armadura exata de seus sonhos — um Aasimar primordial pré-Cataclismo que era ele mesmo.',
    category: 'lore',
    campaign: 'ecos',
    spoiler: 75,
    session: 'Ecos · Sessão 23',
  },
  {
    id: 'm-jantar-ztan',
    title: 'O "Jantar" dos Arquivistas em Drahal-Tuur',
    text: 'Um Ztan devora o cérebro de um drow vivo enquanto discute calmamente "o valor eterno das histórias e memórias".',
    category: 'lore',
    campaign: 'ecos',
    spoiler: 60,
    session: 'Ecos · Sessão 12',
  },
  {
    id: 'm-espelho-allain',
    title: 'O Passado de Allain no Espelho',
    text: 'O espelho do tempo revela que Allain era um humano bigodudo, soldado condecorado da Guarda do Dragão de Aetherion, antes de ser lançado à Feywild.',
    category: 'lore',
    campaign: 'aquilisar',
    spoiler: 60,
    session: 'Aquilisar · Sessão 43',
  },

  // Pérolas Cômicas
  {
    id: 'm-ignis-elindra',
    title: 'Ignis virando "Elindra" no Duelo de Bluff',
    text: 'Diante da armadura guardiã de Quillpeak, Ignis arranca os chifres e assume o rosto d\'A Conhecedora: "Sua missão acabou, pode descansar." O elmo cai e rola no chão.',
    category: 'comico',
    campaign: 'ecos',
    spoiler: 35,
    session: 'Ecos · Sessão 3',
  },
  {
    id: 'm-pacto-dedinho',
    title: 'O "Pacto de Dedinho" do Gideon',
    text: 'A adesão formal de Gideon à Segunda Aliança contra os Reis Dragões foi selada com um juramento de dedinho bêbado no boteco com Brynn.',
    category: 'comico',
    campaign: 'aquilisar',
    spoiler: 82,
    session: 'Aquilisar · Drakeswatch',
  },
  {
    id: 'm-dr-dragao',
    title: 'A "DR" com o Dragão Moribundo no Quarto',
    text: 'Enquanto o Dragão Azul Hyndrax sangra eletricidade no chão após a surra de Vordak, Salazar e Morgan aproveitam para ter uma DR pesada sobre o noivado.',
    category: 'comico',
    campaign: 'aquilisar',
    spoiler: 82,
    session: 'Aquilisar · Sessão 64',
  },
  {
    id: 'm-cogumelinhos',
    title: 'O Arquivista "Pai" e os Cogumelinhos Fofos',
    text: 'O único Ztan dissidente não flutua, mora numa cabana e cria cogumelos telepáticos que chamam todos de "comida" — e fofocam que os dragões lá em cima sumiram.',
    category: 'comico',
    campaign: 'ecos',
    spoiler: 75,
    session: 'Ecos · Sessão 21',
  },
];

export const MOMENT_CATEGORIES: Record<Moment['category'], { label: string; glyph: string }> = {
  climax: { label: 'Clímax & Reviravoltas', glyph: '🔥' },
  combate: { label: 'Combates Cinematográficos', glyph: '⚔' },
  lore: { label: 'Lore Drops & Mind Bends', glyph: '👁' },
  comico: { label: 'Pérolas & Roleplay Raiz', glyph: '🎲' },
};
