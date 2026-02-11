import { getJson, setJson } from './json';
import { STORAGE_KEYS } from './keys';
import type { CustomPlanContent } from '../types';

/**
 * Retorna o plano importado pelo usuário (docx).
 * Se não houver, retorna null (UI deve usar plano padrão).
 */
export async function getCustomPlanContent(): Promise<CustomPlanContent | null> {
  const raw = await getJson<CustomPlanContent | null>(STORAGE_KEYS.PLAN_CONTENT, null);
  if (!raw) return null;
  if (
    typeof raw.alimentacao === 'string' &&
    typeof raw.treino === 'string' &&
    typeof raw.regras === 'string'
  ) {
    return raw;
  }
  return null;
}

/**
 * Salva o conteúdo do plano (após importar .docx).
 */
export async function setCustomPlanContent(content: CustomPlanContent): Promise<void> {
  await setJson(STORAGE_KEYS.PLAN_CONTENT, content);
}

/**
 * Remove o plano importado e volta a usar o padrão.
 */
export async function clearCustomPlanContent(): Promise<void> {
  await setJson(STORAGE_KEYS.PLAN_CONTENT, null);
}
