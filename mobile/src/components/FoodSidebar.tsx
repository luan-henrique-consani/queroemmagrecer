import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

export type FoodSidebarItem = { key: string; label: string };

type Props = {
  items: FoodSidebarItem[];
  activeKey: string;
  onSelect: (key: string) => void;
};

const SIDEBAR_WIDTH = 28;

/**
 * Barra lateral esquerda no estilo do Pin: labels verticais (rotacionados),
 * fundo verde claro; item ativo = texto branco + triângulo saliente.
 */
export function FoodSidebar({ items, activeKey, onSelect }: Props) {
  return (
    <View style={styles.wrapper}>
      {items.map(({ key, label }) => {
        const isActive = key === activeKey;
        return (
          <Pressable
            key={key}
            onPress={() => onSelect(key)}
            style={[styles.item, isActive && styles.itemActive]}
          >
            {isActive && <View style={styles.tab} />}
            <Text style={[styles.label, isActive && styles.labelActive]} numberOfLines={1}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: SIDEBAR_WIDTH + spacing.xl,
    backgroundColor: colors.foodCardBg,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    paddingVertical: spacing.xl,
    paddingLeft: spacing.xs,
    paddingRight: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  item: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xs,
    transform: [{ rotate: '-90deg' }],
    width: 100,
    alignItems: 'center',
  },
  itemActive: {
    backgroundColor: colors.foodPrimary,
    borderRadius: 8,
    marginVertical: 2,
  },
  tab: {
    position: 'absolute',
    right: -6,
    top: '50%',
    marginTop: -6,
    width: 0,
    height: 0,
    borderTopWidth: 6,
    borderBottomWidth: 6,
    borderLeftWidth: 6,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: colors.foodPrimary,
  },
  label: {
    ...typography.caption,
    color: colors.foodPrimaryDark,
    fontWeight: '600',
  },
  labelActive: {
    color: colors.surface,
  },
});
