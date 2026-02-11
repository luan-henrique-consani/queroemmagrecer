import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

export type FoodCategoryItem = { key: string; label: string };

type Props = {
  categories: FoodCategoryItem[];
  activeKey: string;
  onSelect: (key: string) => void;
};

/**
 * Abas de categoria no estilo do Pin: texto em linha,
 * ativo = verde escuro + sublinhado verde claro; inativo = cinza.
 */
export function FoodCategoryTabs({ categories, activeKey, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
    >
      {categories.map(({ key, label }) => {
        const isActive = key === activeKey;
        return (
          <Pressable
            key={key}
            onPress={() => onSelect(key)}
            style={[styles.tab, isActive && styles.tabActive]}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>{label}</Text>
            {isActive && <View style={styles.underline} />}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
    paddingVertical: spacing.sm,
  },
  tab: {
    marginRight: spacing.lg,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 20,
  },
  tabActive: {
    backgroundColor: colors.surface,
  },
  label: {
    ...typography.body,
    color: colors.foodPlaceholder,
    fontWeight: '600',
  },
  labelActive: {
    color: colors.foodPrimaryDark,
  },
  underline: {
    height: 3,
    backgroundColor: colors.foodPrimary,
    borderRadius: 2,
    marginTop: spacing.xs,
  },
});
