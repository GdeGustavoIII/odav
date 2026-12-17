import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MOMENT_CATEGORIES, moments, sessions } from '../data/sessions';
import type { CampaignId, MomentCategory } from '../data/types';
import { SpoilerGuard } from '../components/SpoilerGuard';
import { CampaignBadge, SectionHeader, SpoilerTag } from '../components/Ui';
import { useSpoiler } from '../lib/spoiler';

export function SessionsPage() {
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'momentos' ? 'momentos' : 'diarios';
  const [campaign, setCampaign] = useState<CampaignId | 'all'>('all');
  const [category, setCategory] = useState<MomentCategory | 'all'>('all');
  const { allowed, mode } = useSpoiler();

  const filteredSessions = useMemo(
    () =>
      sessions.filter((s) => {
        if (campaign !== 'all' && s.campaign !== campaign) return false;
        if (mode === 'hide' && !allowed(s.spoiler)) return false;
        return true;
      }),
    [campaign, mode, allowed],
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

  return (
    <div>
      <SectionHeader
        eyebrow="Crônicas de Mesa"
        title="Sessões & Melhores Momentos"
        subtitle="Diários das campanhas O Segredo de Aquilisar e Ecos do Passado, mais o Hall da Fama de clímax, combates, lore drops e pérolas."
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

      <div className="mb-6 flex flex-wrap gap-2">
        {(['all', 'aquilisar', 'ecos'] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCampaign(c)}
            className={`odav-tab ${campaign === c ? 'odav-tab-active' : 'odav-tab-idle'}`}
          >
            {c === 'all' ? 'Todas as Campanhas' : c === 'aquilisar' ? 'O Segredo de Aquilisar' : 'Ecos do Passado'}
          </button>
        ))}
      </div>

      {tab === 'diarios' ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredSessions.map((s) => (
            <SpoilerGuard key={s.id} level={s.spoiler} label={s.name}>
              <article className="odav-card flex h-full flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-gold/80">
                      {s.subtitle}
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-parchment">
                      {s.name}
                    </h3>
                  </div>
                  <CampaignBadge campaign={s.campaign} />
                </div>
                <p className="mt-2.5 flex-1 font-serif text-sm leading-relaxed text-parchment/80">
                  {s.summary}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {s.locations?.map((loc) => (
                    <span key={loc} className="odav-pill text-[10px]">
                      📍 {loc}
                    </span>
                  ))}
                  <SpoilerTag spoiler={s.spoiler} />
                </div>
              </article>
            </SpoilerGuard>
          ))}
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
