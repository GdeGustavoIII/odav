// Tipos compartilhados por todos os arquivos de dados de Odav.

/**
 * Nível de spoiler = ponto da Linha do Tempo Sincronizada (0–100%).
 * 0   → informação pública / Guia do Jogador
 * 100 → Season Finale Ato II de "O Segredo de Aquilisar"
 * "Ecos do Passado" vai, no máximo, até 85%.
 */
export type SpoilerLevel = number;

export type CampaignId = 'aquilisar' | 'ecos' | 'mundo';

export interface Entry {
  id: string;
  name: string;
  /** Epíteto / linha curta abaixo do nome */
  subtitle?: string;
  /** Resumo curto (cartões e busca) */
  summary: string;
  /** Parágrafos completos (página de detalhe) */
  body?: string[];
  tags?: string[];
  spoiler: SpoilerLevel;
  campaign?: CampaignId;
  /** Ids de outros verbetes relacionados (qualquer categoria) */
  related?: string[];
  /** Ícone/sigilo (emoji ou glifo) */
  sigil?: string;
}

// ───────────────────────── Regiões ─────────────────────────
export type RegionKind = 'local' | 'reino' | 'cidade-livre' | 'obra-inacabada';

export interface Region extends Entry {
  kind: RegionKind;
  /** Rei Dragão ou governante */
  ruler?: string;
  /** Posição aproximada no mapa (0–100) */
  coords?: { x: number; y: number };
  population?: string;
  landmarks?: string[];
}

// ───────────────────────── Panteão ─────────────────────────
export type PantheonKind = 'primordial' | 'dragao' | 'santo' | 'desviante' | 'plano' | 'linhagem';

export interface Deity extends Entry {
  kind: PantheonKind;
  symbol?: string;
  domains?: string[];
  holyDay?: string;
}

// ─────────────────────── Personagens ───────────────────────
export type CharacterGroup = 'pj-aquilisar' | 'pj-ecos' | 'gangue' | 'npc';

export interface AbilityScores {
  FOR: number;
  DES: number;
  CON: number;
  INT: number;
  SAB: number;
  CAR: number;
}

export interface CharacterSheet {
  race: string;
  classes: string;
  level?: number;
  alignment?: string;
  background?: string;
  hp?: number;
  ac?: number;
  speed?: string;
  abilities?: AbilityScores;
  proficiencies?: string[];
  features?: { name: string; text: string }[];
  equipment?: string[];
}

export interface Character extends Entry {
  group: CharacterGroup;
  player?: string;
  aliases?: string[];
  status?: 'vivo' | 'morto' | 'desaparecido' | 'desconhecido' | 'ascendido';
  sheet?: CharacterSheet;
  quotes?: string[];
  relationships?: { name: string; note: string }[];
}

// ──────────────────────── Timeline ─────────────────────────
export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  text: string;
  spoiler: SpoilerLevel;
  campaign?: CampaignId;
  related?: string[];
}

export interface Era {
  id: string;
  numeral: string;
  name: string;
  span: string;
  intro: string;
  events: TimelineEvent[];
}

export interface SyncRow {
  range: string;
  /** Ponto final da faixa (usado pelo filtro anti-spoiler) */
  spoiler: SpoilerLevel;
  aquilisar: { title: string; text: string };
  ecos?: { title: string; text: string };
}

// ──────────────────────── Sessões ──────────────────────────
export interface Session extends Entry {
  number: number;
  campaign: CampaignId;
  /** Arco narrativo da campanha para filtragem */
  arc?: string;
  /** Rótulo customizado (ex.: "Sessão Solo", "Season Finale — Ato I") */
  episodeLabel?: string;
  locations?: string[];
  /** Falas marcantes destacadas no leitor */
  quotes?: string[];
}

export type MomentCategory = 'climax' | 'combate' | 'lore' | 'comico';

export interface Moment {
  id: string;
  title: string;
  text: string;
  category: MomentCategory;
  campaign: CampaignId;
  spoiler: SpoilerLevel;
  session?: string;
}

// ──────────────────────── Homebrew ─────────────────────────
export type HomebrewKind = 'subclasse' | 'antecedente' | 'talento' | 'sistema';

export interface HomebrewEntry extends Entry {
  kind: HomebrewKind;
  /** Ex.: "Bárbaro", "Bruxo" para subclasses; pré-requisito p/ talentos */
  parent?: string;
  features?: { level?: number; name: string; text: string }[];
}

export interface CookOption {
  id: string;
  name: string;
  effect: string;
  /** Penalidade quando a CD falha (se houver) */
  penalty?: string;
  /** Modificador aplicado à CD da receita */
  dcMod: number;
  sigil?: string;
}

// ─────────────────────── Documentos ────────────────────────
export type DocumentKind = 'diario' | 'caderno' | 'reliquia' | 'carta';

export interface DocEntryPage {
  heading: string;
  text: string[];
  spoiler?: SpoilerLevel;
}

export interface LoreDocument extends Entry {
  kind: DocumentKind;
  author?: string;
  pages?: DocEntryPage[];
  /** Para relíquias */
  properties?: string[];
}
