import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FoodMealSlider, Screen } from '../components';
import type { FoodMealItem } from '../components/FoodMealCard';
import { colors, spacing, typography } from '../theme';

const MEALS: FoodMealItem[] = [
  {
    id: 'cafe',
    title: 'Café da Manhã',
    description: '3–4 ovos + 1 fruta (ou 1 palma de proteína + fruta)',
    emoji: '🥚',
    subtitle: '~400 kcal',
  },
  {
    id: 'almoco',
    title: 'Almoço',
    description: '2 palmas de proteína, 1 concha de arroz, feijão, salada',
    emoji: '🍗',
    subtitle: '~600 kcal',
  },
  {
    id: 'lanche',
    title: 'Lanche',
    description: 'Iogurte natural ou 1 palma de proteína + fruta',
    emoji: '🥛',
    subtitle: '~200 kcal',
  },
  {
    id: 'jantar',
    title: 'Jantar',
    description: '2 palmas de proteína, legumes ou salada, 1 concha carbo',
    emoji: '🥩',
    subtitle: '~500 kcal',
  },
  {
    id: 'ceia',
    title: 'Ceia',
    description: 'Se estiver com fome: 1 ovo ou 1 iogurte',
    emoji: '🌙',
    subtitle: '~100 kcal',
  },
];

export function AlimentacaoScreen() {
  return (
    <Screen scroll backgroundColor={colors.foodBg}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Olá! 👋</Text>
        <Text style={styles.subtitle}>O que você quer comer hoje?</Text>
      </View>

      {/* Carrossel: card do meio maior, laterais visíveis; arrastar traz a próxima para o centro */}
      <FoodMealSlider meals={MEALS} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.lg,
  },
  greeting: {
    ...typography.h1,
    fontSize: 30,
    fontWeight: '800',
    color: colors.foodPrimaryDark,
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '500',
    marginTop: spacing.sm,
    color: colors.foodPlaceholder,
  },
});
