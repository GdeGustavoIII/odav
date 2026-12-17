import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CHARACTER_GROUPS, characters } from '../data/characters';
import type { CharacterGroup } from '../data/types';
import { SpoilerGuard } from '../components/SpoilerGuard';
import { CampaignBadge, ModalShell, RelatedLinks, SectionHeader, SpoilerTag } from '../components/Ui';
import { useSpoiler } from '../lib/spoiler';

function mod(score: number) {
  const m = Math.floor((score - 10) / 2);
  return m >= 0 ? `+${m}` : `${m}`;
}

export function CharactersPage() {
  const [params, setParams] = useSearchParams();
  const [group, setGroup] = useState<CharacterGroup | 'all'>('all');
  const { allowed, mode } = useSpoiler();

  const selected = characters.find((c) => c.id === params.get('id')) ?? null;

  const filtered = useMemo(
    () =>
      characters.filter((c) => {
        if (group !== 'all' && c.group !== group) return false;
        if (mode === 'hide' && !allowed(c.spoiler)) return false;
        return true;
      }),
    [group, mode, allowed],
  );

  return (
    <div>
      <SectionHeader
        eyebrow="Dramatis Personae"
        title="Personagens & Fichas"
        subtitle="Os heróis de O Segredo de Aquilisar, a expedição de Ecos do Passado, a Gangue dos Penitentes e os principais NPCs de Odav."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setGroup('all')}
          className={`odav-tab ${group === 'all' ? 'odav-tab-active' : 'odav-tab-idle'}`}
        >
          Todos ({characters.length})
        </button>
        {(Object.keys(CHARACTER_GROUPS) as CharacterGroup[]).map((g) => {
          const count = characters.filter((c) => c.group === g).length;
          return (
            <button
              key={g}
              type="button"
              onClick={() => setGroup(g)}
              className={`odav-tab ${group === g ? 'odav-tab-active' : 'odav-tab-idle'}`}
            >
              {CHARACTER_GROUPS[g].label} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => (
          <SpoilerGuard key={c.id} level={c.spoiler} label={c.name}>
            <button
              type="button"
              onClick={() => setParams({ id: c.id })}
              className="odav-card-hover flex h-full w-full flex-col p-5 text-left"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-abyss text-xl">
                    {c.sigil ?? '✦'}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-parchment">{c.name}</h3>
                    {c.subtitle && <p className="text-[11px] text-gold/80">{c.subtitle}</p>}
                  </div>
                </div>
                {c.status === 'morto' && (
                  <span className="rounded-full border border-blood/60 bg-blood/20 px-2 py-0.5 text-[10px] font-semibold uppercase text-parchment">
                    ✝ Morto
                  </span>
                )}
              </div>

              {c.sheet && (
                <p className="mt-2.5 text-[11px] text-parchment/65">
                  {c.sheet.race} · {c.sheet.classes}
                  {c.sheet.hp ? ` · ${c.sheet.hp} PV` : ''}
                </p>
              )}

              <p className="mt-2 flex-1 font-serif text-xs sm:text-sm leading-relaxed text-parchment/75">
                {c.summary}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="odav-pill text-[10px]">{CHARACTER_GROUPS[c.group].label}</span>
                <CampaignBadge campaign={c.campaign} />
                <SpoilerTag spoiler={c.spoiler} />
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
              <div className="flex flex-wrap gap-2">
                <span className="odav-pill">{CHARACTER_GROUPS[selected.group].label}</span>
                <CampaignBadge campaign={selected.campaign} />
                {selected.aliases && selected.aliases.length > 0 && (
                  <span className="odav-pill">Também: {selected.aliases.join(', ')}</span>
                )}
                {selected.status && (
                  <span
                    className={`odav-pill ${
                      selected.status === 'morto' ? 'border-blood/60 bg-blood/20' : ''
                    }`}
                  >
                    Status: {selected.status}
                  </span>
                )}
              </div>

              {/* Bloco de Ficha */}
              {selected.sheet && (
                <div className="rounded-xl border border-gold/30 bg-abyss/75 p-4 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/15 pb-3">
                    <div>
                      <p className="font-display text-sm font-bold text-gold">Ficha de Personagem</p>
                      <p className="text-xs text-parchment/75">
                        {selected.sheet.race} — {selected.sheet.classes}
                        {selected.sheet.level ? ` (Nível ${selected.sheet.level})` : ''}
                      </p>
                      {selected.sheet.background && (
                        <p className="text-[11px] text-parchment/55">
                          Antecedente: {selected.sheet.background}
                        </p>
                      )}
                    </div>
                    {(selected.sheet.hp || selected.sheet.ac || selected.sheet.speed) && (
                      <div className="flex gap-2">
                        {selected.sheet.hp && (
                          <div className="rounded-lg border border-blood/50 bg-blood/15 px-3 py-1.5 text-center">
                            <div className="text-[10px] uppercase text-parchment/65">PV</div>
                            <div className="font-display text-base font-bold text-parchment">
                              {selected.sheet.hp}
                            </div>
                          </div>
                        )}
                        {selected.sheet.ac && (
                          <div className="rounded-lg border border-gold/40 bg-gold/10 px-3 py-1.5 text-center">
                            <div className="text-[10px] uppercase text-parchment/65">CA</div>
                            <div className="font-display text-base font-bold text-gold">
                              {selected.sheet.ac}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {selected.sheet.abilities && (
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {(Object.entries(selected.sheet.abilities) as [string, number][]).map(
                        ([ab, val]) => (
                          <div
                            key={ab}
                            className="rounded-lg border border-gold/20 bg-night p-2 text-center"
                          >
                            <div className="text-[10px] font-semibold text-gold/80">{ab}</div>
                            <div className="font-display text-lg font-bold text-parchment">
                              {mod(val)}
                            </div>
                            <div className="text-[10px] text-parchment/55">{val}</div>
                          </div>
                        ),
                      )}
                    </div>
                  )}

                  {selected.sheet.features && selected.sheet.features.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-[11px] font-semibold uppercase tracking-widest text-gold/80">
                        Habilidades &amp; Traços
                      </h4>
                      {selected.sheet.features.map((f) => (
                        <div key={f.name} className="rounded-lg bg-night/80 px-3 py-2 text-xs">
                          <strong className="text-gold">{f.name}:</strong>{' '}
                          <span className="text-parchment/80">{f.text}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {selected.sheet.equipment && selected.sheet.equipment.length > 0 && (
                    <div>
                      <h4 className="text-[11px] font-semibold uppercase tracking-widest text-gold/80">
                        Equipamentos &amp; Relíquias
                      </h4>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {selected.sheet.equipment.map((eq) => (
                          <span key={eq} className="odav-pill">
                            {eq}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Biografia */}
              <div className="space-y-3">
                <p className="font-serif text-sm sm:text-base leading-relaxed text-parchment/90">
                  {selected.summary}
                </p>
                {selected.body?.map((p, i) => (
                  <p key={i} className="font-serif text-sm leading-relaxed text-parchment/80">
                    {p}
                  </p>
                ))}
              </div>

              {selected.relationships && selected.relationships.length > 0 && (
                <div>
                  <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-gold/80">
                    Relações
                  </h4>
                  <ul className="space-y-1.5 text-xs">
                    {selected.relationships.map((rel) => (
                      <li key={rel.name} className="rounded-lg border border-gold/15 bg-abyss/50 px-3 py-2">
                        <strong className="text-gold">{rel.name}:</strong>{' '}
                        <span className="text-parchment/80">{rel.note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selected.quotes && selected.quotes.length > 0 && (
                <div className="space-y-2">
                  {selected.quotes.map((q, i) => (
                    <blockquote
                      key={i}
                      className="border-l-2 border-gold/60 pl-3 font-serif text-sm italic text-parchment/80"
                    >
                      &ldquo;{q}&rdquo;
                    </blockquote>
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
