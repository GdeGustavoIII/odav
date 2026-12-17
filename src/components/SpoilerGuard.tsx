import { useState, type ReactNode } from 'react';
import { useSpoiler } from '../lib/spoiler';
import type { SpoilerLevel } from '../data/types';

interface Props {
  level: SpoilerLevel;
  label?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Protege um bloco de conteúdo de acordo com o filtro Anti-Spoiler ativo.
 * - Modo "hide": omite completamente o bloco.
 * - Modo "blur": borra o conteúdo e oferece um botão explícito para revelar.
 */
export function SpoilerGuard({ level, label, children, className = '' }: Props) {
  const { allowed, mode } = useSpoiler();
  const [revealed, setRevealed] = useState(false);

  if (allowed(level) || revealed) {
    return <>{children}</>;
  }

  if (mode === 'hide') {
    return null;
  }

  return (
    <div className={`relative overflow-hidden rounded-xl border border-blood/45 bg-night/90 ${className}`}>
      <div className="pointer-events-none select-none blur-md opacity-30" aria-hidden>
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-abyss/65 p-4 text-center backdrop-blur-[2px]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blood/60 bg-blood/20 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-parchment">
          ⚠ Spoiler · {level}% da Timeline
        </span>
        {label && <p className="font-display text-sm text-parchment/90">{label}</p>}
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="mt-1 rounded-lg border border-blood/60 bg-blood/25 px-3 py-1.5 text-xs font-medium text-parchment transition hover:bg-blood/45"
        >
          Revelar este registro
        </button>
      </div>
    </div>
  );
}
