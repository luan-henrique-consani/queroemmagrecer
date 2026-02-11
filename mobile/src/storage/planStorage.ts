import { STORAGE_KEYS } from './keys';
import { getJson, setJson } from './json';
import type { PlanSettings } from '../types';
import { toISODateLocal } from '../utils/date';

const DEFAULT_PLAN: PlanSettings = {
  startDate: toISODateLocal(new Date()),
  durationDays: 60,
  goalWeight: null,
};

export async function getPlanSettings(): Promise<PlanSettings> {
  return await getJson<PlanSettings>(STORAGE_KEYS.PLAN, DEFAULT_PLAN);
}

export async function savePlanSettings(next: PlanSettings): Promise<void> {
  await setJson(STORAGE_KEYS.PLAN, next);
}

