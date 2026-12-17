import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MOMENT_CATEGORIES, moments, sessions } from '../data/sessions';
import type { CampaignId, MomentCategory, Session } from '../data/types';
import { SpoilerGuard } from '../components/SpoilerGuard';
import { CampaignBadge, ModalShell, SectionHeader, SpoilerTag } from '../components/Ui';
import { useSpoiler } from '../lib/spoiler';

export function SessionsPage() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'momentos' ? 'momentos' : 'diarios';
  const [campaign, setCampaign] = useState<CampaignId | 'all'>('all');
  const [arc, setArc] = useState<string>('all');
  const [category, setCategory] = useState<MomentCategory | 'all'>('all');
  const { allowed, mode } = useSpoiler();

  const selectedId = params.get('id');
  const selectedSession =
    tab === 'diarios' ? (sessions.find((s) => s.id === selectedId) ?? null) : null;

  const availableArcs = useMemo(() => {
    const set = new Set<string>();
    sessions.forEach((s) => {
      if (campaign !== 'all' && s.campaign !== campaign) return;
      if (s.arc) set.add(s.arc);
    });
    return Array.from(set);
  }, [campaign]);

  const filteredSessions = useMemo(
    () =>
      sessions.filter((s) => {
        if (campaign !== 'all' && s.campaign !== campaign) return false;
        if (arc !== 'all' && s.arc !== arc) return false;
        if (mode === 'hide' && !allowed(s.spoiler)) return false;
        return true;
      }),
    [campaign, arc, mode, allowed],
  );

  const filteredMoments = useMemo(
    () =>
      moments.filter((m) => {
        if (campaign !== 'all' && m.campaign !== campaign) return false;
        if (category !== 'all' && m.category !== category) return false;
        if (mode === 'hide' && !allowed(m.spoiler)) return false;
        return true;
      }),
    [campaign, category, mode, allowed],
  );

  const openSession = (s: Session) => setParams({ id: s.id });
  const closeSession = () => setParams({});

  const selectedIdx = selectedSession
    ? filteredSessions.findIndex((s) => s.id === selectedSession.id)
    : -1;
  const prevSession = selectedIdx > 0 ? filteredSessions[selectedIdx - 1] : null;
  const nextSession =
    selectedIdx >= 0 && selectedIdx < filteredSessions.length - 1
      ? filteredSessions[selectedIdx + 1]
      : null;

  return (
    <div>
      <SectionHeader
        eyebrow="Crônicas de Mesa"
        title="Sessões & Melhores Momentos"
        subtitle="Diários completos de O Segredo de Aquilisar e Ecos do Passado, preparados para leitura confortável e futuras transcrições, além do Hall da Fama de momentos."
        right={
          <div className="inline-flex rounded-xl border border-gold/25 bg-night p-1">
            <button
              type="button"
              onClick={() => setParams({})}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                tab === 'diarios' ? 'bg-gold/20 text-gold' : 'text-parchment/70'
              }`}
            >
              Diários ({sessions.length})
            </button>
            <button
              type="button"
              onClick={() => setParams({ tab: 'momentos' })}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                tab === 'momentos' ? 'bg-blood/30 text-parchment' : 'text-parchment/70'
              }`}
            >
              Melhores Momentos ({moments.length})
            </button>
          </div>
        }
      />

      {/* Filtro por Campanha */}
      <div className="mb-4 flex flex-wrap gap-2">
        {(['all', 'aquilisar', 'ecos'] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              setCampaign(c);
              setArc('all');
            }}
            className={`odav-tab ${campaign === c ? 'odav-tab-active' : 'odav-tab-idle'}`}
          >
            {c === 'all'
              ? 'Todas as Campanhas'
              : c === 'aquilisar'
                ? 'O Segredo de Aquilisar'
                : 'Ecos do Passado'}
          </button>
        ))}
      </div>

      {tab === 'diarios' ? (
        <div>
          {/* Filtro por Arco */}
          {availableArcs.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-widest text-gold/70">
                Arco:
              </span>
              <button
                type="button"
                onClick={() => setArc('all')}
                className={`rounded-full border px-3 py-1 text-[11px] transition ${
                  arc === 'all'
                    ? 'border-gold bg-gold/15 text-gold'
                    : 'border-gold/15 bg-night/70 text-parchment/70 hover:border-gold/40'
                }`}
              >
                Todos ({filteredSessions.length})
              </button>
              {availableArcs.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setArc(a)}
                  className={`rounded-full border px-3 py-1 text-[11px] transition ${
                    arc === a
                      ? 'border-gold bg-gold/15 text-gold'
                      : 'border-gold/15 bg-night/70 text-parchment/70 hover:border-gold/40'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredSessions.map((s) => (
              <SpoilerGuard key={s.id} level={s.spoiler} label={s.name}>
                <button
                  type="button"
                  onClick={() => openSession(s)}
                  className="odav-card-hover flex h-full w-full flex-col p-5 text-left"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-gold/85">
                        {s.episodeLabel ?? `Sessão ${s.number}`}
                        {s.arc ? ` · ${s.arc}` : ''}
                      </span>
                      <h3 className="mt-0.5 font-display text-base font-bold text-parchment">
                        {s.name}
                      </h3>
                    </div>
                    <CampaignBadge campaign={s.campaign} />
                  </div>

                  <p className="mt-2.5 flex-1 line-clamp-3 font-serif text-xs sm:text-sm leading-relaxed text-parchment/75">
                    {s.summary}
                  </p>

                  {s.quotes && s.quotes.length > 0 && (
                    <p className="mt-2.5 line-clamp-1 border-l-2 border-gold/50 pl-2.5 font-serif text-[11px] italic text-gold/90">
                      &ldquo;{s.quotes[0]}&rdquo;
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gold/10 pt-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {s.body && s.body.length > 0 && (
                        <span className="odav-pill text-[10px]">
                          📜 {s.body.length} {s.body.length === 1 ? 'parágrafo' : 'parágrafos'}
                        </span>
                      )}
                      <SpoilerTag spoiler={s.spoiler} />
                    </div>
                    <span className="text-[11px] font-medium text-gold/85">Ler diário →</span>
                  </div>
                </button>
              </SpoilerGuard>
            ))}
          </div>

          {/* Modal de Leitura Confortável */}
          <ModalShell
            open={Boolean(selectedSession)}
            onClose={closeSession}
            title={selectedSession?.name ?? ''}
            subtitle={
              selectedSession
                ? `${selectedSession.episodeLabel ?? `Sessão ${selectedSession.number}`}${
                    selectedSession.arc ? ` · ${selectedSession.arc}` : ''
                  }`
                : undefined
            }
            sigil="📜"
          >
            {selectedSession && (
              <SpoilerGuard level={selectedSession.spoiler} label={selectedSession.name}>
                <div className="mx-auto max-w-2xl space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <CampaignBadge campaign={selectedSession.campaign} />
                    {selectedSession.arc && <span className="odav-pill">{selectedSession.arc}</span>}
                    <SpoilerTag spoiler={selectedSession.spoiler} />
                    {selectedSession.locations?.map((loc) => (
                      <span key={loc} className="odav-pill">
                        📍 {loc}
                      </span>
                    ))}
                  </div>

                  {/* Falas marcantes */}
                  {selectedSession.quotes && selectedSession.quotes.length > 0 && (
                    <div className="space-y-2 rounded-xl border border-gold/30 bg-abyss/75 p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                        Falas Marcantes
                      </p>
                      {selectedSession.quotes.map((q, idx) => (
                        <blockquote
                          key={idx}
                          className="border-l-2 border-gold/70 pl-3 font-serif text-sm italic text-parchment/90"
                        >
                          &ldquo;{q}&rdquo;
                        </blockquote>
                      ))}
                    </div>
                  )}

                  {/* Corpo do Diário (tipografia serifada confortável) */}
                  <div className="rounded-xl border border-gold/20 bg-[#131118] p-5 sm:p-7 shadow-inner space-y-4 font-serif text-[15px] leading-[1.8] text-parchment/90">
                    {selectedSession.body && selectedSession.body.length > 0 ? (
                      selectedSession.body.map((para, i) => <p key={i}>{para}</p>)
                    ) : (
                      <p>{selectedSession.summary}</p>
                    )}
                  </div>

                  {/* Navegação entre sessões */}
                  <div className="flex items-center justify-between gap-3 border-t border-gold/15 pt-4">
                    {prevSession ? (
                      <button
                        type="button"
                        onClick={() => openSession(prevSession)}
                        className="odav-btn text-xs"
                      >
                        ← {prevSession.episodeLabel ?? `Sessão ${prevSession.number}`}
                      </button>
                    ) : (
                      <span />
                    )}
                    {nextSession ? (
                      <button
                        type="button"
                        onClick={() => openSession(nextSession)}
                        className="odav-btn text-xs"
                      >
                        {nextSession.episodeLabel ?? `Sessão ${nextSession.number}`} →
                      </button>
                    ) : (
                      <span />
                    )}
                  </div>
                </div>
              </SpoilerGuard>
            )}
          </ModalShell>
        </div>
      ) : (
        <div>
          <div className="mb-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`odav-tab ${category === 'all' ? 'odav-tab-active' : 'odav-tab-idle'}`}
            >
              Todas as Categorias
            </button>
            {(Object.keys(MOMENT_CATEGORIES) as MomentCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`odav-tab ${category === cat ? 'odav-tab-active' : 'odav-tab-idle'}`}
              >
                {MOMENT_CATEGORIES[cat].glyph} {MOMENT_CATEGORIES[cat].label}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredMoments.map((m) => (
              <SpoilerGuard key={m.id} level={m.spoiler} label={m.title}>
                <article className="odav-card flex h-full flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="odav-pill text-[11px]">
                      {MOMENT_CATEGORIES[m.category].glyph} {MOMENT_CATEGORIES[m.category].label}
                    </span>
                    <CampaignBadge campaign={m.campaign} />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-gold">{m.title}</h3>
                  <p className="mt-2 flex-1 font-serif text-sm leading-relaxed text-parchment/80">
                    {m.text}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-parchment/55">
                    <span>{m.session}</span>
                    <SpoilerTag spoiler={m.spoiler} />
                  </div>
                </article>
              </SpoilerGuard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
