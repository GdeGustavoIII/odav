import { useState } from 'react';
import { FINAL_DAYS, MONTHS, WEEKDAYS } from '../data/homebrew';
import {
  DAYS_IN_YEAR,
  formatOdavDate,
  fromDayOfYear,
  monthGrid,
  toDayOfYear,
} from '../lib/calendar';
import { SectionHeader } from '../components/Ui';

const GRID = monthGrid();

export function CalendarPage() {
  const [monthIdx, setMonthIdx] = useState(3); // Aurus (onde ocorre Gnosis, Aurus)
  const [selectedDay, setSelectedDay] = useState(11); // Gnosis
  const [year, setYear] = useState(363);

  const doy = toDayOfYear(monthIdx, selectedDay);
  const odav = fromDayOfYear(doy);
  const month = MONTHS[monthIdx];
  const dayInfo = odav.isFinalDay
    ? FINAL_DAYS[odav.dayOfWeek - 15]
    : WEEKDAYS[odav.dayOfWeek - 1];

  const jumpToDayOfYear = (n: number) => {
    const parsed = fromDayOfYear(n);
    setMonthIdx(parsed.monthIndex);
    setSelectedDay(parsed.dayOfMonth);
  };

  return (
    <div>
      <SectionHeader
        eyebrow="Contagem do Tempo · 365 Dias"
        title="Calendário de Odav"
        subtitle="5 meses de 73 dias cada · 4 semanas de 14 dias e uma 5ª semana de 17 dias encerrada por Auras, Zenitos e Termius."
        right={
          <div className="flex items-center gap-2 rounded-xl border border-gold/25 bg-night px-3 py-1.5 text-xs">
            <span className="text-parchment/65">Ano:</span>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value) || 0)}
              className="w-16 bg-transparent font-mono font-bold text-gold focus:outline-none"
            />
            <span className="text-gold/80">d.R.</span>
          </div>
        }
      />

      {/* Seletor de Meses */}
      <div className="mb-6 grid gap-2 sm:grid-cols-5">
        {MONTHS.map((m) => {
          const active = m.index === monthIdx;
          return (
            <button
              key={m.name}
              type="button"
              onClick={() => setMonthIdx(m.index)}
              className={`rounded-xl border p-3 text-left transition ${
                active
                  ? 'border-gold bg-gold/15 shadow-glow'
                  : 'border-gold/15 bg-night/70 hover:border-gold/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-parchment">{m.name}</span>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: m.accent }}
                />
              </div>
              <p className="mt-0.5 text-[11px] text-gold/80">{m.season}</p>
              <p className="mt-1 text-[10px] text-parchment/50">
                Dias {m.index * 73 + 1}–{(m.index + 1) * 73}
              </p>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Grade do Mês */}
        <div className="odav-card p-5 lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-gold">
                {month.name} · {month.season}
              </h2>
              <p className="font-serif text-xs text-parchment/70">{month.note}</p>
            </div>
            <div className="flex flex-wrap gap-2 text-[10px]">
              <span className="inline-flex items-center gap-1 rounded border border-blood/50 bg-blood/20 px-2 py-0.5">
                Comércio fechado (8, 9, 14)
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-arcane/60 bg-arcane/20 px-2 py-0.5">
                Fim de Ciclo / Tributos (71–73)
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {GRID.map((week, wIdx) => (
              <div key={wIdx}>
                <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-parchment/50">
                  Semana {wIdx + 1} {wIdx === 4 ? '· 17 dias (com Auras, Zenitos e Termius)' : '· 14 dias'}
                </p>
                <div className="grid grid-cols-7 gap-1.5">
                  {week.map((dayNum) => {
                    const info = fromDayOfYear(toDayOfYear(monthIdx, dayNum));
                    const wd = info.isFinalDay
                      ? FINAL_DAYS[info.dayOfWeek - 15]
                      : WEEKDAYS[info.dayOfWeek - 1];
                    const isSelected = dayNum === selectedDay;
                    const isVitius = info.dayOfWeek === 8;
                    const isGnosis = info.dayOfWeek === 11;

                    let cls = 'border-gold/15 bg-abyss/70 text-parchment/85 hover:border-gold/50';
                    if (info.isFinalDay) {
                      cls = 'border-arcane/55 bg-arcane/15 text-parchment hover:border-arcane';
                    } else if (isVitius) {
                      cls = 'border-blood/60 bg-blood/20 text-parchment hover:border-blood';
                    } else if (wd.closed) {
                      cls = 'border-gold/30 bg-gold/10 text-parchment hover:border-gold';
                    } else if (isGnosis) {
                      cls = 'border-arcane/40 bg-night text-parchment hover:border-arcane';
                    }

                    if (isSelected) {
                      cls += ' ring-2 ring-gold border-gold';
                    }

                    return (
                      <button
                        key={dayNum}
                        type="button"
                        onClick={() => setSelectedDay(dayNum)}
                        className={`flex flex-col items-start rounded-lg border p-2 text-left transition ${cls}`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span className="font-mono text-xs font-bold">{dayNum}</span>
                          {isVitius && <span className="text-[10px]" title="Vitius">🕯</span>}
                          {isGnosis && <span className="text-[10px]" title="Gnosis">☾</span>}
                          {info.isFinalDay && <span className="text-[10px]" title="Tributos">♢</span>}
                        </div>
                        <span className="mt-0.5 truncate w-full text-[10px] text-parchment/65">
                          {wd.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detalhe do Dia & Navegador 1–365 */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="odav-card p-5 shadow-glow">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold/80">
              Dia Selecionado
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-parchment">
              {formatOdavDate(odav, year)}
            </h3>
            <p className="mt-1 font-mono text-xs text-gold">
              Dia {odav.dayOfYear} de {DAYS_IN_YEAR} · Semana {odav.week}
            </p>

            <div className="gold-rule my-4" />

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-parchment/60">Padroeiro / Regência:</span>
                <strong className="text-gold">{dayInfo.patron}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-parchment/60">Comércio:</span>
                <strong className={dayInfo.closed ? 'text-blood' : 'text-emerald-300'}>
                  {dayInfo.closed ? 'Fechado' : 'Aberto'}
                </strong>
              </div>
              <p className="rounded-lg border border-gold/15 bg-abyss/60 p-3 font-serif text-sm leading-relaxed text-parchment/85">
                {dayInfo.note}
              </p>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => jumpToDayOfYear(doy - 1)}
                className="odav-btn flex-1 text-xs"
              >
                ← Dia anterior
              </button>
              <button
                type="button"
                onClick={() => jumpToDayOfYear(doy + 1)}
                className="odav-btn flex-1 text-xs"
              >
                Próximo dia →
              </button>
            </div>
          </div>

          {/* Slider do ano inteiro (1–365) */}
          <div className="odav-card p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-display font-bold text-gold">Ciclo Anual (1–365)</span>
              <span className="font-mono text-parchment/80">Dia #{doy}</span>
            </div>
            <input
              type="range"
              min={1}
              max={DAYS_IN_YEAR}
              value={doy}
              onChange={(e) => jumpToDayOfYear(Number(e.target.value))}
              className="mt-3 w-full accent-gold cursor-pointer"
            />
            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => {
                  setMonthIdx(3);
                  setSelectedDay(11);
                }}
                className="odav-pill hover:border-gold"
              >
                ☾ Gnosis, Aurus
              </button>
              <button
                type="button"
                onClick={() => {
                  setMonthIdx(0);
                  setSelectedDay(8);
                }}
                className="odav-pill hover:border-blood"
              >
                🕯 Vitius
              </button>
              <button
                type="button"
                onClick={() => {
                  setMonthIdx(4);
                  setSelectedDay(73);
                }}
                className="odav-pill hover:border-arcane"
              >
                ♢ Termius de Kryos
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
