import { useMemo, useState } from 'react';
import {
  COOK_BASES,
  COOK_BASE_DC,
  COOK_COMPLEMENTS,
  COOK_EXTENDED_DC,
  COOK_SEASONINGS,
} from '../data/homebrew';
import { SectionHeader } from '../components/Ui';

interface RollResult {
  d20: number;
  total: number;
  outcome: 'nat1' | 'fail' | 'success' | 'master';
}

export function CookbookPage() {
  const [baseId, setBaseId] = useState(COOK_BASES[0].id);
  const [seasoningId, setSeasoningId] = useState(COOK_SEASONINGS[0].id);
  const [compIds, setCompIds] = useState<string[]>(['picante']);
  const [extended, setExtended] = useState(false);
  const [bonus, setBonus] = useState(5);
  const [roll, setRoll] = useState<RollResult | null>(null);

  const base = COOK_BASES.find((b) => b.id === baseId) ?? COOK_BASES[0];
  const seasoning = COOK_SEASONINGS.find((s) => s.id === seasoningId) ?? COOK_SEASONINGS[0];
  const complements = useMemo(
    () => COOK_COMPLEMENTS.filter((c) => compIds.includes(c.id)),
    [compIds],
  );

  const dc =
    COOK_BASE_DC +
    complements.reduce((acc, c) => acc + c.dcMod, 0) +
    (extended ? COOK_EXTENDED_DC : 0);
  const masterDc = dc + 5;

  const toggleComplement = (id: string) => {
    setRoll(null);
    setCompIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const rollCook = () => {
    const d20 = Math.floor(Math.random() * 20) + 1;
    const total = d20 + bonus;
    const outcome: RollResult['outcome'] =
      d20 === 1 ? 'nat1' : total >= masterDc ? 'master' : total >= dc ? 'success' : 'fail';
    setRoll({ d20, total, outcome });
  };

  return (
    <div>
      <SectionHeader
        eyebrow="Sistema de Culinária de Odav"
        title="Garon's Cookbook"
        subtitle="Durante um descanso curto ou longo, prepare 1 prato para até 6 criaturas combinando 1 Base, 1 Tempero e até 2 Complementos."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Seletores */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Base */}
          <section className="odav-card p-5">
            <h2 className="font-display text-base font-bold text-gold">
              1. Base <span className="text-xs font-normal text-parchment/55">(Escolha 1)</span>
            </h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {COOK_BASES.map((b) => {
                const active = b.id === baseId;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      setBaseId(b.id);
                      setRoll(null);
                    }}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      active
                        ? 'border-gold bg-gold/15 shadow-sm'
                        : 'border-gold/15 bg-abyss/60 hover:border-gold/40'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-display text-sm font-bold text-parchment">
                      <span>{b.sigil}</span>
                      <span>{b.name}</span>
                    </div>
                    <p className="mt-1 font-serif text-xs text-parchment/75">{b.effect}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Tempero */}
          <section className="odav-card p-5">
            <h2 className="font-display text-base font-bold text-gold">
              2. Tempero <span className="text-xs font-normal text-parchment/55">(Escolha 1)</span>
            </h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {COOK_SEASONINGS.map((s) => {
                const active = s.id === seasoningId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSeasoningId(s.id);
                      setRoll(null);
                    }}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      active
                        ? 'border-gold bg-gold/15 shadow-sm'
                        : 'border-gold/15 bg-abyss/60 hover:border-gold/40'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-display text-sm font-bold text-parchment">
                      <span>{s.sigil}</span>
                      <span>{s.name}</span>
                    </div>
                    <p className="mt-1 text-xs text-emerald-300/90">+ {s.effect}</p>
                    <p className="mt-1 text-[11px] text-blood/95">− Ônus: {s.penalty}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Complementos */}
          <section className="odav-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-gold">
                3. Complementos{' '}
                <span className="text-xs font-normal text-parchment/55">
                  (Opcional · {compIds.length}/2 selecionados)
                </span>
              </h2>
              {compIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setCompIds([]);
                    setRoll(null);
                  }}
                  className="text-xs text-parchment/60 hover:text-gold"
                >
                  Limpar
                </button>
              )}
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {COOK_COMPLEMENTS.map((c) => {
                const active = compIds.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleComplement(c.id)}
                    className={`rounded-xl border p-3 text-left transition ${
                      active
                        ? 'border-arcane bg-arcane/20 shadow-sm'
                        : 'border-gold/15 bg-abyss/60 hover:border-gold/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold text-parchment">
                        {c.sigil} {c.name}
                      </span>
                      <span className="rounded bg-gold/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-gold">
                        +{c.dcMod} CD
                      </span>
                    </div>
                    <p className="mt-1 font-serif text-[11px] text-parchment/75">{c.effect}</p>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Painel de Resultado & Calculadora */}
        <aside className="lg:col-span-5">
          <div className="odav-card sticky top-20 space-y-5 p-6 shadow-glow">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold/80">
                Receita Montada
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-parchment">
                {base.name} {seasoning.name}
                {complements.length > 0
                  ? ` (${complements.map((c) => c.name).join(' + ')})`
                  : ''}
              </h2>
            </div>

            {/* Duração */}
            <div className="flex items-center justify-between rounded-xl border border-gold/20 bg-abyss/70 p-3">
              <div>
                <p className="text-xs font-semibold text-parchment">Duração do Prato</p>
                <p className="text-[11px] text-parchment/60">
                  {extended ? 'Dia inteiro (~8 horas) · +2 CD' : 'Meio dia (~4 horas) · padrão'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setExtended((v) => !v);
                  setRoll(null);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  extended
                    ? 'border-gold bg-gold/20 text-gold'
                    : 'border-gold/25 bg-night text-parchment/75'
                }`}
              >
                {extended ? '8 horas (+2)' : '4 horas (+0)'}
              </button>
            </div>

            {/* CDs */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-gold/40 bg-gold/10 p-4 text-center">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-gold/90">
                  CD do Preparo
                </div>
                <div className="mt-1 font-display text-4xl font-black text-gold">{dc}</div>
                <div className="mt-1 text-[11px] text-parchment/65">Sucesso (com ônus)</div>
              </div>
              <div className="rounded-xl border border-arcane/60 bg-arcane/15 p-4 text-center">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-parchment/80">
                  Preparo Perfeito
                </div>
                <div className="mt-1 font-display text-4xl font-black text-parchment">
                  {masterDc}+
                </div>
                <div className="mt-1 text-[11px] text-parchment/65">Ignora o ônus (CD+5)</div>
              </div>
            </div>

            {/* Fórmula */}
            <div className="rounded-lg bg-abyss/60 px-3 py-2 font-mono text-[11px] text-parchment/70">
              CD = 11 (base)
              {complements.map((c) => ` + ${c.dcMod} (${c.name})`).join('')}
              {extended ? ' + 2 (8h)' : ''} = <strong className="text-gold">{dc}</strong>
            </div>

            {/* Efeitos */}
            <div className="space-y-2.5 text-xs">
              <h3 className="font-display text-xs font-bold uppercase tracking-widest text-gold">
                Efeitos para até 6 criaturas
              </h3>
              <div className="rounded-lg border border-gold/15 bg-abyss/60 p-3">
                <strong className="text-gold">{base.sigil} Base ({base.name}):</strong>{' '}
                <span className="text-parchment/85">{base.effect}</span>
              </div>
              <div className="rounded-lg border border-gold/15 bg-abyss/60 p-3">
                <strong className="text-gold">{seasoning.sigil} Tempero ({seasoning.name}):</strong>{' '}
                <span className="text-emerald-300/90">{seasoning.effect}</span>
                <div className="mt-1 text-blood">
                  <strong>Ônus (se &lt; {masterDc}):</strong> {seasoning.penalty}
                </div>
              </div>
              {complements.map((c) => (
                <div key={c.id} className="rounded-lg border border-arcane/35 bg-arcane/10 p-3">
                  <strong className="text-parchment">
                    {c.sigil} {c.name}:
                  </strong>{' '}
                  <span className="text-parchment/85">{c.effect}</span>
                </div>
              ))}
            </div>

            {/* Simulador de rolagem */}
            <div className="border-t border-gold/15 pt-4">
              <div className="flex items-center gap-3">
                <label className="text-xs text-parchment/75">
                  Bônus de Cozinha:
                  <input
                    type="number"
                    value={bonus}
                    onChange={(e) => setBonus(Number(e.target.value))}
                    className="ml-2 w-16 rounded-lg border border-gold/30 bg-abyss px-2 py-1 text-center font-mono text-xs text-gold"
                  />
                </label>
                <button type="button" onClick={rollCook} className="odav-btn flex-1 text-xs">
                  🎲 Cozinhar (1d20 {bonus >= 0 ? `+ ${bonus}` : bonus})
                </button>
              </div>

              {roll && (
                <div
                  className={`mt-3 rounded-xl border p-3.5 text-xs ${
                    roll.outcome === 'master'
                      ? 'border-gold bg-gold/15 text-parchment'
                      : roll.outcome === 'success'
                        ? 'border-arcane/60 bg-arcane/15 text-parchment'
                        : 'border-blood/60 bg-blood/20 text-parchment'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono">
                    <span>
                      Dado: <strong>{roll.d20}</strong> {bonus >= 0 ? `+ ${bonus}` : bonus}
                    </span>
                    <span className="text-base font-bold text-gold">Total: {roll.total}</span>
                  </div>
                  <p className="mt-1.5 font-serif">
                    {roll.outcome === 'nat1' &&
                      '1 Natural! Algo deu terrivelmente errado: a comida não pode ser ingerida e não fornece sustento.'}
                    {roll.outcome === 'fail' &&
                      'Falha: o prato ficou comestível, mas sem nenhum efeito positivo ou negativo.'}
                    {roll.outcome === 'success' &&
                      'Sucesso! Concede todos os bônus — mas aplica também o ônus do tempero.'}
                    {roll.outcome === 'master' &&
                      'Obra-prima (≥ CD+5)! Concede todos os bônus e ignora completamente o ônus do tempero.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
