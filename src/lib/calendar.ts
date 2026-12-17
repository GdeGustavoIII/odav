// Utilitários do Calendário de Odav.
// 365 dias · 5 meses de 73 dias · cada mês com 5 semanas:
// semanas 1–4 têm 14 dias; a 5ª semana tem 17 dias (14 + Auras, Zenitos, Termius).

import { MONTHS, WEEKDAYS, FINAL_DAYS } from '../data/homebrew';

export const DAYS_IN_MONTH = 73;
export const DAYS_IN_YEAR = 365;

export interface OdavDate {
  dayOfYear: number; // 1–365
  monthIndex: number; // 0–4
  dayOfMonth: number; // 1–73
  week: number; // 1–5
  dayOfWeek: number; // 1–17 (15–17 só na 5ª semana)
  weekdayName: string;
  isFinalDay: boolean;
}

export function fromDayOfYear(doy: number): OdavDate {
  const d = ((((doy - 1) % DAYS_IN_YEAR) + DAYS_IN_YEAR) % DAYS_IN_YEAR) + 1;
  const monthIndex = Math.floor((d - 1) / DAYS_IN_MONTH);
  const dayOfMonth = ((d - 1) % DAYS_IN_MONTH) + 1;
  const week = Math.min(5, Math.floor((dayOfMonth - 1) / 14) + 1);
  const dayOfWeek = dayOfMonth - (week - 1) * 14;
  const isFinalDay = dayOfWeek > 14;
  const weekdayName = isFinalDay ? FINAL_DAYS[dayOfWeek - 15].name : WEEKDAYS[dayOfWeek - 1].name;
  return { dayOfYear: d, monthIndex, dayOfMonth, week, dayOfWeek, weekdayName, isFinalDay };
}

export function toDayOfYear(monthIndex: number, dayOfMonth: number) {
  return monthIndex * DAYS_IN_MONTH + dayOfMonth;
}

export function formatOdavDate(d: OdavDate, year?: number) {
  return `${d.weekdayName}, ${d.dayOfMonth} de ${MONTHS[d.monthIndex].name}${year !== undefined ? `, ${year} d.R.` : ''}`;
}

/** Semanas de um mês já fatiadas para o grid (arrays de dias do mês). */
export function monthGrid(): number[][] {
  const weeks: number[][] = [];
  for (let w = 0; w < 5; w++) {
    const len = w < 4 ? 14 : 17;
    weeks.push(Array.from({ length: len }, (_, i) => w * 14 + i + 1));
  }
  return weeks;
}
