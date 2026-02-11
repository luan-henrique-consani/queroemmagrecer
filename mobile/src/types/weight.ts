/**
 * Tipos relacionados a peso.
 *
 * Observação: o formato persistido em AsyncStorage segue a regra:
 * [{ date: string, weight: number }]
 */
export type WeightEntry = {
  /** Data no formato YYYY-MM-DD (local). */
  date: string;
  /** Peso em kg. */
  weight: number;
};

export type Trend = 'Descendo' | 'Estável' | 'Subindo';

