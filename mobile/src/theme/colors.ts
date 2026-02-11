/**
 * Paleta de cores – design fitness das referências:
 * gradientes (roxo/rosa, teal/verde, laranja), fundo branco, acentos azul/laranja.
 */
export const colors = {
  primary: '#22C55E',
  primaryLight: '#DCFCE7',
  background: '#FFFFFF',
  surface: '#FFFFFF',
  text: '#111827',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  shadow: 'rgba(0, 0, 0, 0.06)',
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  // Acentos do design de referência
  accentBlue: '#6366F1',
  accentOrange: '#F97316',
  accentYellow: '#EAB308',
  // Gradientes (pares [início, fim] para LinearGradient)
  gradientPurplePink: ['#8B5CF6', '#EC4899'] as [string, string],
  gradientTealGreen: ['#14B8A6', '#22C55E'] as [string, string],
  gradientOrange: ['#F97316', '#FB923C'] as [string, string],
  gradientPurpleTeal: ['#7C3AED', '#14B8A6'] as [string, string],
  gradientBluePurple: ['#6366F1', '#8B5CF6'] as [string, string],
  // Paleta Alimentação (referência: Pin Meal ordering / Select Your Choices)
  foodBg: '#F1F8F4',
  foodCardBg: '#E8F5E9',
  foodPrimary: '#66BB6A',
  foodPrimaryDark: '#2E7D32',
  foodSearchButton: '#81C784',
  foodPlaceholder: '#9E9E9E',
  foodPrice: '#424242',
  foodBorder: '#C8E6C9',
} as const;
