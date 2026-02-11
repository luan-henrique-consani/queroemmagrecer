/**
 * Plano padrão baseado no "Treino mucho loco" (PDF do usuário).
 * Conteúdo organizado nas abas: Alimentação, Treino, Regras.
 */

export const FOOD = {
  calories: 'Meta para emagrecer: 2.000 – 2.200 kcal por dia (sem precisar pesar comida)',
  handRuleTitle: 'Regra da mão (base do plano)',
  handRule: [
    'Proteína: 1 palma ≈ 100–120g → 2 palmas por refeição principal',
    'Carbo: 1 mão em concha ≈ 100g arroz → 1 concha por refeição principal',
    'Gordura: 1 polegar = 1 colher de sopa → no máximo 1 por refeição',
    'Salada / legumes: à vontade (pouquíssimo calórico)',
  ],
  mealsTitle: 'Plano diário completo',
  meals: [
    'Café da manhã: 3–4 ovos + 1 fruta (ou 1 palma de proteína + fruta)',
    'Almoço: 2 palmas de proteína, 1 concha de arroz, feijão moderado, salada grande, 1 polegar de gordura (azeite, se usar)',
    'Lanche: iogurte natural ou 1 palma de proteína + fruta',
    'Jantar: 2 palmas de proteína, legumes ou salada, 1 concha pequena de carbo (opcional)',
    'Ceia (se estiver com fome): 1 ovo ou 1 iogurte',
  ],
};

export const TRAINING = {
  splitTitle: 'Cardio (todos os dias)',
  split: [
    '1 hora caminhada moderada',
    'ou 30 min pós treino + 30 min em outro horário',
  ],
  notesTitle: 'Treino (4x por semana)',
  notes: [
    'SEGUNDA – Peito + Tríceps',
    'Supino reto – 4x8',
    'Supino inclinado – 3x10',
    'Crucifixo – 3x12',
    'Tríceps pulley – 3x10',
    'Tríceps testa – 3x10',
    'TERÇA – Costas + Bíceps',
    'Puxada frente – 4x8',
    'Remada curvada – 3x10',
    'Remada máquina – 3x12',
    'Rosca direta – 3x10',
    'Rosca alternada – 3x12',
    'QUINTA – Pernas',
    'Agachamento – 4x8',
    'Leg press – 3x10',
    'Extensora – 3x12',
    'Flexora – 3x12',
    'Panturrilha – 4x15',
    'SEXTA – Ombro + Abdômen',
    'Desenvolvimento – 4x8',
    'Elevação lateral – 3x12',
    'Elevação frontal – 3x12',
    'Abdominal máquina – 3x15',
    'Prancha – 3x 30–45s',
  ],
};

export const RULES = {
  title: 'Regras importantes',
  list: [
    'Sem refrigerante',
    'Sem álcool',
    'Sem doce diário',
    '3 litros de água',
    'Dormir 7–8h',
    'Doce: no máximo 1 vez por semana',
  ],
};
