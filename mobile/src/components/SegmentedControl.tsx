import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

export type SegmentItem<T = string> = { key: T; label: string };

type Props<T = string> = {
  segments: SegmentItem<T>[];
  selectedKey: T;
  onSelect: (key: T) => void;
};

/**
 * Controle segmentado horizontal (ex.: "All Plans" | "Bodyweight" | "Weights").
 * Selecionado: fundo azul claro, texto branco; não selecionado: fundo branco, texto cinza.
 */
export function SegmentedControl<T extends string>({ segments, selectedKey, onSelect }: Props<T>) {
  return (
    <View style={styles.wrapper}>
      {segments.map(({ key, label }) => {
        const isSelected = key === selectedKey;
        return (
          <Pressable
            key={key}
            onPress={() => onSelect(key)}
            style={[styles.segment, isSelected && styles.segmentSelected]}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  segment: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentSelected: {
    backgroundColor: colors.accentBlue,
  },
  label: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  labelSelected: {
    color: '#FFFFFF',
  },
});
