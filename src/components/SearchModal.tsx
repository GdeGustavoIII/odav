import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchAll } from '../data';
import { useSpoiler } from '../lib/spoiler';

interface Props {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: Props) {
  const [query, setQuery] = useState('');
  const [includeSpoilers, setIncludeSpoilers] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { level } = useSpoiler();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(
    () => searchAll(query, level, includeSpoilers),
    [query, level, includeSpoilers],
  );

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-abyss/80 px-4 pt-16 sm:pt-24 backdrop-blur-sm">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-gold/40 bg-night shadow-2xl">
        <div className="flex items-center gap-3 border-b border-gold/20 px-4 py-3.5">
          <span className="text-gold">⌕</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar regiões, deuses, personagens, sessões, homebrew, diários..."
            className="w-full bg-transparent text-sm text-parchment placeholder:text-parchment/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-gold/20 px-2 py-0.5 text-[11px] text-parchment/60 hover:text-parchment"
          >
            ESC
          </button>
        </div>

        <div className="flex items-center justify-between border-b border-gold/10 bg-abyss/40 px-4 py-2 text-[11px] text-parchment/65">
          <span>Filtro Anti-Spoiler ativo em {level}%</span>
          <label className="inline-flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              checked={includeSpoilers}
              onChange={(e) => setIncludeSpoilers(e.target.checked)}
              className="accent-blood"
            />
            <span>Incluir resultados acima do limite</span>
          </label>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!query.trim() ? (
            <div className="p-6 text-center text-xs text-parchment/55">
              Experimente buscar por <span className="text-gold">Aquilisar</span>,{' '}
              <span className="text-gold">Tharion</span>, <span className="text-gold">Onomancia</span>,{' '}
              <span className="text-gold">Dimitri</span> ou <span className="text-gold">Vitius</span>.
            </div>
          ) : results.length === 0 ? (
            <div className="p-6 text-center text-xs text-parchment/55">
              Nenhum registro encontrado para &ldquo;{query}&rdquo; neste nível de spoiler.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((hit) => {
                const isSpoiler = hit.spoiler > level;
                return (
                  <li key={`${hit.section}-${hit.id}`}>
                    <button
                      type="button"
                      onClick={() => {
                        navigate(hit.route);
                        onClose();
                      }}
                      className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-gold/10"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gold/20 bg-abyss text-base">
                        {hit.sigil ?? '✦'}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-sm font-semibold text-parchment">
                            {hit.name}
                          </span>
                          <span className="rounded bg-gold/10 px-1.5 py-0.5 text-[10px] font-medium text-gold">
                            {hit.sectionLabel}
                          </span>
                          {isSpoiler && (
                            <span className="rounded bg-blood/25 px-1.5 py-0.5 text-[10px] font-semibold text-parchment">
                              Spoiler {hit.spoiler}%
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 line-clamp-1 font-serif text-xs text-parchment/65">
                          {hit.summary}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
