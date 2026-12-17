import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PANTHEON_KINDS, pantheon } from '../data/pantheon';
import type { Deity, PantheonKind } from '../data/types';
import { SpoilerGuard } from '../components/SpoilerGuard';
import { CampaignBadge, ModalShell, RelatedLinks, SectionHeader, SpoilerTag } from '../components/Ui';
import { useSpoiler } from '../lib/spoiler';

export function PantheonPage() {
  const [params, setParams] = useSearchParams();
  const [kind, setKind] = useState<PantheonKind | 'all'>('all');
  const { allowed, mode } = useSpoiler();

  const selected = pantheon.find((d) => d.id === params.get('id')) ?? null;

  const filtered = useMemo(
    () =>
      pantheon.filter((d) => {
        if (kind !== 'all' && d.kind !== kind) return false;
        if (mode === 'hide' && !allowed(d.spoiler)) return false;
        return true;
      }),
    [kind, mode, allowed],
  );

  return (
    <div>
      <SectionHeader
        eyebrow="Cosmologia & Teologia"
        title="Panteão, Planos e Linhagens"
        subtitle="O Escritor, os Quatro Deuses Dragões, os Santos, os Desviantes, a Arquitetura Planar e os pares Celestial/Infernal de Aetherion."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setKind('all')}
          className={`odav-tab ${kind === 'all' ? 'odav-tab-active' : 'odav-tab-idle'}`}
        >
          Todos ({pantheon.length})
        </button>
        {(Object.keys(PANTHEON_KINDS) as PantheonKind[]).map((k) => {
          const count = pantheon.filter((d) => d.kind === k).length;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={`odav-tab ${kind === k ? 'odav-tab-active' : 'odav-tab-idle'}`}
            >
              {PANTHEON_KINDS[k].label} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d: Deity) => {
          const borderAccent =
            d.kind === 'desviante'
              ? 'hover:border-blood/70'
              : d.kind === 'plano' || d.kind === 'linhagem'
                ? 'hover:border-arcane/80'
                : 'hover:border-gold/60';
          return (
            <SpoilerGuard key={d.id} level={d.spoiler} label={d.name}>
              <button
                type="button"
                onClick={() => setParams({ id: d.id })}
                className={`odav-card flex h-full w-full flex-col p-5 text-left ${borderAccent}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-abyss text-lg">
                      {d.sigil ?? '✦'}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-parchment">{d.name}</h3>
                      {d.subtitle && <p className="text-[11px] text-gold/80">{d.subtitle}</p>}
                    </div>
                  </div>
                  <SpoilerTag spoiler={d.spoiler} />
                </div>

                <p className="mt-3 flex-1 font-serif text-xs sm:text-sm leading-relaxed text-parchment/75">
                  {d.summary}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="odav-pill text-[10px]">{PANTHEON_KINDS[d.kind].label}</span>
                  {d.holyDay && (
                    <span className="rounded-full border border-arcane/40 bg-arcane/15 px-2 py-0.5 text-[10px] text-parchment/85">
                      {d.holyDay}
                    </span>
                  )}
                </div>
              </button>
            </SpoilerGuard>
          );
        })}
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
              <div className="flex flex-wrap gap-2">
                <span className="odav-pill">{PANTHEON_KINDS[selected.kind].label}</span>
                {selected.symbol && <span className="odav-pill">Símbolo: {selected.symbol}</span>}
                {selected.holyDay && <span className="odav-pill">Dia: {selected.holyDay}</span>}
                <CampaignBadge campaign={selected.campaign} />
              </div>

              {selected.domains && selected.domains.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {selected.domains.map((dom) => (
                    <span
                      key={dom}
                      className="rounded-md border border-arcane/45 bg-arcane/15 px-2 py-0.5 text-xs text-parchment/85"
                    >
                      {dom}
                    </span>
                  ))}
                </div>
              )}

              <p className="font-serif text-sm sm:text-base leading-relaxed text-parchment/90">
                {selected.summary}
              </p>
              {selected.body?.map((p, i) => (
                <p key={i} className="font-serif text-sm leading-relaxed text-parchment/80">
                  {p}
                </p>
              ))}
              <RelatedLinks ids={selected.related} />
            </div>
          </SpoilerGuard>
        )}
      </ModalShell>
    </div>
  );
}
