import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CustomCard, Screen } from '../components';
import { colors, spacing, typography } from '../theme';

const RULES = [
  { emoji: '💧', text: '3L de água' },
  { emoji: '😴', text: '7–8h de sono' },
  { emoji: '🚫', text: 'Sem refrigerante' },
  { emoji: '🚫', text: 'Sem álcool' },
  { emoji: '🚫', text: 'Sem doce diário' },
  { emoji: '🍰', text: 'Doce 1x por semana' },
];

const HAND_RULE = [
  { emoji: '✋', label: 'Proteína', value: '2 palmas' },
  { emoji: '🤲', label: 'Carboidrato', value: '1 concha' },
  { emoji: '👍', label: 'Gordura', value: '1 polegar' },
  { emoji: '🥗', label: 'Salada', value: 'Livre' },
];

export function RegrasScreen() {
  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text style={typography.h1}>Regras</Text>
        <Text style={[typography.bodySmall, { marginTop: spacing.sm }]}>Checklist do dia a dia</Text>
      </View>

      <CustomCard padding="xl" style={styles.card}>
        {RULES.map((item, i) => (
          <View key={i} style={[styles.row, i < RULES.length - 1 && styles.rowBorder]}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={typography.body}>{item.text}</Text>
          </View>
        ))}
      </CustomCard>

      {/* Regra da Mão – movida da tela de Alimentação */}
      <View style={styles.regraSection}>
        <Text style={styles.sectionTitle}>Regra da Mão</Text>
        <CustomCard padding="xl" highlight>
          <View style={styles.handGrid}>
            {HAND_RULE.map((item) => (
              <View key={item.label} style={styles.handItem}>
                <Text style={styles.handEmoji}>{item.emoji}</Text>
                <Text style={typography.bodySmall}>{item.label}</Text>
                <Text style={typography.h3}>{item.value}</Text>
              </View>
            ))}
          </View>
        </CustomCard>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: spacing.xxl },
  card: { marginBottom: spacing.xl },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  emoji: { fontSize: 22 },
  regraSection: { marginBottom: spacing.xxl },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  handGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xl,
  },
  handItem: {
    alignItems: 'center',
    minWidth: 76,
  },
  handEmoji: {
    fontSize: 30,
    marginBottom: spacing.sm,
  },
});
