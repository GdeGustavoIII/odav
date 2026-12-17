import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { HOMEBREW_KINDS, homebrew } from '../data/homebrew';
import type { HomebrewKind } from '../data/types';
import { ModalShell, RelatedLinks, SectionHeader, SpoilerTag } from '../components/Ui';
import { SpoilerGuard } from '../components/SpoilerGuard';
import { useSpoiler } from '../lib/spoiler';

export function HomebrewPage() {
  const [params, setParams] = useSearchParams();
  const [kind, setKind] = useState<HomebrewKind | 'all'>('all');
  const { allowed, mode } = useSpoiler();

  const selected = homebrew.find((h) => h.id === params.get('id')) ?? null;
  const filtered = homebrew.filter((h) => {
    if (kind !== 'all' && h.kind !== kind) return false;
    if (mode === 'hide' && !allowed(h.spoiler)) return false;
    return true;
  });

  return (
    <div>
      <SectionHeader
        eyebrow="Guia do Jogador & Regras Exclusivas"
        title="Homebrew de Odav"
        subtitle="Subclasses, antecedentes, talentos e sistemas exclusivos criados para Os Sobreviventes da Ruptura."
        right={
          <div className="flex flex-wrap gap-2">
            <Link to="/cookbook" className="odav-btn text-xs">
              🍲 Garon&rsquo;s Cookbook
            </Link>
            <Link to="/calendario" className="odav-btn text-xs">
              ☾ Calendário (365 dias)
            </Link>
          </div>
        }
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setKind('all')}
          className={`odav-tab ${kind === 'all' ? 'odav-tab-active' : 'odav-tab-idle'}`}
        >
          Todos ({homebrew.length})
        </button>
        {(['subclasse', 'antecedente', 'talento', 'sistema'] as HomebrewKind[]).map((k) => {
          const count = homebrew.filter((h) => h.kind === k).length;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={`odav-tab ${kind === k ? 'odav-tab-active' : 'odav-tab-idle'}`}
            >
              {HOMEBREW_KINDS[k]} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((h) => (
          <SpoilerGuard key={h.id} level={h.spoiler} label={h.name}>
            <button
              type="button"
              onClick={() => setParams({ id: h.id })}
              className="odav-card-hover flex h-full w-full flex-col p-5 text-left"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-arcane/45 bg-arcane/15 text-lg">
                    {h.sigil ?? '✦'}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-parchment">{h.name}</h3>
                    {h.subtitle && <p className="text-[11px] text-gold/80">{h.subtitle}</p>}
                  </div>
                </div>
                <SpoilerTag spoiler={h.spoiler} />
              </div>
              <p className="mt-3 flex-1 font-serif text-xs sm:text-sm leading-relaxed text-parchment/75">
                {h.summary}
              </p>
              <div className="mt-3 flex items-center justify-between text-[11px] text-parchment/55">
                <span className="odav-pill text-[10px]">{HOMEBREW_KINDS[h.kind]}</span>
                {h.features && (
                  <span>
                    {h.features.length} {h.kind === 'sistema' ? 'tópicos' : 'habilidades'} →
                  </span>
                )}
              </div>
            </button>
          </SpoilerGuard>
        ))}
      </div>

      <ModalShell
        open={Boolean(selected)}
        onClose={() => setParams({})}
        title={selected?.name ?? ''}
        subtitle={selected?.subtitle}
        sigil={selected?.sigil}
      >
        {selected && (
          <SpoilerGuard level={selected.spoiler} label={selected.name}>
            <div className="space-y-4">
              <p className="font-serif text-sm sm:text-base leading-relaxed text-parchment/90">
                {selected.summary}
              </p>
              {selected.features && selected.features.length > 0 && (
                <div className="space-y-3">
                  {selected.features.map((f) => (
                    <div key={f.name} className="rounded-xl border border-gold/20 bg-abyss/70 p-4">
                      <div className="flex items-center gap-2">
                        {f.level && (
                          <span className="rounded bg-arcane/30 px-2 py-0.5 text-[10px] font-bold uppercase text-parchment">
                            Nível {f.level}
                          </span>
                        )}
                        <h4 className="font-display text-sm font-bold text-gold">{f.name}</h4>
                      </div>
                      <p className="mt-1.5 font-serif text-xs sm:text-sm leading-relaxed text-parchment/80">
                        {f.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <RelatedLinks ids={selected.related} />
            </div>
          </SpoilerGuard>
        )}
      </ModalShell>
    </div>
  );
}
