import { STORAGE_KEYS } from './keys';
import { getJson, setJson } from './json';
import type { WeightEntry } from '../types';
import { toISODateLocal } from '../utils/date';

function sortByDateAsc(a: WeightEntry, b: WeightEntry) {
  // YYYY-MM-DD string sorting works lexicographically.
  return a.date.localeCompare(b.date);
}

export async function getWeights(): Promise<WeightEntry[]> {
  const list = await getJson<WeightEntry[]>(STORAGE_KEYS.WEIGHTS, []);
  return [...list].sort(sortByDateAsc);
}

/**
 * Salva/atualiza o peso do dia (data automática por padrão).
 * Se já existir entrada para a mesma data, substitui.
 */
export async function upsertTodayWeight(weight: number, date?: string): Promise<WeightEntry[]> {
  const day = date ?? toISODateLocal(new Date());
  const list = await getWeights();

  const next: WeightEntry[] = list.filter((x) => x.date !== day);
  next.push({ date: day, weight });
  next.sort(sortByDateAsc);

  await setJson(STORAGE_KEYS.WEIGHTS, next);
  return next;
}

