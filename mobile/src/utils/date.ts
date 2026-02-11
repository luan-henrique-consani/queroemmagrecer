/**
 * Utilidades de data (sem dependências externas).
 * Usamos formato YYYY-MM-DD em horário local para evitar surpresas de fuso.
 */

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export function toISODateLocal(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = pad2(d.getMonth() + 1);
  const dd = pad2(d.getDate());
  return `${yyyy}-${mm}-${dd}`;
}

export function parseISODateLocal(isoDate: string): Date {
  // Interpreta como meia-noite local.
  return new Date(`${isoDate}T00:00:00`);
}

export function addDaysLocal(isoDate: string, days: number): string {
  const d = parseISODateLocal(isoDate);
  d.setDate(d.getDate() + days);
  return toISODateLocal(d);
}

export function formatDateBR(isoDate: string): string {
  const d = parseISODateLocal(isoDate);
  const dd = pad2(d.getDate());
  const mm = pad2(d.getMonth() + 1);
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

