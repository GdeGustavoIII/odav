import { useState } from 'react';
import { eras, sync363 } from '../data/timeline';
import { SpoilerGuard } from '../components/SpoilerGuard';
import { CampaignBadge, RelatedLinks, SectionHeader, SpoilerTag } from '../components/Ui';

export function TimelinePage() {
  const [view, setView] = useState<'eras' | 'sync'>('eras');

  return (
    <div>
      <SectionHeader
        eyebrow="Cronologia Oficial"
        title="Linha do Tempo de Odav"
        subtitle="Das Eras I a IV até a sincronização dupla de 363 d.R. entre O Segredo de Aquilisar (0–100%) e Ecos do Passado (0–85%)."
        right={
          <div className="inline-flex rounded-xl border border-gold/25 bg-night p-1">
            <button
              type="button"
              onClick={() => setView('eras')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                view === 'eras' ? 'bg-gold/20 text-gold' : 'text-parchment/70'
              }`}
            >
              Eras I–IV
            </button>
            <button
              type="button"
              onClick={() => setView('sync')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                view === 'sync' ? 'bg-arcane/30 text-parchment' : 'text-parchment/70'
              }`}
            >
              Sincronização 363 d.R.
            </button>
          </div>
        }
      />

      {view === 'eras' ? (
        <div className="space-y-10">
          {eras.map((era) => (
            <section key={era.id} className="odav-card p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                    {era.numeral}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-parchment">
                    {era.name}
                  </h2>
                </div>
                <span className="odav-pill">{era.span}</span>
              </div>
              <p className="mt-2 font-serif text-sm text-parchment/75">{era.intro}</p>

              <div className="mt-6 space-y-4 border-l border-gold/30 pl-5">
                {era.events.map((ev) => (
                  <SpoilerGuard key={ev.id} level={ev.spoiler} label={ev.title}>
                    <article
                      id={ev.id}
                      className="relative rounded-xl border border-gold/15 bg-abyss/60 p-4"
                    >
                      <span
                        className="absolute -left-[25px] top-5 h-2.5 w-2.5 rounded-full border border-gold bg-abyss"
                        aria-hidden
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-gold">{ev.date}</span>
                        <CampaignBadge campaign={ev.campaign} />
                        <SpoilerTag spoiler={ev.spoiler} />
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold text-parchment">
                        {ev.title}
                      </h3>
                      <p className="mt-1.5 font-serif text-xs sm:text-sm leading-relaxed text-parchment/80">
                        {ev.text}
                      </p>
                      <RelatedLinks ids={ev.related} />
                    </article>
                  </SpoilerGuard>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-arcane/45 bg-arcane/10 p-4 text-xs sm:text-sm text-parchment/85">
            <strong className="text-gold">Nota de Sincronização:</strong> O ponto mais avançado no
            futuro (100%) é a <em>Season Finale — Ato II</em> de <strong>O Segredo de Aquilisar</strong>.
            A linha paralela de <strong>Ecos do Passado</strong> alcança exatamente{' '}
            <strong>85%</strong> (Episódio 28 / Sessão 29: A Chegada ao Lago Profano).
          </div>

          <div className="space-y-4">
            {sync363.map((row) => (
              <SpoilerGuard
                key={row.range}
                level={row.spoiler}
                label={`Faixa ${row.range} — 363 d.R.`}
              >
                <div className="odav-card overflow-hidden">
                  <div className="flex items-center justify-between border-b border-gold/15 bg-abyss/70 px-4 py-2">
                    <span className="font-display text-xs font-bold tracking-widest text-gold">
                      PROGRESSO {row.range}
                    </span>
                    <SpoilerTag spoiler={row.spoiler} />
                  </div>
                  <div className="grid divide-y divide-gold/15 md:grid-cols-2 md:divide-x md:divide-y-0">
                    <div className="p-4 sm:p-5">
                      <div className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-gold">
                        Campanha 1 · O Segredo de Aquilisar
                      </div>
                      <h3 className="font-display text-sm sm:text-base font-bold text-parchment">
                        {row.aquilisar.title}
                      </h3>
                      <p className="mt-1.5 font-serif text-xs sm:text-sm leading-relaxed text-parchment/80">
                        {row.aquilisar.text}
                      </p>
                    </div>
                    <div className="p-4 sm:p-5 bg-arcane/[0.04]">
                      <div className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-arcane">
                        Campanha 2 · Ecos do Passado
                      </div>
                      {row.ecos ? (
                        <>
                          <h3 className="font-display text-sm sm:text-base font-bold text-parchment">
                            {row.ecos.title}
                          </h3>
                          <p className="mt-1.5 font-serif text-xs sm:text-sm leading-relaxed text-parchment/80">
                            {row.ecos.text}
                          </p>
                        </>
                      ) : (
                        <p className="mt-2 font-serif text-xs italic text-parchment/50">
                          Eventos de Ecos do Passado além da Sessão 29 ainda não ocorreram na
                          cronologia gravada.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </SpoilerGuard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
