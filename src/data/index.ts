import { regions } from './regions';
import { pantheon } from './pantheon';
import { characters } from './characters';
import { eras } from './timeline';
import { sessions, moments } from './sessions';
import { homebrew } from './homebrew';
import { documents } from './documents';
import type { SpoilerLevel } from './types';

export type SearchSection =
  | 'regiao'
  | 'panteao'
  | 'personagem'
  | 'timeline'
  | 'sessao'
  | 'homebrew'
  | 'documento';

export interface SearchHit {
  id: string;
  section: SearchSection;
  sectionLabel: string;
  name: string;
  subtitle?: string;
  summary: string;
  route: string;
  spoiler: SpoilerLevel;
  sigil?: string;
  haystack: string;
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export const ALL_ENTRIES: SearchHit[] = [
  ...regions.map((r) => ({
    id: r.id,
    section: 'regiao' as const,
    sectionLabel: 'Atlas & Regiões',
    name: r.name,
    subtitle: r.subtitle,
    summary: r.summary,
    route: `/regioes?id=${r.id}`,
    spoiler: r.spoiler,
    sigil: r.sigil,
    haystack: norm([r.name, r.subtitle, r.ruler, r.summary, ...(r.body ?? []), ...(r.landmarks ?? []), ...(r.tags ?? [])].filter(Boolean).join(' ')),
  })),
  ...pantheon.map((d) => ({
    id: d.id,
    section: 'panteao' as const,
    sectionLabel: 'Panteão & Planos',
    name: d.name,
    subtitle: d.subtitle,
    summary: d.summary,
    route: `/panteao?id=${d.id}`,
    spoiler: d.spoiler,
    sigil: d.sigil,
    haystack: norm([d.name, d.subtitle, d.symbol, d.summary, ...(d.domains ?? []), ...(d.body ?? []), ...(d.tags ?? [])].filter(Boolean).join(' ')),
  })),
  ...characters.map((c) => ({
    id: c.id,
    section: 'personagem' as const,
    sectionLabel: 'Personagens',
    name: c.name,
    subtitle: c.subtitle,
    summary: c.summary,
    route: `/personagens?id=${c.id}`,
    spoiler: c.spoiler,
    sigil: c.sigil,
    haystack: norm([c.name, c.subtitle, ...(c.aliases ?? []), c.summary, c.sheet?.race, c.sheet?.classes, ...(c.body ?? []), ...(c.tags ?? [])].filter(Boolean).join(' ')),
  })),
  ...eras.flatMap((e) =>
    e.events.map((ev) => ({
      id: ev.id,
      section: 'timeline' as const,
      sectionLabel: `Linha do Tempo · ${e.numeral}`,
      name: ev.title,
      subtitle: ev.date,
      summary: ev.text,
      route: `/timeline#${ev.id}`,
      spoiler: ev.spoiler,
      sigil: '⏳',
      haystack: norm([ev.title, ev.date, ev.text, e.name].join(' ')),
    })),
  ),
  ...sessions.map((s) => ({
    id: s.id,
    section: 'sessao' as const,
    sectionLabel: 'Sessões',
    name: s.name,
    subtitle: s.subtitle,
    summary: s.summary,
    route: `/sessoes?id=${s.id}`,
    spoiler: s.spoiler,
    sigil: '📜',
    haystack: norm([s.name, s.subtitle, s.arc, s.summary, ...(s.body ?? []), ...(s.quotes ?? []), ...(s.locations ?? [])].filter(Boolean).join(' ')),
  })),
  ...moments.map((m) => ({
    id: m.id,
    section: 'sessao' as const,
    sectionLabel: 'Melhores Momentos',
    name: m.title,
    subtitle: m.session,
    summary: m.text,
    route: `/sessoes?tab=momentos&id=${m.id}`,
    spoiler: m.spoiler,
    sigil: '✨',
    haystack: norm([m.title, m.text, m.session].filter(Boolean).join(' ')),
  })),
  ...homebrew.map((h) => ({
    id: h.id,
    section: 'homebrew' as const,
    sectionLabel: 'Homebrew',
    name: h.name,
    subtitle: h.subtitle,
    summary: h.summary,
    route: `/homebrew?id=${h.id}`,
    spoiler: h.spoiler,
    sigil: h.sigil,
    haystack: norm([h.name, h.subtitle, h.parent, h.summary, ...(h.features ?? []).map((f) => `${f.name} ${f.text}`)].filter(Boolean).join(' ')),
  })),
  ...documents.map((doc) => ({
    id: doc.id,
    section: 'documento' as const,
    sectionLabel: 'Documentos & Relíquias',
    name: doc.name,
    subtitle: doc.subtitle,
    summary: doc.summary,
    route: `/documentos?id=${doc.id}`,
    spoiler: doc.spoiler,
    sigil: doc.sigil,
    haystack: norm([doc.name, doc.subtitle, doc.author, doc.summary, ...(doc.pages ?? []).flatMap((p) => [p.heading, ...p.text]), ...(doc.properties ?? [])].filter(Boolean).join(' ')),
  })),
];

export const ENTRY_BY_ID = new Map(ALL_ENTRIES.map((e) => [e.id, e]));

export function searchAll(query: string, maxSpoiler: SpoilerLevel, includeSpoilers = false): SearchHit[] {
  const q = norm(query.trim());
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  return ALL_ENTRIES.filter((item) => {
    if (!includeSpoilers && item.spoiler > maxSpoiler) return false;
    return tokens.every((t) => item.haystack.includes(t));
  }).slice(0, 30);
}
