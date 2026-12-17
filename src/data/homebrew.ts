import type { CookOption, HomebrewEntry } from './types';

// Homebrew de Odav — Subclasses, Antecedentes, Talentos, Calendário de 365 dias e Garon's Cookbook.
// Fontes: Guia do Jogador (págs. 14–28) e As Crônicas de Odav.

// ───────────────────── Calendário de 365 Dias ─────────────────────
export interface MonthInfo {
  index: number;
  name: string;
  season: string;
  accent: string;
  note: string;
}

export interface WeekdayInfo {
  day: number;
  name: string;
  patron: string;
  closed?: boolean;
  note: string;
}

export const MONTHS: MonthInfo[] = [
  { index: 0, name: 'Viret', season: 'Primavera', accent: '#6B9E78', note: 'Despertar das plantações e degelo nas montanhas do norte.' },
  { index: 1, name: 'Flammas', season: 'Verão', accent: '#C5A059', note: 'Sol alto sob a bênção d\'A Forja; estação das grandes caravanas.' },
  { index: 2, name: 'Chrysas', season: 'Baixo Outono', accent: '#C47A3B', note: 'Primeira metade do longo outono de Odav; colheitas na Coroa da Campina.' },
  { index: 3, name: 'Aurus', season: 'Alto Outono', accent: '#A85838', note: 'Folhas douradas e noites límpidas de Gnosis.' },
  { index: 4, name: 'Kryos', season: 'Inverno', accent: '#7B8FB8', note: 'Nevascas nas Escamas de Valthrun e vigília em Snowcloak.' },
];

export const WEEKDAYS: WeekdayInfo[] = [
  { day: 1, name: 'Cronius', patron: 'O Ciclo', note: 'Marca o início de uma nova semana.' },
  { day: 2, name: 'Omnis', patron: 'A Conhecedora', note: 'Dia dedicado aos estudos arcanos e à memória de Quillpeak.' },
  { day: 3, name: 'Artisia', patron: 'A Forja', note: 'Dia de ofícios, metalurgia e agradecimentos ao Sol.' },
  { day: 4, name: 'Aethos', patron: 'Aetherion', note: 'Reverência ao antigo Deus Dragão de Platina.' },
  { day: 5, name: 'Quisah', patron: 'A Inquisidora', note: 'Dia tradicional de julgamentos por toda Odav.' },
  { day: 6, name: 'Dysiea', patron: 'O Peregrino', note: 'Dia propício para partidas, viagens e estudos planares.' },
  { day: 7, name: 'Verius', patron: 'A Inquisidora', note: 'Dia de pronunciamento dos vereditos iniciados em Quisah.' },
  { day: 8, name: 'Vitius', patron: 'A Corruptora', closed: true, note: 'Comércio fechado. Vigília silenciosa em casa com velas acesas, lembrando a 1ª aparição d\'A Corruptora.' },
  { day: 9, name: 'Fortuna', patron: 'A Imprevisível', closed: true, note: 'Comércio fechado. Festas, brindes e celebrações após a tensão de Vitius.' },
  { day: 10, name: 'Iteria', patron: 'O Peregrino', note: 'Segundo dia dedicado ao Santo das estradas e das fitinhas.' },
  { day: 11, name: 'Gnosis', patron: 'A Guardiã dos Segredos', note: 'Noite em que a Lua brilha mais forte — costume de confessar um segredo.' },
  { day: 12, name: 'Vulnos', patron: 'Observância Menor', note: 'Dia comum de trabalho e observâncias locais.' },
  { day: 13, name: 'Visus', patron: 'O Observador', note: 'Dia de atenção aos presságios e sinais no horizonte.' },
  { day: 14, name: 'Liatha', patron: 'O Unificador', closed: true, note: 'Comércio fechado. Descanso e encerramento da semana.' },
];

export const FINAL_DAYS: WeekdayInfo[] = [
  { day: 15, name: 'Auras', patron: 'Fim de Ciclo', note: '1º dos três dias finais do mês — celebração popular ou início da cobrança de tributos dracônicos.' },
  { day: 16, name: 'Zenitos', patron: 'Fim de Ciclo', note: '2º dia final do mês — ápice das festividades de transição e ofertas.' },
  { day: 17, name: 'Termius', patron: 'Fim de Ciclo', note: 'Último dia do mês (73º dia) — preces para o novo mês e coleta final dos Reis Dragões.' },
];

// ───────────────────── Garon's Cookbook ─────────────────────
export const COOK_BASE_DC = 11;
export const COOK_EXTENDED_DC = 2; // 8h em vez de 4h

export const COOK_BASES: CookOption[] = [
  {
    id: 'animal',
    name: 'Animal',
    sigil: '🍖',
    effect: '5 + Bônus de Proficiência em Pontos de Vida temporários (acumula com o talento Chef).',
    dcMod: 0,
  },
  {
    id: 'vegetal',
    name: 'Vegetal',
    sigil: '🥗',
    effect: '+5 pés de deslocamento pela duração do prato.',
    dcMod: 0,
  },
  {
    id: 'fungico',
    name: 'Fúngico',
    sigil: '🍄',
    effect: 'Resistência a dano necrótico OU veneno (escolhido ao cozinhar).',
    dcMod: 0,
  },
  {
    id: 'massas',
    name: 'Massas, Pães e Bolos',
    sigil: '🥖',
    effect: '+1 em testes de salvamento de Constituição, Força OU Destreza (escolhido ao cozinhar).',
    dcMod: 0,
  },
];

export const COOK_SEASONINGS: CookOption[] = [
  {
    id: 'salgado',
    name: 'Salgado',
    sigil: '🧂',
    effect: '+1d6 em um teste de Força, Atletismo ou Acrobacia.',
    penalty: 'Primeiro teste de salvamento de Constituição reduzido em 1d4.',
    dcMod: 0,
  },
  {
    id: 'doce',
    name: 'Doce',
    sigil: '🍯',
    effect: '+1d6 em um teste de Persuasão ou Atuação (Performance).',
    penalty: 'Primeira salvaguarda contra encantamento (charm) reduzida em 1d4.',
    dcMod: 0,
  },
  {
    id: 'azedo',
    name: 'Azedo',
    sigil: '🍋',
    effect: '+1d6 em um teste de Destreza ou Intimidação.',
    penalty: 'Primeiro teste de Percepção ou Intuição reduzido em 1d4.',
    dcMod: 0,
  },
  {
    id: 'amargo',
    name: 'Amargo',
    sigil: '🌿',
    effect: '+1d6 em uma salvaguarda contra encantamento (charm).',
    penalty: 'Primeiro teste de Persuasão ou Intimidação reduzido em 1d4.',
    dcMod: 0,
  },
  {
    id: 'umami',
    name: 'Umami',
    sigil: '🍲',
    effect: '+1d6 em um teste de Investigação ou História.',
    penalty: 'Primeiro teste de Iniciativa reduzido em 1d4.',
    dcMod: 0,
  },
];

export const COOK_COMPLEMENTS: CookOption[] = [
  { id: 'crocante', name: 'Crocante', sigil: '✨', dcMod: 1, effect: 'Pode adicionar +1d4 a uma rolagem de ataque.' },
  { id: 'cremoso', name: 'Cremoso', sigil: '🥛', dcMod: 1, effect: 'Reação: +2 na CA uma vez pela duração.' },
  { id: 'picante', name: 'Picante', sigil: '🌶', dcMod: 2, effect: '+1 nos testes de Iniciativa.' },
  { id: 'defumado', name: 'Defumado', sigil: '💨', dcMod: 2, effect: '+1 em testes de Furtividade.' },
  { id: 'gelado', name: 'Gelado', sigil: '❄', dcMod: 3, effect: 'Resistência a dano de fogo.' },
  { id: 'quente', name: 'Quente', sigil: '🔥', dcMod: 3, effect: 'Resistência a dano de frio.' },
  { id: 'feerico', name: 'Feérico', sigil: '❦', dcMod: 5, effect: 'Um uso de Charm Person sem componentes verbais ou somáticos.' },
  { id: 'celestial', name: 'Celestial', sigil: '✧', dcMod: 5, effect: 'Um uso de Healing Word (1º nível) pela duração.' },
  { id: 'demoniaco', name: 'Demoníaco / Diabólico', sigil: '🜏', dcMod: 5, effect: 'Um uso de Hellish Rebuke (1º nível) pela duração.' },
  { id: 'draconico', name: 'Dracônico', sigil: '🐉', dcMod: 6, effect: 'Resistência ao dano elemental relativo ao dragão de origem.' },
  { id: 'arcano', name: 'Arcano', sigil: '⟁', dcMod: 7, effect: 'Uma vez pela duração, rola 2x na Wild Magic Table e escolhe o resultado.' },
];

// ───────────────────── Subclasses, Antecedentes e Talentos ─────────────────────
export const homebrew: HomebrewEntry[] = [
  // Subclasses
  {
    id: 'ira-draconica',
    name: 'Caminho da Ira Dracônica',
    subtitle: 'Subclasse de Bárbaro',
    kind: 'subclasse',
    parent: 'Bárbaro',
    sigil: '🐉',
    summary:
      'Tribos isoladas das Escamas de Valthrun ao Palladium aprenderam a canalizar a fúria dos dragões em marcas elementais e sopros destrutivos.',
    features: [
      { level: 3, name: 'Proficiências Extras', text: 'Fala Dracônico e recebe proficiência em Intimidação.' },
      {
        level: 3,
        name: 'Marca Cromática',
        text: 'Ao entrar em fúria, escolha Fogo, Frio, Elétrico, Veneno ou Ácido: ganha resistência, o dano extra da fúria muda para esse elemento e ataques corpo a corpo podem atingir um 2º alvo a 10 pés causando mod. FOR + dano de Fúria.',
      },
      {
        level: 3,
        name: 'Opressão Dracônica',
        text: 'Ação bônus em fúria: teste de Intimidação vs. Save de SAB (30 pés) para amedrontar até o próximo turno (vantagem se usou Ataque Descuidado ou acertou crítico).',
      },
      {
        level: 6,
        name: 'Rastro de Destruição',
        text: '1x por fúria, converte a Marca Cromática em cone de 15 pés: Save de DES (CD 8 + Prof + CON) ou 2d10 do elemento escolhido (metade no sucesso).',
      },
      {
        level: 10,
        name: 'Marca Gemática',
        text: 'Pode escolher Psíquico ou Força ao entrar em fúria; cone aumenta para 20 pés e 3d10.',
      },
      {
        level: 14,
        name: 'Ascensão Dracônica',
        text: 'Em fúria: imunidade ao elemento escolhido, deslocamento de voo igual ao seu deslocamento, cone de 25 pés e 5d10 de dano.',
      },
    ],
    spoiler: 0,
    related: ['tharion'],
  },
  {
    id: 'onomancia',
    name: 'Escola da Onomancia',
    subtitle: 'Subclasse de Mago',
    kind: 'subclasse',
    parent: 'Mago',
    sigil: '✒',
    summary:
      'Estudiosos da palavra primordial d\'O Escritor. Conhecer o Nome Verdadeiro de um ser permite amplificar magias com Palavras de Poder (Ressonâncias).',
    features: [
      {
        level: 2,
        name: 'Nome Verdadeiro & Vocabulário Fundamental',
        text: 'Sempre conhece o próprio Nome Verdadeiro (vantagem em saves de INT/SAB/CAR contra magias e em Intuição/Carisma contra quem você conhece o nome). Comando sempre preparado.',
      },
      {
        level: 2,
        name: 'Extrair Epíteto',
        text: 'Ação bônus (60 pés): Save de CAR contra sua CD de magia. Na falha, aprende o Nome Verdadeiro (ou a ausência dele) por 1 minuto.',
      },
      {
        level: 2,
        name: 'Pronúncia Ressonante',
        text: 'Usos = metade do nível de Mago (arredondado p/ cima). Ação bônus verbal para invocar Palavras de Poder: Devastar, Redirecionar, Precisão, Revitalizar, Aflição (nv.2); Contornar, Encontrar, Letargia (nv.6); Absorver, Anular, Estender (nv.10); Distorcer, Elevar (nv.14).',
      },
      { level: 6, name: 'Notas Arcanas & Recuperação', text: 'Anota Nomes Verdadeiros no grimório e recupera Ressonâncias com Recuperação Arcana.' },
      { level: 10, name: 'Nomear Destino', text: 'Aliado nomeado soma seu mod. INT a um ataque, save ou dano 1x/turno por 1 minuto.' },
      { level: 14, name: 'Palavra de Poder: Controle', text: 'Planar Binding como ritual, em nível máximo e sem custo material se souber o Nome Verdadeiro.' },
    ],
    spoiler: 0,
    related: ['escritor', 'salazar', 'johanna'],
  },
  {
    id: 'patrono-draconico',
    name: 'Patrono Dracônico',
    subtitle: 'Subclasse de Bruxo',
    kind: 'subclasse',
    parent: 'Bruxo',
    sigil: '♢',
    summary:
      'Pacto firmado com um Dragão Cromático, Metálico ou Gemático — seja como recurso, aliado ou parte integrante de seu tesouro.',
    features: [
      { level: 1, name: 'Poder Elemental & Sangue do Dragão', text: 'Converte dano de feitiços ao elemento do patrono. Ação bônus (Prof. vezes/descanso longo): resistência a dano físico não mágico, +CAR no dano elemental e +CAR na CA.' },
      { level: 6, name: 'Tesouro Dracônico', text: 'Invoca porta para um cofre extradimensional (20×20×15 pés) com itens mundanos +1 que contam como mágicos.' },
      { level: 10, name: 'Resistência Dracônica', text: '1x por descanso curto, transforma uma falha em salvaguarda em sucesso automático.' },
      { level: 14, name: 'Favor Dracônico', text: 'Nomeia 1 item mágico incomum (sem sintonização) no Tesouro e ganha aura/efeito adicional conforme o tipo de dragão.' },
    ],
    spoiler: 0,
  },

  // Antecedentes
  {
    id: 'arcanista-sanctum',
    name: 'Arcanista do Sanctum',
    subtitle: 'Antecedente · Aurum Sanctum',
    kind: 'antecedente',
    sigil: '📖',
    summary:
      'Graduado sob a tutela de Auriphos. Proficiências em Arcana e História, broche dourado (15 PO) e lista expandida de feitiços (Arcana, Divina, Dracônica ou Natural).',
    spoiler: 0,
    related: ['aurum-sanctum'],
  },
  {
    id: 'agente-escorpioes',
    name: 'Agente dos Escorpiões',
    subtitle: 'Antecedente · A Garra do Escorpião',
    kind: 'antecedente',
    sigil: '🦂',
    summary:
      'Integrante da maior guilda criminosa de Dunasul. Thieves\' Cant, identidade falsa, kit de ladrão/envenenador/falsificação e rede de contatos no submundo.',
    spoiler: 0,
    related: ['dunasul'],
  },
  {
    id: 'pupilo-purpura',
    name: 'Pupilo Púrpura',
    subtitle: 'Antecedente · Crysalith',
    kind: 'antecedente',
    sigil: '◇',
    summary:
      'Iniciado nas artes psiônicas do Dragão Ametista. Requisito para Telekinetic, Telepath, PsyWarrior e Soul Knife; conjura Charm Person 1x/descanso longo.',
    spoiler: 0,
    related: ['espelho-ametista'],
  },
  {
    id: 'testemunha-ruptura',
    name: 'Testemunha da Ruptura',
    subtitle: 'Antecedente · Pré-requisito: 360+ anos',
    kind: 'antecedente',
    sigil: '⏳',
    summary:
      'Sobrevivente do dia em que Galamar esquartejou Aetherion em Drakeswatch. Por medo ou admiração, camponeses oferecem abrigo e informações.',
    spoiler: 0,
    related: ['tharion', 'allain'],
  },
  {
    id: 'folha-dourada',
    name: 'Folha Dourada',
    subtitle: 'Antecedente · Enclave da Clareira dos Sussurros',
    kind: 'antecedente',
    sigil: '🍂',
    summary:
      'Membro do Enclave de Zarannis. Conhece Druídico, Druidismo, Speak with Animals (1x/dia) e Animal Messenger a partir do 3º nível.',
    spoiler: 0,
    related: ['clareira-sussurros'],
  },
  {
    id: 'infiltrado',
    name: 'Infiltrado',
    subtitle: 'Antecedente · Aliança ou Reino Dragão',
    kind: 'antecedente',
    sigil: '🎭',
    summary:
      'Espião com identidade falsa blindada e estilo de vida confortável financiado pela Segunda Aliança ou por um Rei Dragão.',
    spoiler: 0,
  },
  {
    id: 'pecador',
    name: 'Pecador',
    subtitle: 'Antecedente · Gangue dos Penitentes',
    kind: 'antecedente',
    sigil: '⛓',
    summary:
      'Acolhido por uma gangue que busca redenção pela ação. Intimidação, Religião, Thieves\' Tools e Feature "Dívida de Fé" (começa com 1d6 favores pendentes).',
    spoiler: 0,
    related: ['milo', 'mira', 'grunfo'],
  },

  // Talentos
  {
    id: 't-academico-draconico',
    name: 'Acadêmico Dracônico',
    subtitle: 'Talento · Pré-req: INT 13',
    kind: 'talento',
    parent: 'INT 13',
    sigil: '📜',
    summary: 'Proficiência em Arcana e História, vantagem sobre dragões e identifica tipo de dragão com Arcana CD 15.',
    spoiler: 0,
  },
  {
    id: 't-aliado-draconico',
    name: 'Aliado Dracônico',
    subtitle: 'Talento · Pré-req: Conjuração',
    kind: 'talento',
    parent: 'Conjuração',
    sigil: '🦎',
    summary: 'Aprende Find Familiar para conjurar um pseudodragão que age na própria iniciativa e pode atacar.',
    spoiler: 0,
  },
  {
    id: 't-onomancia-basica',
    name: 'Onomancia Básica',
    subtitle: 'Talento',
    kind: 'talento',
    sigil: '✒',
    summary: 'Proficiência em Intuição; ao aprender o nome de uma criatura ou lugar, realiza teste de Intuição para extrair informações.',
    spoiler: 0,
  },
  {
    id: 't-olhar-draconico',
    name: 'Olhar Dracônico',
    subtitle: 'Talento',
    kind: 'talento',
    sigil: '👁',
    summary: 'Visão no Escuro de 60 pés e Percepção às Cegas (Blindsight) de 10 pés.',
    spoiler: 0,
  },
  {
    id: 't-presenca-draconica',
    name: 'Presença Dracônica',
    subtitle: 'Talento · Pré-req: CAR 13',
    kind: 'talento',
    parent: 'CAR 13',
    sigil: '♛',
    summary: 'Especialização (dobro de proficiência) em Intimidação ou Persuasão e vantagem em testes sociais com dragões.',
    spoiler: 0,
  },
  {
    id: 't-sintonia-funebre',
    name: 'Sintonia Fúnebre',
    subtitle: 'Talento',
    kind: 'talento',
    sigil: '💀',
    summary: 'Enxerga no Plano Etéreo (60 pés), ouve espíritos e ganha PVs temporários iguais ao ND ao zerar um morto-vivo.',
    spoiler: 0,
  },

  // Sistemas & Regras do Cenário
  {
    id: 'sys-criacao-personagem',
    name: 'Criação de Personagens & Dragões de Odav',
    subtitle: 'Sistema · Guia do Jogador (Pág. 21)',
    kind: 'sistema',
    sigil: '📜',
    summary:
      'Diretrizes oficiais para criar personagens em Odav: compra de pontos, raças e feitiços permitidos/banidos, equipamentos iniciais e 5 cores extras de dragões cromáticos.',
    features: [
      {
        name: 'Atributos & Itens Iniciais',
        text: 'Atributos por Compra de Pontos. Campanhas principais (Nível 2): ouro inicial OU itens de classe e antecedente + 1 item mágico incomum.',
      },
      {
        name: 'Raças Permitidas & Proibidas',
        text: 'Permitidas: Humano, Elfo, Meio-Elfo, Anão, Gnomo, Halfling, Tiefling, Yuan-Ti (MoM), Aasimar (MoM), Dragonborn, Genasi, Orc, Hexblood, Kobold (MoM), Lizardfolk (MoM), Shifter. Proibidas: Humano (Variante) e Custom Lineage.',
      },
      {
        name: 'Restrições de Classe, Antecedente, Talentos e Magias',
        text: 'Classe proibida: Artífice. Backgrounds proibidos: Strixhaven, House Agent, Dragonlance, Ravnica, Astral Adventure, Witchlight, Tal\'Dorei e organizações de outros cenários. Feats proibidos: Strixhaven Initiate/Mascot e Dragonlance. Elemental Adept: imunidade ao elemento escolhido vira resistência. Feitiços banidos: Conjure Animals, Conjure Woodland Beings, Rope Trick e Mass Suggestion.',
      },
      {
        name: '5 Cores Extras de Dragões Cromáticos',
        text: 'Além das cores oficiais (e todos os Metálicos e Gemáticos), jogadores podem criar dragões adultos ou mais jovens das cores: Laranja (sopro explosivo · zonas úmidas e tropicais), Roxo (sopro de plasma · cavernas escuras), Amarelo (sopro de sal · zonas litorâneas), Marrom (deserto) e Cinza (montanhas).',
      },
    ],
    tags: ['Criação', 'Dragões', 'Regras'],
    spoiler: 0,
  },
  {
    id: 'sys-planicie-hostilidade',
    name: 'Planície da Hostilidade (Battle Royale)',
    subtitle: 'Sistema · One-Shots Nível 14 · Trapaça Dracônica',
    kind: 'sistema',
    sigil: '⚔',
    summary:
      'Regras das disputas de elite entre representantes dos Reis Dragões nas Planícies da Hostilidade, incluindo a reação exclusiva Trapaça Dracônica.',
    features: [
      {
        name: 'Formato & Representação',
        text: 'One-Shots de 1–2 sessões (Nível 14, 2–5 jogadores). Cada jogador representa um Rei Dragão diferente e recebe gratuitamente o talento Bênção do Dragão (Cromático, Metálico ou Gemático) correspondente ao reino escolhido.',
      },
      {
        name: 'Equipamento de Elite',
        text: 'Equipamento inicial + 5.000 + (1d10 × 150) Peças de Ouro + 1 Item Mágico Muito Raro.',
      },
      {
        name: 'Trapaça Dracônica (Reação Especial)',
        text: '1x por One-Shot: quando for alvo de um ataque, precisar fazer uma salvaguarda ou um teste de habilidade, use sua reação para fazer o ataque errar automaticamente ou obter sucesso automático. Só recupera o uso ao fim do conflito ou ao desferir o golpe final em um oponente.',
      },
      {
        name: 'Morte & Derrota Definitiva',
        text: 'Vencedores/sobreviventes podem retornar em futuros conflitos. Quem morrer não é ressuscitado — e mesmo em condições alternativas de vitória, quem perder não pode mais usar o personagem.',
      },
    ],
    tags: ['One-Shot', 'PvP', 'Reis Dragões'],
    spoiler: 0,
    related: ['planicies-hostilidade'],
  },
  {
    id: 'sys-alquimia-avancada',
    name: 'Alquimia Avançada (Johanna Taschel)',
    subtitle: 'Sistema · Extração & Reagentes Raros',
    kind: 'sistema',
    sigil: '⚗',
    summary:
      'Sistema exclusivo de extração e combinação de reagentes exóticos do subterrâneo e de criaturas aberrantes para criar poções, óleos de armas e reações antigravitacionais.',
    features: [
      {
        name: 'Reagentes Raros Catalogados',
        text: 'Pó de osso de Gigante (Alator), Massa encefálica de Devorador de Intelecto, Água de gravidade invertida (Riacho Invertido de Fossofundo), Água elemental, Carne de Mímico e Cogumelos bioluminescentes.',
      },
      {
        name: 'Aplicações em Campo',
        text: 'Combinações permitem destilar poções especiais, óleos elementais/aberrantes para armas e misturas antigravitacionais — usadas por Johanna em Fossofundo e no Lago Profano.',
      },
    ],
    tags: ['Alquimia', 'Ecos do Passado'],
    spoiler: 35,
    campaign: 'ecos',
    related: ['johanna', 'fossofundo'],
  },
  {
    id: 'sys-balanca-ordem-caos',
    name: 'Balança de Ordem e Caos (Luthienar)',
    subtitle: 'Sistema · Mecânica Espiritual de Hathor',
    kind: 'sistema',
    sigil: '⚖',
    summary:
      'Mecânica espiritual atrelada à lâmina mutável Luthienar, refletindo o conflito interno entre o sangue celestial e o caos que escurece a base da espada.',
    features: [
      {
        name: 'Polo da Ordem',
        text: 'Quando a Balança pende para a Ordem, canaliza o legado celestial de Hathor, manifestando magias radiantes como Guiding Bolt.',
      },
      {
        name: 'Polo do Caos',
        text: 'Quando o Caos prevalece (e a base de Luthienar escurece), libera o poder sombrio do pacto com magias como Bane, Hex e Armor of Agathys.',
      },
    ],
    tags: ['Luthienar', 'Aquilisar'],
    spoiler: 0,
    campaign: 'aquilisar',
    related: ['hathor', 'luthienar'],
  },
  {
    id: 'sys-subplots-bg',
    name: 'Subplots de Background (Aquilisar & Ecos)',
    subtitle: 'Sistema · Ganchos Pré-Costurados (Págs. 29–30)',
    kind: 'sistema',
    sigil: '🧵',
    summary:
      'Fios narrativos oficiais do Guia do Jogador para amarrar o passado dos personagens diretamente aos mistérios de Dobrarrio e Fossofundo (sem repetir entre jogadores).',
    features: [
      {
        name: 'O Segredo de Aquilisar — Ganchos 1 a 4',
        text: '(1) Pai/mãe sumiu após seu nascimento com destino a Dobrarrio. (2) Alguém querido no Enclave da Folha Dourada pediu encontro antes do festival da colheita. (3) Família morta pela Irmandade do Fogo Negro, vista perto de Dobrarrio. (4) Enviado do Norte/Leste para investigar a fertilidade das águas do Rio Stonehelm.',
      },
      {
        name: 'O Segredo de Aquilisar — Ganchos 5 a 8',
        text: '(5) Diplomata nobre a serviço de um Rei Dragão levando carta ao festival. (6) Agente da Segunda Aliança caçando alvos perto da Cordilheira Esquecida. (7) Pesadelos recorrentes — um antigo estudante de Crysalith em Dobrarrio pode ajudar. (8) Entregar no templo de Dobrarrio uma escultura em honra ao Peregrino, último desejo do seu pai.',
      },
      {
        name: 'Ecos do Passado — Ganchos 1 a 6',
        text: '(1) Parente desaparecido nos níveis inferiores de Fossofundo. (2) Favor cobrado pelo Enclave da Folha Dourada para investigar o subsolo. (3) Uma voz chama seu nome em sonhos e vigílias desde as profundezas. (4) Joia familiar esculpida com pedras amaldiçoadas do Fosso. (5) Sem memórias anteriores à saída das cavernas inferiores há alguns anos. (6) Servir nas patrulhas de Baerylis para quitar o juramento vitalício seu ou de um familiar.',
      },
    ],
    tags: ['Background', 'Campanhas'],
    spoiler: 0,
    related: ['dobrarrio', 'fossofundo'],
  },
];

export const HOMEBREW_KINDS: Record<HomebrewEntry['kind'], string> = {
  subclasse: 'Subclasses',
  antecedente: 'Antecedentes',
  talento: 'Talentos',
  sistema: 'Sistemas',
};
