import React from 'react';
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

/** Largura do card (como antes, um pouco maior) */
export const FOOD_CARD_WIDTH = 256;
const PLATE_SIZE = 100;
/** Altura do card reduzida */
const CARD_HEIGHT = SCREEN_HEIGHT * 0.56;
/** Círculo branco totalmente dentro do card: margem do topo */
const PLATE_TOP = spacing.lg;

export type FoodMealItem = {
  id: string;
  title: string;
  description: string;
  emoji: string;
  /** Ex.: "~320 kcal" ou "$5.99" */
  subtitle?: string;
};

type Props = {
  item: FoodMealItem;
  onPress?: () => void;
  onAdd?: () => void;
};

/**
 * Card de refeição: fundo verde claro, círculo branco completo, sombra externa fraca.
 */
export function FoodMealCard({ item, onPress, onAdd }: Props) {
  return (
    <Pressable style={[styles.card, { width: FOOD_CARD_WIDTH, minHeight: CARD_HEIGHT }]} onPress={onPress}>
      {/* Círculo branco completo (inteiro dentro do card) */}
      <View style={[styles.plateWrap, { left: (FOOD_CARD_WIDTH - PLATE_SIZE) / 2 }]}>
        <View style={styles.plate}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
      </View>
      <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
      <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
      <View style={styles.footer}>
        <Text style={styles.subtitle}>{item.subtitle ?? '—'}</Text>
        <Pressable style={styles.addButton} onPress={onAdd}>
          <Text style={styles.addIcon}>+</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.foodCardBg,
    borderRadius: 24,
    paddingTop: PLATE_TOP + PLATE_SIZE + spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
    marginRight: spacing.lg,
    alignItems: 'center',
    justifyContent: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  plateWrap: {
    position: 'absolute',
    top: PLATE_TOP,
    width: PLATE_SIZE,
    height: PLATE_SIZE,
    borderRadius: PLATE_SIZE / 2,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  plate: {
    width: PLATE_SIZE - 8,
    height: PLATE_SIZE - 8,
    borderRadius: (PLATE_SIZE - 8) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 52,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.foodPrimaryDark,
    marginBottom: spacing.sm,
    letterSpacing: -0.3,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
    lineHeight: 22,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.foodPrice,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  addIcon: {
    fontSize: 26,
    color: colors.foodPrimary,
    fontWeight: '700',
    lineHeight: 28,
  },
});
