import type { Trend, WeightEntry } from '../types';
import { addDaysLocal, parseISODateLocal, toISODateLocal } from './date';

/**
 * Mantemos toda lógica matemática isolada aqui (sem UI).
 */

export function getInitialWeight(weights: WeightEntry[]): number | null {
  if (weights.length === 0) return null;
  return weights[0]?.weight ?? null;
}

export function getCurrentWeight(weights: WeightEntry[]): number | null {
  if (weights.length === 0) return null;
  return weights[weights.length - 1]?.weight ?? null;
}

export function getTotalLostKg(initial: number, current: number): number {
  return initial - current;
}

export function getGoalPercent(initial: number, current: number, goal: number): number {
  const denom = initial - goal;
  if (denom <= 0) return 0;
  const pct = ((initial - current) / denom) * 100;
  if (!Number.isFinite(pct)) return 0;
  return Math.max(0, Math.min(100, pct));
}

export type MovingAveragePoint = {
  date: string;
  avg7: number;
};

/**
 * Média móvel de 7 registros (não de 7 dias).
 * Retorna uma série com o mesmo eixo de datas das entradas (ordenadas).
 */
export function getMovingAverage7Series(weights: WeightEntry[]): MovingAveragePoint[] {
  const out: MovingAveragePoint[] = [];
  for (let i = 0; i < weights.length; i++) {
    const start = Math.max(0, i - 6);
    const slice = weights.slice(start, i + 1);
    const avg = slice.reduce((acc, x) => acc + x.weight, 0) / slice.length;
    out.push({ date: weights[i]!.date, avg7: avg });
  }
  return out;
}

export function getLatestMovingAverage7(weights: WeightEntry[]): number | null {
  if (weights.length === 0) return null;
  const series = getMovingAverage7Series(weights);
  return series[series.length - 1]?.avg7 ?? null;
}

function avg(list: number[]): number | null {
  if (list.length === 0) return null;
  return list.reduce((a, b) => a + b, 0) / list.length;
}

export type WeekAverages = {
  /** Média (kg) dos últimos 7 dias (com base nas entradas disponíveis). */
  currentWeekAvg: number | null;
  /** Média (kg) dos 7 dias anteriores ao período atual. */
  previousWeekAvg: number | null;
  /** Perda média (kg/semana) baseada nas duas janelas. */
  weeklyLossKg: number | null;
  /** Última data considerada (YYYY-MM-DD). */
  endDate: string | null;
};

/**
 * Considera "semana atual" como janela de 7 dias terminando no último registro.
 * Não exige registro em todos os dias; usa a média das entradas presentes na janela.
 */
export function getWeekAverages(weights: WeightEntry[]): WeekAverages {
  if (weights.length === 0) {
    return { currentWeekAvg: null, previousWeekAvg: null, weeklyLossKg: null, endDate: null };
  }

  const endDate = weights[weights.length - 1]!.date;
  const currentStart = addDaysLocal(endDate, -6);
  const previousEnd = addDaysLocal(endDate, -7);
  const previousStart = addDaysLocal(endDate, -13);

  const inRange = (iso: string, start: string, end: string) =>
    iso >= start && iso <= end;

  const currentWeights = weights
    .filter((w) => inRange(w.date, currentStart, endDate))
    .map((w) => w.weight);

  const previousWeights = weights
    .filter((w) => inRange(w.date, previousStart, previousEnd))
    .map((w) => w.weight);

  const currentWeekAvg = avg(currentWeights);
  const previousWeekAvg = avg(previousWeights);

  const weeklyLossKg =
    currentWeekAvg != null && previousWeekAvg != null ? previousWeekAvg - currentWeekAvg : null;

  return { currentWeekAvg, previousWeekAvg, weeklyLossKg, endDate };
}

export function getTrend(weights: WeightEntry[], epsilonKg = 0.05): Trend {
  const { currentWeekAvg, previousWeekAvg } = getWeekAverages(weights);
  if (currentWeekAvg == null || previousWeekAvg == null) return 'Estável';

  const diff = currentWeekAvg - previousWeekAvg;
  if (Math.abs(diff) <= epsilonKg) return 'Estável';
  // Se a média da semana atual for menor, está descendo.
  if (currentWeekAvg < previousWeekAvg) return 'Descendo';
  return 'Subindo';
}

export type CompletionEstimate = {
  /** Data estimada no formato YYYY-MM-DD (local). */
  date: string;
  /** Dias restantes estimados. */
  daysRemaining: number;
};

/**
 * Estima data de conclusão com base na perda semanal atual (média semanal).
 * Se não houver perda (ou dados insuficientes), retorna null.
 */
export function estimateCompletionDate(weights: WeightEntry[], goalWeight: number): CompletionEstimate | null {
  const current = getCurrentWeight(weights);
  if (current == null) return null;
  if (current <= goalWeight) {
    const last = weights[weights.length - 1]!.date;
    return { date: last, daysRemaining: 0 };
  }

  const { weeklyLossKg, endDate } = getWeekAverages(weights);
  if (!weeklyLossKg || weeklyLossKg <= 0 || !endDate) return null;

  const dailyLoss = weeklyLossKg / 7;
  if (dailyLoss <= 0) return null;

  const kgRemaining = current - goalWeight;
  const daysRemaining = Math.ceil(kgRemaining / dailyLoss);
  if (!Number.isFinite(daysRemaining) || daysRemaining <= 0) return null;

  const estimatedDate = addDaysLocal(endDate, daysRemaining);
  return { date: estimatedDate, daysRemaining };
}

export type MiniChartData = {
  labels: string[];
  values: number[];
};

/**
 * Retorna dados simples para gráfico (últimos N registros).
 */
export function toMiniChartData(weights: WeightEntry[], maxPoints = 14): MiniChartData {
  const slice = weights.slice(Math.max(0, weights.length - maxPoints));
  return {
    labels: slice.map((w) => w.date.slice(5)), // MM-DD
    values: slice.map((w) => w.weight),
  };
}

/**
 * Retorna (aprox.) a data final do cutting de 60 dias a partir de startDate.
 */
export function getPlanEndDate(startDate: string, durationDays: number): string {
  // Se começar hoje (dia 1), o término é start + (durationDays - 1).
  return addDaysLocal(startDate, Math.max(0, durationDays - 1));
}

export function getTodayISO(): string {
  return toISODateLocal(new Date());
}

export function getDaysSince(startDate: string, endDate: string): number {
  const a = parseISODateLocal(startDate).getTime();
  const b = parseISODateLocal(endDate).getTime();
  const diff = b - a;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

