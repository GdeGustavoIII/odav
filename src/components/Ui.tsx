import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ENTRY_BY_ID } from '../data';
import type { CampaignId, SpoilerLevel } from '../data/types';

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  right,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/85">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-parchment">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 max-w-2xl font-serif text-sm sm:text-base text-parchment/75">
              {subtitle}
            </p>
          )}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
      <div className="gold-rule mt-5" />
    </div>
  );
}

export function CampaignBadge({ campaign }: { campaign?: CampaignId }) {
  if (!campaign) return null;
  const map: Record<CampaignId, { label: string; cls: string }> = {
    aquilisar: { label: 'Aquilisar', cls: 'border-gold/40 bg-gold/10 text-gold' },
    ecos: { label: 'Ecos do Passado', cls: 'border-arcane/60 bg-arcane/20 text-parchment' },
    mundo: { label: 'Mundo de Odav', cls: 'border-parchment/25 bg-abyss text-parchment/75' },
  };
  const cfg = map[campaign];
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cfg.cls}`}>
      {cfg.label}
    </span>
  );
}

export function SpoilerTag({ spoiler }: { spoiler: SpoilerLevel }) {
  if (spoiler <= 0) return null;
  return (
    <span className="inline-flex items-center rounded-full border border-blood/45 bg-blood/15 px-2 py-0.5 text-[10px] font-medium text-parchment/85">
      Timeline {spoiler}%
    </span>
  );
}

export function RelatedLinks({ ids }: { ids?: string[] }) {
  if (!ids || ids.length === 0) return null;
  const hits = ids.map((id) => ENTRY_BY_ID.get(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  if (hits.length === 0) return null;
  return (
    <div className="mt-5 border-t border-gold/15 pt-4">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-gold/80">
        Verbetes Relacionados
      </p>
      <div className="flex flex-wrap gap-2">
        {hits.map((h) => (
          <Link
            key={h.id}
            to={h.route}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gold/25 bg-abyss/70 px-2.5 py-1 text-xs text-parchment/85 transition hover:border-gold hover:text-gold"
          >
            <span>{h.sigil ?? '✦'}</span>
            <span>{h.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  sigil,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  sigil?: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-abyss/80 p-4 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 max-h-[86vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-gold/40 bg-night p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            {sigil && (
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-abyss text-2xl">
                {sigil}
              </span>
            )}
            <div>
              <h2 className="font-display text-2xl font-bold text-gold">{title}</h2>
              {subtitle && <p className="mt-0.5 text-xs text-parchment/65">{subtitle}</p>}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gold/20 px-2.5 py-1 text-xs text-parchment/70 hover:border-gold hover:text-parchment"
          >
            Fechar ✕
          </button>
        </div>
        <div className="gold-rule my-4" />
        {children}
      </div>
    </div>
  );
}
