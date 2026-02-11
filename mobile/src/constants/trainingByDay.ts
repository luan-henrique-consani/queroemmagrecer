/**
 * Treino do dia conforme o dia da semana.
 * getDay(): 0=Dom, 1=Seg, 2=Ter, 3=Qua, 4=Qui, 5=Sex, 6=Sáb.
 */

export type WorkoutItem = {
  title: string;
  exercises: string[];
};

export type TodayWorkout =
  | { type: 'strength'; title: string; exercises: string[] }
  | { type: 'cardio'; title: string; details: string[] }
  | { type: 'descanso'; title: string };

const CARDIO: TodayWorkout = {
  type: 'cardio',
  title: 'Cardio + Descanso ativo',
  details: [
    '1 hora caminhada moderada',
    'ou 30 min pós treino + 30 min em outro horário',
    'ou 40–60 min caminhada',
  ],
};

const DESCANSO: TodayWorkout = {
  type: 'descanso',
  title: 'Descanso',
};

/** Segunda = 1, Terça = 2, Quinta = 4, Sexta = 5 */
const STRENGTH_DAYS: Record<number, Omit<Extract<TodayWorkout, { type: 'strength' }>, 'type'>> = {
  1: {
    title: 'Peito + Tríceps',
    exercises: [
      'Supino reto – 4x8',
      'Supino inclinado – 3x10',
      'Crucifixo – 3x12',
      'Tríceps pulley – 3x10',
      'Tríceps testa – 3x10',
    ],
  },
  2: {
    title: 'Costas + Bíceps',
    exercises: [
      'Puxada frente – 4x8',
      'Remada curvada – 3x10',
      'Remada máquina – 3x12',
      'Rosca direta – 3x10',
      'Rosca alternada – 3x12',
    ],
  },
  4: {
    title: 'Pernas',
    exercises: [
      'Agachamento – 4x8',
      'Leg press – 3x10',
      'Extensora – 3x12',
      'Flexora – 3x12',
      'Panturrilha – 4x15',
    ],
  },
  5: {
    title: 'Ombro + Abdômen',
    exercises: [
      'Desenvolvimento – 4x8',
      'Elevação lateral – 3x12',
      'Elevação frontal – 3x12',
      'Abdominal máquina – 3x15',
      'Prancha – 3x 30–45s',
    ],
  },
};

/**
 * Retorna o treino do dia atual (baseado no dia da semana).
 */
export function getTodayWorkout(): TodayWorkout {
  const day = new Date().getDay(); // 0=Dom, 1=Seg, ...
  const strength = STRENGTH_DAYS[day];
  if (strength) return { type: 'strength', ...strength };
  if (day === 3) return CARDIO; // Quarta
  return DESCANSO; // Sábado e Domingo
}
