import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { REGION_KINDS, regions } from '../data/regions';
import type { Region, RegionKind } from '../data/types';
import { SpoilerGuard } from '../components/SpoilerGuard';
import { CampaignBadge, ModalShell, RelatedLinks, SectionHeader, SpoilerTag } from '../components/Ui';
import { useSpoiler } from '../lib/spoiler';

export function RegionsPage() {
  const [params, setParams] = useSearchParams();
  const [kind, setKind] = useState<RegionKind | 'all'>('all');
  const [showMap, setShowMap] = useState(true);
  const { allowed, mode } = useSpoiler();

  const selectedId = params.get('id');
  const selected = regions.find((r) => r.id === selectedId) ?? null;

  const filtered = useMemo(() => {
    return regions.filter((r) => {
      if (kind !== 'all' && r.kind !== kind) return false;
      if (mode === 'hide' && !allowed(r.spoiler)) return false;
      return true;
    });
  }, [kind, mode, allowed]);

  const openRegion = (r: Region) => setParams({ id: r.id });
  const closeRegion = () => setParams({});

  return (
    <div>
      <SectionHeader
        eyebrow="Geografia & Domínios Dracônicos"
        title="Atlas de Odav"
        subtitle="Locais marcados com ♢ são domínios reclamados por dragões; locais com ◉ são cidades livres ou tributárias."
        right={
          <button
            type="button"
            onClick={() => setShowMap((v) => !v)}
            className="odav-btn text-xs"
          >
            {showMap ? 'Ocultar Mapa Esquemático' : 'Mostrar Mapa Esquemático'}
          </button>
        }
      />

      {/* Filtros */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setKind('all')}
          className={`odav-tab ${kind === 'all' ? 'odav-tab-active' : 'odav-tab-idle'}`}
        >
          Todos ({regions.length})
        </button>
        {(Object.keys(REGION_KINDS) as RegionKind[]).map((k) => {
          const info = REGION_KINDS[k];
          const count = regions.filter((r) => r.kind === k).length;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={`odav-tab ${kind === k ? 'odav-tab-active' : 'odav-tab-idle'}`}
            >
              {info.glyph} {info.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Mapa Esquemático Interativo */}
      {showMap && (
        <div className="odav-card mb-8 overflow-hidden p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-parchment/65">
            <span className="font-display text-sm font-semibold text-gold">
              Carta Cartográfica Esquemática de Odav
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1"><span className="text-blood">♢</span> Reino Dracônico</span>
              <span className="inline-flex items-center gap-1"><span className="text-gold">◉</span> Cidade Livre</span>
              <span className="inline-flex items-center gap-1"><span className="text-arcane">✧</span> Local</span>
              <span className="inline-flex items-center gap-1"><span className="text-parchment">⚒</span> Obra Inacabada</span>
            </div>
          </div>

          <div
            className="relative h-80 sm:h-[420px] w-full overflow-hidden rounded-xl border border-gold/25 bg-abyss"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 48%, rgba(197,160,89,0.09), transparent 62%), linear-gradient(rgba(197,160,89,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(197,160,89,0.05) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 40px 40px, 40px 40px',
            }}
          >
            {/* Rosa dos ventos */}
            <div className="pointer-events-none absolute right-4 top-3 font-display text-[11px] tracking-widest text-gold/40">
              N ↑
            </div>
            {filtered
              .filter((r) => r.coords && allowed(r.spoiler))
              .map((r) => {
                const color =
                  r.kind === 'reino'
                    ? 'border-blood/70 bg-blood/25 text-parchment hover:bg-blood/50'
                    : r.kind === 'cidade-livre'
                      ? 'border-gold/80 bg-gold/20 text-gold hover:bg-gold/35'
                      : r.kind === 'obra-inacabada'
                        ? 'border-parchment/50 bg-night text-parchment hover:border-gold'
                        : 'border-arcane/80 bg-arcane/25 text-parchment hover:bg-arcane/45';
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => openRegion(r)}
                    style={{ left: `${r.coords!.x}%`, top: `${r.coords!.y}%` }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2 py-0.5 text-[11px] font-medium shadow-md transition hover:z-20 hover:scale-110 ${color}`}
                    title={`${r.name} — ${r.subtitle ?? ''}`}
                  >
                    <span>{REGION_KINDS[r.kind].glyph}</span>
                    <span className="ml-1 hidden md:inline whitespace-nowrap">{r.name}</span>
                  </button>
                );
              })}
          </div>
        </div>
      )}

      {/* Grid de cartões */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((r) => (
          <SpoilerGuard key={r.id} level={r.spoiler} label={r.name}>
            <button
              type="button"
              onClick={() => openRegion(r)}
              className="odav-card-hover flex h-full w-full flex-col p-5 text-left"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-display text-lg font-bold text-parchment">
                  <span className="mr-1.5 text-gold">{r.sigil}</span>
                  {r.name}
                </span>
                <SpoilerTag spoiler={r.spoiler} />
              </div>
              {r.subtitle && <p className="mt-0.5 text-xs text-gold/80">{r.subtitle}</p>}
              {r.ruler && (
                <p className="mt-2 text-[11px] text-parchment/60">
                  <strong className="text-parchment/80">Domínio:</strong> {r.ruler}
                </p>
              )}
              <p className="mt-2 flex-1 font-serif text-xs sm:text-sm leading-relaxed text-parchment/75">
                {r.summary}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="odav-pill text-[10px]">{REGION_KINDS[r.kind].label}</span>
                <CampaignBadge campaign={r.campaign} />
              </div>
            </button>
          </SpoilerGuard>
        ))}
      </div>

      {/* Modal de detalhe */}
      <ModalShell
        open={Boolean(selected)}
        onClose={closeRegion}
        title={selected?.name ?? ''}
        subtitle={selected?.subtitle}
        sigil={selected?.sigil}
      >
        {selected && (
          <SpoilerGuard level={selected.spoiler} label={selected.name}>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="odav-pill">{REGION_KINDS[selected.kind].label}</span>
                <CampaignBadge campaign={selected.campaign} />
                <SpoilerTag spoiler={selected.spoiler} />
              </div>
              {selected.ruler && (
                <p className="rounded-lg border border-gold/20 bg-abyss/60 px-3.5 py-2 text-xs text-parchment/85">
                  <strong className="text-gold">Regente / Soberano:</strong> {selected.ruler}
                </p>
              )}
              <p className="font-serif text-sm sm:text-base leading-relaxed text-parchment/90">
                {selected.summary}
              </p>
              {selected.body?.map((p, i) => (
                <p key={i} className="font-serif text-sm leading-relaxed text-parchment/80">
                  {p}
                </p>
              ))}
              {selected.landmarks && selected.landmarks.length > 0 && (
                <div>
                  <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-gold">
                    Pontos Notáveis
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.landmarks.map((l) => (
                      <span key={l} className="odav-pill">
                        {l}
                      </span>
                    ))}
                  </div>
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
