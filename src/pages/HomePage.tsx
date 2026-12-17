import { Link } from 'react-router-dom';
import { regions } from '../data/regions';
import { pantheon } from '../data/pantheon';
import { characters } from '../data/characters';
import { eras } from '../data/timeline';
import { sessions, moments } from '../data/sessions';
import { homebrew } from '../data/homebrew';
import { documents } from '../data/documents';
import { presetFor, useSpoiler } from '../lib/spoiler';

const CARDS = [
  {
    to: '/regioes',
    sigil: '♢',
    title: 'Atlas & Regiões',
    count: `${regions.length} lugares`,
    desc: 'Reinos Dracônicos (♢), Cidades Livres (◉), locais de poder, Obras Inacabadas e mapa esquemático.',
    accent: 'text-gold',
  },
  {
    to: '/panteao',
    sigil: '✒',
    title: 'Panteão & Planos',
    count: `${pantheon.length} verbetes`,
    desc: 'O Escritor, Aetherion, Santos, Desviantes, arquitetura planar e Linhagens Duais.',
    accent: 'text-arcane',
  },
  {
    to: '/personagens',
    sigil: '⚔',
    title: 'Personagens',
    count: `${characters.length} fichas`,
    desc: 'PJs de Aquilisar, PJs de Ecos do Passado, Gangue dos Penitentes e NPCs com fichas detalhadas.',
    accent: 'text-gold',
  },
  {
    to: '/timeline',
    sigil: '⏳',
    title: 'Linha do Tempo',
    count: `${eras.length} Eras · 363 d.R.`,
    desc: 'Da Cisão ao presente sincronizado, comparando Aquilisar (0–100%) e Ecos do Passado (0–85%).',
    accent: 'text-gold',
  },
  {
    to: '/sessoes',
    sigil: '📜',
    title: 'Sessões & Momentos',
    count: `${sessions.length} diários · ${moments.length} pérolas`,
    desc: 'Relatórios das duas mesas e os momentos mais épicos, trágicos e cômicos das campanhas.',
    accent: 'text-blood',
  },
  {
    to: '/homebrew',
    sigil: '📖',
    title: 'Homebrew & Regras',
    count: `${homebrew.length} opções`,
    desc: 'Subclasses (Ira Dracônica, Onomancia, Patrono Dracônico), Antecedentes e Talentos.',
    accent: 'text-arcane',
  },
  {
    to: '/documentos',
    sigil: '🕯',
    title: 'Documentos & Relíquias',
    count: `${documents.length} tomos`,
    desc: 'Diário de Dimitri Ackermann, Caderno de Milo, Diário de Matthias, crônicas e artefatos.',
    accent: 'text-gold',
  },
  {
    to: '/cookbook',
    sigil: '🍲',
    title: "Garon's Cookbook",
    count: 'Calculadora de CD',
    desc: 'Monte pratos com Base, Tempero e Complementos, calcule CDs e role o preparo na mesa.',
    accent: 'text-gold',
  },
  {
    to: '/calendario',
    sigil: '☾',
    title: 'Calendário de Odav',
    count: '365 dias · 5 meses',
    desc: 'Explore Viret, Flammas, Chrysas, Aurus e Kryos, dias santos, Vitius e tributos dracônicos.',
    accent: 'text-arcane',
  },
];

export function HomePage() {
  const { level } = useSpoiler();
  const preset = presetFor(level);

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-gold/30 bg-night/90 p-8 sm:p-12 shadow-glow">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-arcane/15 blur-3xl"
          aria-hidden
        />
        <div className="relative max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            Enciclopédia &amp; Compêndio · Ano 363 d.R.
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-black tracking-wide text-parchment">
            HUB DE ODAV
          </h1>
          <p className="mt-2 font-display text-base sm:text-lg text-gold/90">
            Os Sobreviventes da Ruptura
          </p>
          <p className="mt-4 font-serif text-sm sm:text-base leading-relaxed text-parchment/80">
            &ldquo;Ninguém se lembra do milênio de paz entre duas guerras. Infelizmente, nossa
            geração não será esquecida tão cedo.&rdquo;
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/regioes" className="odav-btn">
              ♢ Explorar Atlas
            </Link>
            <Link
              to="/timeline"
              className="inline-flex items-center gap-2 rounded-lg border border-arcane/55 bg-arcane/15 px-4 py-2 text-sm font-medium text-parchment transition hover:bg-arcane/25"
            >
              ⏳ Timeline Sincronizada
            </Link>
            <Link
              to="/cookbook"
              className="inline-flex items-center gap-2 rounded-lg border border-gold/25 bg-abyss/70 px-4 py-2 text-sm font-medium text-parchment/85 transition hover:border-gold/60 hover:text-gold"
            >
              🍲 Garon&rsquo;s Cookbook
            </Link>
          </div>

          <div className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-xl border border-gold/20 bg-abyss/70 px-3.5 py-2 text-xs text-parchment/75">
            <span className="text-gold">🛡 Filtro Anti-Spoiler ativo:</span>
            <strong className="text-parchment">
              {level}% — {preset.label}
            </strong>
            <span className="text-parchment/50">({preset.hint})</span>
          </div>
        </div>
      </section>

      {/* Grid de módulos */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-gold">Arquivos do Continente</h2>
          <span className="text-xs text-parchment/50">
            Use <kbd className="rounded border border-gold/20 bg-night px-1.5 py-0.5">Ctrl K</kbd> para busca global
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card) => (
            <Link key={card.to} to={card.to} className="odav-card-hover group flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 bg-abyss text-2xl transition group-hover:border-gold/60 ${card.accent}`}
                >
                  {card.sigil}
                </span>
                <span className="odav-pill text-[11px]">{card.count}</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-parchment group-hover:text-gold transition">
                {card.title}
              </h3>
              <p className="mt-1.5 flex-1 font-serif text-xs sm:text-sm leading-relaxed text-parchment/70">
                {card.desc}
              </p>
              <span className="mt-4 text-xs font-medium text-gold/80 group-hover:text-gold">
                Abrir arquivo →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
