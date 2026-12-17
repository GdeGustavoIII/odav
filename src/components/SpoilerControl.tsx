import { useState } from 'react';
import { SPOILER_PRESETS, presetFor, useSpoiler } from '../lib/spoiler';

export function SpoilerControl() {
  const { level, setLevel, mode, setMode } = useSpoiler();
  const [open, setOpen] = useState(false);
  const current = presetFor(level);
  const isFull = level >= 100;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
          isFull
            ? 'border-blood/60 bg-blood/15 text-parchment hover:bg-blood/25'
            : 'border-gold/35 bg-night/90 text-gold hover:border-gold/70'
        }`}
        title="Ajustar filtro Anti-Spoiler"
      >
        <span>{isFull ? '👁' : '🛡'}</span>
        <span className="hidden sm:inline">Anti-Spoiler:</span>
        <span className="font-semibold">{level}%</span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-2 w-80 sm:w-96 rounded-xl border border-gold/35 bg-night p-4 shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-sm font-bold text-gold">Filtro Anti-Spoiler</h3>
                <p className="mt-0.5 text-xs text-parchment/65">
                  Limita verbetes, sessões e documentos ao ponto da Linha do Tempo de 363 d.R.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded px-1.5 py-0.5 text-xs text-parchment/60 hover:text-parchment"
              >
                ✕
              </button>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-parchment">{current.label}</span>
                <span className="font-mono text-gold">{level}%</span>
              </div>
              <p className="text-[11px] text-parchment/55">{current.hint}</p>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={level}
                onChange={(e) => setLevel(Number(e.target.value))}
                className="mt-2 w-full accent-gold cursor-pointer"
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {SPOILER_PRESETS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setLevel(p.value)}
                  className={`rounded-lg border px-2.5 py-1.5 text-left text-[11px] transition ${
                    level === p.value
                      ? 'border-gold bg-gold/15 text-gold'
                      : 'border-gold/15 bg-abyss/60 text-parchment/75 hover:border-gold/40'
                  }`}
                >
                  <div className="font-semibold">{p.value}% · {p.label}</div>
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-gold/15 pt-3">
              <span className="text-xs text-parchment/70">Itens acima do limite:</span>
              <div className="inline-flex rounded-lg border border-gold/25 bg-abyss p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setMode('blur')}
                  className={`rounded-md px-2.5 py-1 transition ${
                    mode === 'blur' ? 'bg-gold/20 text-gold' : 'text-parchment/65'
                  }`}
                >
                  Borrar
                </button>
                <button
                  type="button"
                  onClick={() => setMode('hide')}
                  className={`rounded-md px-2.5 py-1 transition ${
                    mode === 'hide' ? 'bg-blood/30 text-parchment' : 'text-parchment/65'
                  }`}
                >
                  Ocultar
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
