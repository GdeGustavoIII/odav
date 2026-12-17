import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DOCUMENT_KINDS, documents } from '../data/documents';
import type { DocumentKind } from '../data/types';
import { SpoilerGuard } from '../components/SpoilerGuard';
import { CampaignBadge, ModalShell, RelatedLinks, SectionHeader, SpoilerTag } from '../components/Ui';
import { useSpoiler } from '../lib/spoiler';

export function DocumentsPage() {
  const [params, setParams] = useSearchParams();
  const [kind, setKind] = useState<DocumentKind | 'all'>('all');
  const { allowed, mode } = useSpoiler();

  const selected = documents.find((d) => d.id === params.get('id')) ?? null;

  const filtered = useMemo(
    () =>
      documents.filter((d) => {
        if (kind !== 'all' && d.kind !== kind) return false;
        if (mode === 'hide' && !allowed(d.spoiler)) return false;
        return true;
      }),
    [kind, mode, allowed],
  );

  return (
    <div>
      <SectionHeader
        eyebrow="Biblioteca da Guardiã"
        title="Documentos & Relíquias"
        subtitle="Diários in-world, cadernos, crônicas e artefatos lendários encontrados em Odav."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setKind('all')}
          className={`odav-tab ${kind === 'all' ? 'odav-tab-active' : 'odav-tab-idle'}`}
        >
          Todos ({documents.length})
        </button>
        {(Object.keys(DOCUMENT_KINDS) as DocumentKind[]).map((k) => {
          const count = documents.filter((d) => d.kind === k).length;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={`odav-tab ${kind === k ? 'odav-tab-active' : 'odav-tab-idle'}`}
            >
              {DOCUMENT_KINDS[k].glyph} {DOCUMENT_KINDS[k].label} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((doc) => (
          <SpoilerGuard key={doc.id} level={doc.spoiler} label={doc.name}>
            <button
              type="button"
              onClick={() => setParams({ id: doc.id })}
              className="odav-card-hover flex h-full w-full flex-col p-5 text-left"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-abyss text-xl">
                    {doc.sigil ?? '📜'}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-parchment">{doc.name}</h3>
                    {doc.subtitle && <p className="text-[11px] text-gold/80">{doc.subtitle}</p>}
                  </div>
                </div>
                <SpoilerTag spoiler={doc.spoiler} />
              </div>

              <p className="mt-3 flex-1 font-serif text-xs sm:text-sm leading-relaxed text-parchment/75">
                {doc.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <span className="odav-pill text-[10px]">
                  {DOCUMENT_KINDS[doc.kind].glyph} {DOCUMENT_KINDS[doc.kind].label}
                </span>
                {doc.pages && (
                  <span className="odav-pill text-[10px]">{doc.pages.length} trechos</span>
                )}
                <CampaignBadge campaign={doc.campaign} />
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
            <div className="space-y-5">
              {selected.author && (
                <p className="text-xs text-parchment/65">
                  Autoria / Registro: <strong className="text-gold">{selected.author}</strong>
                </p>
              )}

              <p className="font-serif text-sm sm:text-base leading-relaxed text-parchment/85">
                {selected.summary}
              </p>

              {selected.body?.map((p, i) => (
                <p key={i} className="font-serif text-sm leading-relaxed text-parchment/80">
                  {p}
                </p>
              ))}

              {selected.properties && selected.properties.length > 0 && (
                <div className="rounded-xl border border-gold/30 bg-abyss/75 p-4">
                  <h4 className="font-display text-xs font-bold uppercase tracking-widest text-gold">
                    Propriedades da Relíquia
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-parchment/85">
                    {selected.properties.map((prop, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-gold">✦</span>
                        <span className="font-serif">{prop}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selected.pages && selected.pages.length > 0 && (
                <div className="space-y-4">
                  {selected.pages.map((page, idx) => (
                    <SpoilerGuard
                      key={idx}
                      level={page.spoiler ?? selected.spoiler}
                      label={page.heading}
                    >
                      <article className="rounded-xl border border-gold/25 bg-[#131118] p-5 shadow-inner">
                        <h4 className="font-display text-sm font-bold text-gold">
                          {page.heading}
                        </h4>
                        <div className="mt-2.5 space-y-2.5 font-serif text-sm leading-relaxed text-parchment/85 italic">
                          {page.text.map((para, pIdx) => (
                            <p key={pIdx}>{para}</p>
                          ))}
                        </div>
                      </article>
                    </SpoilerGuard>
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
