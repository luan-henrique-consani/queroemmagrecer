import React, { useCallback, useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

import { CustomCard, NumberField, PrimaryButton, ProgressBar, Screen, WeightMiniChart } from '../components';
import type { RootTabParamList } from '../navigation';
import { getPlanSettings, savePlanSettings } from '../storage/planStorage';
import { getWeights } from '../storage/weightsStorage';
import { colors, spacing, typography } from '../theme';
import {
  estimateCompletionDate,
  formatDateBR,
  getCurrentWeight,
  getGoalPercent,
  getInitialWeight,
  getPlanEndDate,
  getTotalLostKg,
  getTrend,
} from '../utils';

function TrendBadge({ trend }: { trend: 'Descendo' | 'Estável' | 'Subindo' }) {
  const [icon, label] =
    trend === 'Descendo' ? ['📉', 'Descendo'] : trend === 'Subindo' ? ['📈', 'Subindo'] : ['➖', 'Estável'];
  return (
    <View style={styles.trendRow}>
      <Text style={styles.trendIcon}>{icon}</Text>
      <Text style={typography.h3}>{label}</Text>
    </View>
  );
}

export function DashboardScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<RootTabParamList>>();
  const [weights, setWeights] = useState<Awaited<ReturnType<typeof getWeights>>>([]);
  const [goalInput, setGoalInput] = useState('');
  const [planStart, setPlanStart] = useState<string | null>(null);
  const [planDuration, setPlanDuration] = useState(60);
  const [goalWeight, setGoalWeight] = useState<number | null>(null);

  const load = useCallback(async () => {
    const [w, plan] = await Promise.all([getWeights(), getPlanSettings()]);
    setWeights(w);
    setPlanStart(plan.startDate);
    setPlanDuration(plan.durationDays);
    setGoalWeight(plan.goalWeight);
    setGoalInput(plan.goalWeight == null ? '' : String(plan.goalWeight));
  }, []);

  useFocusEffect(useCallback(() => { void load(); return () => {}; }, [load]));

  const initial = useMemo(() => getInitialWeight(weights), [weights]);
  const current = useMemo(() => getCurrentWeight(weights), [weights]);
  const totalLost = useMemo(() => {
    if (initial == null || current == null) return null;
    return getTotalLostKg(initial, current);
  }, [initial, current]);
  const pct = useMemo(() => {
    if (initial == null || current == null || goalWeight == null) return null;
    return getGoalPercent(initial, current, goalWeight);
  }, [initial, current, goalWeight]);
  const trend = useMemo(() => getTrend(weights), [weights]);
  const estimate = useMemo(() => (goalWeight == null ? null : estimateCompletionDate(weights, goalWeight)), [weights, goalWeight]);
  const dayOfPlan = useMemo(() => {
    if (!planStart) return null;
    const start = new Date(`${planStart}T00:00:00`).getTime();
    const today = new Date().setHours(0, 0, 0, 0);
    const days = Math.floor((today - start) / (1000 * 60 * 60 * 24));
    return Math.max(0, Math.min(planDuration, days + 1));
  }, [planStart, planDuration]);

  const onSaveGoal = useCallback(async () => {
    const n = Number(goalInput.replace(',', '.').trim());
    if (!Number.isFinite(n) || n <= 0) {
      Alert.alert('Meta inválida', 'Digite um número válido (ex.: 79.5).');
      return;
    }
    const plan = await getPlanSettings();
    await savePlanSettings({ ...plan, goalWeight: n });
    setGoalWeight(n);
    Alert.alert('Meta salva', 'Meta final atualizada.');
  }, [goalInput]);

  return (
    <Screen scroll>
      {/* Header */}
      <View style={styles.header}>
        <Text style={typography.h1}>🔥 Projeto 60 Dias</Text>
        <Text style={[typography.bodySmall, styles.subtitle]}>
          {dayOfPlan != null ? `Dia ${dayOfPlan} de ${planDuration}` : 'Registre seu peso para começar'}
        </Text>
      </View>

      {weights.length === 0 ? (
        <CustomCard padding="xl">
          <Text style={[typography.body, { marginBottom: spacing.lg }]}>
            Sem registros ainda. Comece registrando seu peso.
          </Text>
          <PrimaryButton title="Registrar peso" onPress={() => navigation.navigate('Registro')} />
        </CustomCard>
      ) : (
        <>
          {/* Card principal: peso, meta, total perdido, % */}
          <CustomCard padding="xl" style={styles.mainCard}>
            <Text style={[typography.caption, { marginBottom: spacing.xs }]}>Peso atual</Text>
            <Text style={[typography.display, { color: colors.primary, marginBottom: spacing.lg }]}>
              {current != null ? `${current.toFixed(1)} kg` : '—'}
            </Text>
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={typography.caption}>Meta final</Text>
                <Text style={typography.h3}>{goalWeight != null ? `${goalWeight.toFixed(1)} kg` : '—'}</Text>
              </View>
              <View style={styles.stat}>
                <Text style={typography.caption}>Total perdido</Text>
                <Text style={[typography.h3, { color: colors.primary }]}>
                  {totalLost != null ? `−${totalLost.toFixed(1)} kg` : '—'}
                </Text>
              </View>
            </View>
            {pct != null && goalWeight != null && (
              <View style={styles.progressWrap}>
                <ProgressBar percent={pct} label="Progresso da meta" />
              </View>
            )}
          </CustomCard>

          {/* Tendência */}
          <CustomCard padding="lg">
            <Text style={[typography.caption, { marginBottom: spacing.sm }]}>Tendência</Text>
            <TrendBadge trend={trend} />
          </CustomCard>

          {/* Estimativa */}
          {estimate && (
            <CustomCard padding="lg">
              <Text style={typography.caption}>Previsão de conclusão</Text>
              <Text style={typography.body}>{formatDateBR(estimate.date)}</Text>
            </CustomCard>
          )}

          {/* Gráfico */}
          <View style={styles.chartSection}>
            <Text style={[typography.h3, { marginBottom: spacing.md }]}>Evolução (média móvel 7 dias)</Text>
            <CustomCard padding="lg" style={styles.chartCard}>
              <WeightMiniChart weights={weights} height={200} />
            </CustomCard>
          </View>
        </>
      )}

      {/* Definir meta */}
      <CustomCard padding="lg" style={styles.goalCard}>
        <NumberField
          label="Meta final (kg)"
          value={goalInput}
          placeholder="Ex.: 79.5"
          onChangeText={setGoalInput}
        />
        <PrimaryButton title="Salvar meta" onPress={onSaveGoal} disabled={!goalInput.trim()} style={styles.goalButton} />
      </CustomCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: spacing.xxl },
  subtitle: { marginTop: spacing.sm },
  mainCard: { marginBottom: spacing.xl },
  statsRow: { flexDirection: 'row', gap: spacing.xl, marginBottom: spacing.lg },
  stat: { flex: 1 },
  progressWrap: { marginTop: spacing.sm },
  trendRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  trendIcon: { fontSize: 28 },
  chartSection: { marginTop: spacing.xl, marginBottom: spacing.xl },
  chartCard: { overflow: 'hidden' },
  goalCard: { marginBottom: spacing.xxl },
  goalButton: { marginTop: spacing.md },
});
