import React, { useCallback, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { CustomCard, PrimaryButton, Screen } from '../components';
import { getPlanSettings, savePlanSettings } from '../storage/planStorage';
import { getWeights, upsertTodayWeight } from '../storage/weightsStorage';
import { colors, spacing, typography } from '../theme';
import { formatDateBR, getTodayISO } from '../utils';
import type { WeightEntry } from '../types';

function HistoryItem({
  entry,
  previousWeight,
  isLast,
}: {
  entry: WeightEntry;
  previousWeight: number | null;
  isLast: boolean;
}) {
  const diff =
    previousWeight != null ? entry.weight - previousWeight : null;
  return (
    <View style={[styles.historyRow, isLast && styles.historyRowLast]}>
      <View style={styles.historyLeft}>
        <Text style={typography.body}>{formatDateBR(entry.date)}</Text>
        <Text style={[typography.h3, { color: colors.primary }]}>
          {entry.weight.toFixed(1)} kg
        </Text>
      </View>
      {diff != null && (
        <Text
          style={[
            typography.bodySmall,
            { color: diff > 0 ? colors.error : colors.primary },
          ]}
        >
          {diff > 0 ? `+${diff.toFixed(1)}` : diff.toFixed(1)}
        </Text>
      )}
    </View>
  );
}

export function RegistroScreen() {
  const [weightInput, setWeightInput] = useState('');
  const [weights, setWeights] = useState<Awaited<ReturnType<typeof getWeights>>>([]);

  const load = useCallback(async () => {
    const w = await getWeights();
    setWeights(w);
  }, []);

  useFocusEffect(useCallback(() => { void load(); return () => {}; }, [load]));

  const today = getTodayISO();

  const onSave = useCallback(async () => {
    const n = Number(weightInput.replace(',', '.').trim());
    if (!Number.isFinite(n) || n <= 0) {
      Alert.alert('Peso inválido', 'Digite um número válido (ex.: 83.2).');
      return;
    }
    const before = await getWeights();
    await upsertTodayWeight(n);
    setWeights(await getWeights());
    setWeightInput('');
    if (before.length === 0) {
      const plan = await getPlanSettings();
      await savePlanSettings({ ...plan, startDate: today, durationDays: 60 });
    }
    Alert.alert('Salvo', `Peso registrado para ${formatDateBR(today)}.`);
  }, [today, weightInput]);

  const reversed = [...weights].reverse();

  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text style={typography.h1}>Registro de peso</Text>
        <Text style={[typography.bodySmall, { marginTop: spacing.sm }]}>Data: {formatDateBR(today)}</Text>
      </View>

      <CustomCard padding="xl" style={styles.mainCard}>
        <Text style={[typography.caption, { marginBottom: spacing.sm }]}>Peso (kg)</Text>
        <TextInput
          value={weightInput}
          placeholder="Ex.: 83.2"
          placeholderTextColor={colors.textSecondary}
          onChangeText={setWeightInput}
          keyboardType="decimal-pad"
          style={styles.input}
        />
        <PrimaryButton
          title="Salvar"
          onPress={onSave}
          disabled={!weightInput.trim()}
          style={styles.saveButton}
        />
      </CustomCard>

      {reversed.length > 0 && (
        <View style={styles.historySection}>
          <Text style={[typography.h2, { marginBottom: spacing.lg }]}>Histórico</Text>
          <CustomCard padding="md">
            {reversed.map((entry, i) => (
              <HistoryItem
                key={entry.date}
                entry={entry}
                previousWeight={
                  i < reversed.length - 1 ? reversed[i + 1]!.weight : null
                }
                isLast={i === reversed.length - 1}
              />
            ))}
          </CustomCard>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: spacing.xxl },
  mainCard: { marginBottom: spacing.xl },
  input: {
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    fontSize: 24,
    fontWeight: '600',
    color: colors.text,
  },
  saveButton: { marginTop: spacing.lg },
  historySection: { marginTop: spacing.lg },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  historyRowLast: { borderBottomWidth: 0 },
  historyLeft: { gap: spacing.xs },
});
