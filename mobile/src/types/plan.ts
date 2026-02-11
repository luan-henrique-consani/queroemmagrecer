/**
 * Configurações do plano de cutting (60 dias).
 * Persistido localmente (AsyncStorage).
 */
export type PlanSettings = {
  /** Data de início do plano no formato YYYY-MM-DD (local). */
  startDate: string;
  /** Duração em dias (fixo: 60). */
  durationDays: number;
  /** Meta final de peso (kg). */
  goalWeight: number | null;
};

/**
 * Conteúdo do plano importado de um .docx.
 * Cada chave é o texto exibido na aba correspondente.
 * Se null, o app usa o plano padrão (constants/planContent).
 */
export type CustomPlanContent = {
  alimentacao: string;
  treino: string;
  regras: string;
};

