import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { SpoilerLevel } from '../data/types';

/** Marcos da Linha do Tempo Sincronizada usados pelo filtro Anti-Spoiler. */
export const SPOILER_PRESETS: { value: SpoilerLevel; label: string; hint: string }[] = [
  { value: 0, label: 'Guia do Jogador', hint: 'Só o que é público no cenário' },
  { value: 20, label: 'Atos em Dobrarrio', hint: 'Aquilisar S1–15 · Antes de Ecos' },
  { value: 35, label: 'Queda de Dobrarrio', hint: 'Aquilisar S16–23 · Ecos S1–5' },
  { value: 60, label: 'Mar & Drahal-Tuur', hint: 'Aquilisar S24–52 · Ecos S6–14' },
  { value: 75, label: 'Limiar & Templo dos Gigantes', hint: 'Aquilisar S53–62 · Ecos S15–23' },
  { value: 82, label: 'Morte de Dimitri', hint: 'Aquilisar S63–65 · Ecos S24–25' },
  { value: 85, label: 'Lago Profano', hint: 'Aquilisar S66 · Ecos até S29 (limite)' },
  { value: 92, label: 'Season Finale — Ato I', hint: 'A Piscina Estrelada' },
  { value: 100, label: 'Tudo (Ato II)', hint: 'Sem filtro — spoilers totais' },
];

interface SpoilerCtx {
  level: SpoilerLevel;
  setLevel: (n: SpoilerLevel) => void;
  /** true se o conteúdo está liberado para o nível atual */
  allowed: (spoiler: SpoilerLevel | undefined) => boolean;
  /** Modo de exibição de conteúdo bloqueado */
  mode: 'blur' | 'hide';
  setMode: (m: 'blur' | 'hide') => void;
}

const Ctx = createContext<SpoilerCtx | null>(null);
const KEY = 'odav.spoiler';

export function SpoilerProvider({ children }: { children: ReactNode }) {
  const [level, setLevelState] = useState<SpoilerLevel>(() => {
    const raw = localStorage.getItem(KEY);
    return raw ? Number(JSON.parse(raw).level ?? 20) : 20;
  });
  const [mode, setModeState] = useState<'blur' | 'hide'>(() => {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw).mode ?? 'blur') : 'blur';
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ level, mode }));
  }, [level, mode]);

  const setLevel = useCallback((n: SpoilerLevel) => setLevelState(n), []);
  const setMode = useCallback((m: 'blur' | 'hide') => setModeState(m), []);
  const allowed = useCallback((s: SpoilerLevel | undefined) => (s ?? 0) <= level, [level]);

  const value = useMemo(() => ({ level, setLevel, allowed, mode, setMode }), [level, setLevel, allowed, mode, setMode]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSpoiler() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useSpoiler fora do SpoilerProvider');
  return c;
}

export function presetFor(level: SpoilerLevel) {
  return [...SPOILER_PRESETS].reverse().find((p) => p.value <= level) ?? SPOILER_PRESETS[0];
}
